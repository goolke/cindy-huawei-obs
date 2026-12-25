// 插件后台：把 AI 的工具调用转给本地 OBS 工作进程。
// 这里只读取非敏感设置（/kv：区域、默认桶）和凭证“是否已保存”的状态；
// AK/SK 由宿主直接注入 Node 进程，这里拿不到原文。

const CHANNEL = 'huawei-obs';

const TOOL_METHODS = {
  obs_ping: 'obs/ping',
  obs_list: 'obs/list',
  obs_download: 'obs/download',
  obs_upload: 'obs/upload',
  obs_link: 'obs/link',
  obs_delete: 'obs/delete',
  obs_job_status: 'job/status',
};

const LONG_METHODS = new Set(['obs/download', 'obs/upload', 'job/status']);

// ---------- 非默认桶的写操作与分享链接：先在对话里弹确认卡 ----------
// 上传（含覆盖）、删除、生成限时链接的目标不是设置里的默认桶时，插件在对话里放一张确认卡，
// 用户亲手点「确认」后才执行。卡片按钮的点击由 Cindy 独占传递，AI 点不了也伪造不了；
// 手机上同样显示成原生按钮。和任务的权限模式无关，“完全访问”下也照样要确认。
const CONFIRM_TOOLS = {
  obs_upload: { verb: '上传', title: '上传到非默认桶', button: '确认上传', danger: false },
  obs_delete: { verb: '删除', title: '删除非默认桶里的文件', button: '确认删除', danger: true },
  obs_link: { verb: '生成链接', title: '为非默认桶里的文件生成分享链接', button: '确认生成', danger: false },
};
// 确认卡 25 分钟内有效（Cindy 让卡片保持可更新最多 30 分钟）。
// 插件空闲时会被 Cindy 停掉，所以确认记录同时存进 /kv：之后用户再点卡片，插件被唤醒也能接着执行。
const CONFIRM_TTL_MS = 25 * 60 * 1000;
const KV_KEY = 'pendingConfirmations';
// 跨电脑的插件调用每次最多 120 秒：本次调用里最多等用户 40 秒，整次调用控制在约 95 秒内。
const IN_CALL_WAIT_MS = 40 * 1000;
const CALL_BUDGET_MS = 95 * 1000;
const KEEP_FINISHED_MS = 30 * 60 * 1000;
const confirms = new Map(); // 确认编号 -> 记录
const confirmByCard = new Map(); // 卡片 callId -> 确认编号
let confirmSeq = 0;

// ---- 确认记录持久化（/kv 是整体覆盖：读旧值、只改自己的键、写回；排队执行） ----
let kvQueue = Promise.resolve();
function updateKv(mutate) {
  const run = kvQueue.then(async () => {
    const res = await fetch('/kv');
    const cfg = res.ok ? await res.json() : {};
    const all = cfg[KV_KEY] && typeof cfg[KV_KEY] === 'object' ? cfg[KV_KEY] : {};
    mutate(all);
    const now = Date.now();
    for (const [id, r] of Object.entries(all)) {
      if (!r || now - (r.createdAt || 0) > CONFIRM_TTL_MS + KEEP_FINISHED_MS) delete all[id];
    }
    cfg[KV_KEY] = all;
    await fetch('/kv', { method: 'PUT', body: JSON.stringify(cfg) });
  });
  kvQueue = run.catch(() => {});
  return run;
}

// 不保存限时链接等结果原文，只保存状态和必要信息。
function persistable(rec) {
  const keepResult = rec.result && rec.result.kind !== 'link' ? rec.result : null;
  return {
    id: rec.id, cardId: rec.cardId, tool: rec.tool, method: rec.method, params: rec.params, rows: rec.rows,
    state: rec.state, createdAt: rec.createdAt, expiresAt: rec.expiresAt,
    result: keepResult, error: rec.error, jobId: rec.jobId, note: rec.note, cancelledBy: rec.cancelledBy || null,
  };
}

function saveConfirm(rec) {
  return updateKv((all) => { all[rec.id] = persistable(rec); }).catch(() => {});
}

function revive(saved) {
  const rec = { ...saved, waiters: [], timer: null };
  if (rec.state === 'running') {
    // 执行到一半插件被停掉了：结果不明，交给 AI 去核对。
    rec.state = 'failed';
    rec.error = { code: 'OBS_RESULT_UNKNOWN', message: `插件在${CONFIRM_TOOLS[rec.tool].verb}过程中重启过，没拿到最终结果。请用 obs_list 核对 OBS 上这个文件的实际状态。` };
    rec.note = rec.error.message;
  }
  confirms.set(rec.id, rec);
  confirmByCard.set(rec.cardId, rec.id);
  if (rec.state === 'waiting') {
    rec.timer = setTimeout(() => finishConfirm(rec, 'expired'), Math.max(0, rec.expiresAt - Date.now()));
  }
  return rec;
}

// 先查内存，没有再从 /kv 找回（插件重启过的情况）。
async function findConfirm({ id, cardId }) {
  const known = id || (cardId && confirmByCard.get(cardId));
  if (known && confirms.has(known)) return checkExpiry(confirms.get(known));
  try {
    const cfg = await (await fetch('/kv')).json();
    const all = (cfg && cfg[KV_KEY]) || {};
    const saved = id ? all[id] : Object.values(all).find((r) => r && r.cardId === cardId);
    if (!saved || confirms.has(saved.id)) return saved ? checkExpiry(confirms.get(saved.id)) : null;
    return checkExpiry(revive(saved));
  } catch {
    return null;
  }
}

function checkExpiry(rec) {
  if (rec && rec.state === 'waiting' && Date.now() >= rec.expiresAt) finishConfirm(rec, 'expired');
  return rec;
}

function defaultBucketOf(config) {
  return typeof config.defaultBucket === 'string' ? config.defaultBucket.trim() : '';
}

// 与 Node 端 pickBucket 一致：传了 bucket 用它，否则用默认桶。
function targetBucket(args, config) {
  const b = args && typeof args.bucket === 'string' ? args.bucket.trim() : '';
  return b || defaultBucketOf(config);
}

function needsConfirm(tool, args, config) {
  if (!CONFIRM_TOOLS[tool]) return false;
  const bucket = targetBucket(args, config);
  if (!bucket) return false; // 没有桶时 Node 端会直接报错，不用确认
  return bucket !== defaultBucketOf(config);
}

function escapeHtml(text) {
  return String(text == null ? '' : text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function basename(p) {
  const parts = String(p || '').split(/[\\/]/).filter(Boolean);
  return parts.length ? parts[parts.length - 1] : '';
}

// 卡片上展示的目标对象名，与 Node 端规则一致（不传 key 用文件名；以 / 结尾放进该文件夹）。
function describe(tool, args, config) {
  const rows = [['桶', targetBucket(args, config)]];
  if (tool === 'obs_upload') {
    const name = basename(args.path);
    let key = typeof args.key === 'string' ? args.key.trim() : '';
    if (!key) key = name; else if (key.endsWith('/')) key += name;
    rows.push(['本地文件', args.path || '']);
    rows.push(['上传为', key]);
    rows.push(['已有同名文件时', args.overwrite === true ? '覆盖' : '不覆盖（报错）']);
  } else if (tool === 'obs_link') {
    const minutes = Number(args.expires_minutes) > 0 ? Math.floor(Number(args.expires_minutes)) : 60;
    rows.push(['文件', args.key || '']);
    rows.push(['有效期', minutes >= 1440 && minutes % 1440 === 0 ? `${minutes / 1440} 天` : minutes >= 60 && minutes % 60 === 0 ? `${minutes / 60} 小时` : `${minutes} 分钟`]);
  } else {
    rows.push(['文件', args.key || '']);
  }
  return rows;
}

const FINAL_STATES = new Set(['done', 'failed', 'cancelled', 'expired', 'background']);

function confirmCard(rec) {
  const c = CONFIRM_TOOLS[rec.tool];
  const status = {
    waiting: ['waiting', `请确认：${c.title}`],
    running: ['running', `已确认，正在${c.verb}…`],
    background: ['running', '已确认，文件较大，正在后台上传'],
    cancelled: ['cancelled', `已取消${c.verb}`],
    expired: ['cancelled', `超过 ${Math.round(CONFIRM_TTL_MS / 60000)} 分钟没有确认，已取消${c.verb}`],
    done: ['success', `${c.verb}完成`],
    failed: ['failure', `${c.verb}没有成功`],
  }[rec.state];
  const lines = rec.rows.map(([k, v]) => `<div style="display:flex;gap:8px;margin:2px 0"><span style="flex:none;width:96px;opacity:.65">${escapeHtml(k)}</span><span style="word-break:break-all">${escapeHtml(v)}</span></div>`).join('');
  const buttons = rec.state === 'waiting'
    ? `<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        <button data-ghost-action="obs-confirm" data-ghost-primary data-ghost-pending-label="正在处理…" style="padding:6px 14px;border-radius:6px;border:1px solid ${c.danger ? '#d9534f' : 'rgba(80,140,255,.7)'};background:${c.danger ? '#d9534f' : 'rgba(80,140,255,.9)'};color:#fff;font:inherit;cursor:pointer">${escapeHtml(c.button)}</button>
        <button data-ghost-action="obs-cancel" style="padding:6px 14px;border-radius:6px;border:1px solid var(--border-default, rgba(128,128,128,.4));background:transparent;color:inherit;font:inherit;cursor:pointer">取消</button>
      </div>`
    : '';
  const note = rec.note ? `<div style="margin-top:8px;opacity:.75;word-break:break-all">${escapeHtml(rec.note)}</div>` : '';
  return `<div style="padding:12px 14px;font-size:13px;line-height:1.5;color:var(--text-primary, inherit)">
    <div style="font-weight:600;margin-bottom:6px"><span data-ghost-status="${status[0]}"></span>${escapeHtml(status[1])}</div>
    ${lines}${note}${buttons}</div>`;
}

let lastCardAt = 0;
let cardQueue = Promise.resolve();
function showCard(rec) {
  const html = confirmCard(rec);
  const final = FINAL_STATES.has(rec.state);
  // Cindy 对卡片更新限速 ≥1 秒/版，排队发送，靠得太近的更新会被丢弃。
  cardQueue = cardQueue.then(async () => {
    const wait = lastCardAt + 1100 - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastCardAt = Date.now();
    try {
      await cindy.send({ type: 'card-update', callId: rec.cardId, v: 2, state: final ? 'done' : 'working', html, height: 210 });
    } catch { /* 卡片显示失败不影响结果 */ }
  });
  return cardQueue;
}

function notify(rec) {
  const waiters = rec.waiters.splice(0);
  for (const w of waiters) w();
}

function waitChange(rec, ms) {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    const t = setTimeout(done, ms);
    function done() {
      clearTimeout(t);
      const i = rec.waiters.indexOf(done);
      if (i >= 0) rec.waiters.splice(i, 1);
      resolve();
    }
    rec.waiters.push(done);
  });
}

function finishConfirm(rec, state, fields) {
  if (FINAL_STATES.has(rec.state)) return;
  Object.assign(rec, fields || {});
  rec.state = state;
  clearTimeout(rec.timer);
  rec.timer = setTimeout(() => {
    confirms.delete(rec.id);
    confirmByCard.delete(rec.cardId);
  }, KEEP_FINISHED_MS);
  showCard(rec);
  saveConfirm(rec);
  notify(rec);
}

function createConfirm(callId, tool, method, params, rows) {
  const id = `confirm-${Date.now().toString(36)}-${(++confirmSeq).toString(36)}`;
  const rec = {
    id, cardId: callId, tool, method, params, rows,
    state: 'waiting', createdAt: Date.now(), expiresAt: Date.now() + CONFIRM_TTL_MS,
    waiters: [], result: null, error: null, jobId: null, note: '',
  };
  rec.timer = setTimeout(() => finishConfirm(rec, 'expired'), CONFIRM_TTL_MS);
  confirms.set(id, rec);
  confirmByCard.set(callId, id);
  showCard(rec);
  saveConfirm(rec);
  return rec;
}

// 用户点了确认：插件自己执行，不依赖当初那次工具调用还在不在。
async function runConfirmed(rec) {
  clearTimeout(rec.timer);
  rec.state = 'running';
  showCard(rec);
  saveConfirm(rec);
  notify(rec);
  const params = { ...rec.params };
  delete params.callId;
  if (rec.method === 'obs/upload') params.waitSeconds = 20; // 没传完就转后台，凭 job_id 跟进
  let r;
  try {
    r = unwrap(await callWorker(rec.method, params, null));
  } catch (err) {
    r = { ok: false, code: 'OBS_PLUGIN_ERROR', message: String((err && err.message) || err) };
  }
  if (!r.ok) {
    let message = r.message || 'OBS 调用失败，请稍后重试或在插件设置里点「测试连接」排查。';
    if (!r.fromWorker && rec.method !== 'obs/link') {
      message = `插件没有拿到${CONFIRM_TOOLS[rec.tool].verb}结果（${r.message || '调用中断'}）。请用 obs_list 确认 OBS 上这个文件的实际状态。`;
    }
    finishConfirm(rec, 'failed', { error: { code: r.code, message }, note: message });
    return;
  }
  const res = r.result || {};
  if (res.kind === 'upload_running') {
    finishConfirm(rec, 'background', { result: res, jobId: res.job_id, note: '上传完成情况可以让 AI 查看。' });
  } else {
    finishConfirm(rec, 'done', { result: res, note: res.kind === 'link' && res.expiresAt ? `链接有效至 ${res.expiresAt}。` : '' });
  }
}

async function onCardAction(msg) {
  const rec = await findConfirm({ cardId: msg.callId });
  const known = msg.actionId === 'obs-confirm' || msg.actionId === 'obs-cancel';
  if (!rec || !known || rec.state !== 'waiting') {
    const why = rec && rec.state === 'expired' ? '这个确认已经过期' : '这个确认已经处理过或已失效';
    if (msg.clickId) cindy.send({ type: 'card-action-ack', clickId: msg.clickId, status: 'rejected', note: `${why}，没有执行任何操作。需要的话请让 AI 重新发起。` });
    return;
  }
  if (msg.clickId) cindy.send({ type: 'card-action-ack', clickId: msg.clickId, status: 'accepted' });
  if (msg.actionId === 'obs-confirm') runConfirmed(rec);
  else finishConfirm(rec, 'cancelled');
}

// 把确认记录换成交给 AI 的结果。ok:false 时带错误码。
function confirmOutcome(rec) {
  switch (rec.state) {
    case 'done':
    case 'background':
      if (!rec.result) {
        return { ok: true, result: { kind: 'confirmed_done', job_id: rec.id, status: 'done', note: `用户已确认，${CONFIRM_TOOLS[rec.tool].verb}已完成。插件重启过，没有保留结果详情（限时链接不落盘）；需要链接的话请重新生成。` } };
      }
      return { ok: true, result: rec.result };
    case 'failed':
      return { ok: false, code: rec.error.code, message: rec.error.message };
    case 'cancelled':
      if (rec.cancelledBy === 'ai') return { ok: false, code: 'OBS_NOT_CONFIRMED', message: '这个确认已撤回，操作没有执行。' };
      return { ok: false, code: 'OBS_NOT_CONFIRMED', message: '用户在确认卡上点了「取消」，操作没有执行。不要换个方式重试，先问用户怎么处理。' };
    case 'expired':
      return { ok: false, code: 'OBS_NOT_CONFIRMED', message: `用户在 ${Math.round(CONFIRM_TTL_MS / 60000)} 分钟内没有确认，操作没有执行。需要的话请重新发起，并提醒用户点对话里的确认卡。` };
    default: {
      const left = Math.max(0, Math.round((rec.expiresAt - Date.now()) / 1000));
      return {
        ok: true,
        result: {
          kind: rec.state === 'running' ? 'confirmed_running' : 'awaiting_confirmation',
          job_id: rec.id,
          status: rec.state === 'running' ? 'running' : 'waiting_user',
          bucket: rec.rows[0][1],
          action: CONFIRM_TOOLS[rec.tool].verb,
          ...(rec.state === 'waiting' ? { confirmExpiresInSeconds: left } : {}),
          note: rec.state === 'running'
            ? `用户已确认，正在执行。请调用 obs_job_status(job_id="${rec.id}") 等待结果。`
            : `目标不是默认桶，已在对话里放了一张确认卡（${left} 秒内有效）。请告诉用户点卡片上的「${CONFIRM_TOOLS[rec.tool].button}」；用户点了之后插件会自动执行。之后用 obs_job_status(job_id="${rec.id}") 等结果。不要重复调用本工具，否则会再出一张确认卡。`,
        },
      };
    }
  }
}

// obs_job_status 查询确认编号：等用户确认/操作结束；上传转后台后改查真正的传输任务。
async function confirmStatus(rec, args, callId, startedAt) {
  checkExpiry(rec);
  const wait = Number.isFinite(Number(args.wait_seconds)) ? Math.max(0, Math.min(100, Math.floor(Number(args.wait_seconds)))) : 45;
  const deadline = startedAt + Math.min(wait * 1000, CALL_BUDGET_MS);
  if (args.action === 'cancel') {
    if (rec.state === 'waiting') finishConfirm(rec, 'cancelled', { cancelledBy: 'ai', note: '已由 AI 撤回，没有执行。' });
    else if (rec.state === 'running') return { ok: true, result: { kind: 'confirmed_running', job_id: rec.id, status: 'running', note: '用户已确认、操作已经开始，不能撤回了。请稍后再查看结果。' } };
  }
  while (!FINAL_STATES.has(checkExpiry(rec).state) && Date.now() < deadline) {
    cindy.send({ type: 'tool-progress', callId, message: rec.state === 'waiting' ? '等待用户在对话里的确认卡上点击确认…' : '用户已确认，正在执行…' });
    await waitChange(rec, Math.min(15000, deadline - Date.now()));
  }
  if (rec.state === 'background' && rec.jobId) {
    const left = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    const params = { jobId: rec.jobId, waitSeconds: left, callId };
    if (args.action === 'cancel') params.action = 'cancel';
    if (!params.waitSeconds) params.waitSeconds = 0;
    progressCalls.add(callId);
    return unwrap(await callWorker('job/status', params, callId));
  }
  return confirmOutcome(rec);
}

class PluginError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}

async function loadConfig() {
  const cfg = await (await fetch('/kv')).json();
  return {
    endpoint: typeof cfg.endpoint === 'string' ? cfg.endpoint : '',
    defaultBucket: typeof cfg.defaultBucket === 'string' ? cfg.defaultBucket : '',
  };
}

// 只查“是否已保存”，拿不到原文。
async function savedSecrets() {
  try {
    const res = await fetch('/secrets');
    if (!res.ok) return null;
    const list = await res.json();
    if (!Array.isArray(list)) return null;
    const saved = new Set();
    for (const s of list) if (s && s.saved) saved.add(s.key);
    return saved;
  } catch {
    return null;
  }
}

function localWorkdir(ctx, action) {
  if (!ctx || !ctx.workdir || !ctx.workdir_is_local) {
    throw new PluginError(`当前任务的工作目录不在这台电脑上（例如 SSH 远程工作区），无法${action}。`, 'OBS_NO_LOCAL_WORKDIR');
  }
  return ctx.workdir;
}

function buildParams(tool, args, config, callId) {
  args = args || {};
  const ctx = args.session_context || null;
  const target = { bucket: args.bucket };
  if (tool === 'obs_list') {
    return { config, bucket: args.bucket, prefix: args.prefix, recursive: args.recursive === true, maxKeys: args.max_keys, marker: args.marker };
  }
  if (tool === 'obs_link') {
    return { config, bucket: args.bucket, key: args.key, expiresMinutes: args.expires_minutes };
  }
  if (tool === 'obs_delete') {
    if (!ctx) {
      throw new PluginError('拿不到当前任务的状态，为安全起见没有执行删除。', 'OBS_NO_TASK_CONTEXT');
    }
    if (ctx.workdir_is_read_only) {
      throw new PluginError('当前任务处于只读模式（例如计划模式），不能删除 OBS 上的文件。', 'OBS_READ_ONLY_TASK');
    }
    return { config, ...target, key: args.key, callId };
  }
  if (tool === 'obs_download') {
    const workdir = localWorkdir(ctx, '保存下载文件');
    if (ctx.workdir_is_read_only) {
      throw new PluginError('当前任务处于只读模式（例如计划模式），不能写入下载文件。', 'OBS_READ_ONLY_TASK');
    }
    return {
      config, bucket: args.bucket, key: args.key, fileName: args.file_name,
      waitSeconds: args.wait_seconds, timeoutMinutes: args.timeout_minutes, workdir, callId,
    };
  }
  if (tool === 'obs_upload') {
    const workdir = localWorkdir(ctx, '读取要上传的文件');
    if (ctx.workdir_is_read_only) {
      throw new PluginError('当前任务处于只读模式（例如计划模式），不能上传文件。', 'OBS_READ_ONLY_TASK');
    }
    return {
      config, ...target, path: args.path, key: args.key, overwrite: args.overwrite === true,
      waitSeconds: args.wait_seconds, timeoutMinutes: args.timeout_minutes, workdir, callId,
    };
  }
  if (tool === 'obs_job_status') {
    return { jobId: args.job_id, waitSeconds: args.wait_seconds, action: args.action, callId };
  }
  return { config };
}

async function callWorker(method, params, callId) {
  const long = LONG_METHODS.has(method);
  const req = { method, params, timeoutMs: long ? 120000 : 90000 };
  if (long) req.maxTotalMs = 300000; // 单次最多等 100 秒，Node 定时报进度续期
  if (callId) {
    req.callId = callId;
    req.cancelWithCall = true; // 缺 AK/SK 时由宿主弹保密输入卡；调用取消时一并结束
  }
  try {
    return await cindy.node.request(req);
  } catch (err) {
    return { ok: false, errorCode: 'CALL_FAILED', message: String((err && err.message) || err) };
  }
}

// 插件错误码统一加 OBS_ 前缀，避免与宿主保留码冲突。
function pluginCode(raw) {
  const code = String(raw || 'FAILED').replace(/[^A-Z0-9_]/gi, '_').toUpperCase();
  return (code.startsWith('OBS_') ? code : 'OBS_' + code).slice(0, 64);
}

function unwrap(response) {
  if (response && response.ok && response.result && response.result.__error) {
    const e = response.result.__error;
    return { ok: false, fromWorker: true, code: pluginCode(e.errorCode), message: e.message };
  }
  if (response && response.ok) return { ok: true, result: response.result };
  return { ok: false, fromWorker: false, code: pluginCode(response && response.errorCode), message: (response && response.message) || '' };
}

function sizeText(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[i]}`;
}

// 传输进度：转成工具心跳，避免长传输被当成超时。
const progressCalls = new Set();
function onNodeNotification(msg) {
  if (msg.method !== 'job/progress') return;
  const p = msg.params || {};
  if (!progressCalls.has(p.callId)) return;
  const verb = p.kind === 'upload' ? '已上传' : '已下载';
  const pct = p.total > 0 ? `（${Math.floor((p.done / p.total) * 100)}%）` : '';
  cindy.send({ type: 'tool-progress', callId: p.callId, message: `${verb} ${sizeText(p.done)} / ${sizeText(p.total)}${pct}` });
}

cindy.onHostMessage(async function (msg) {
  if (msg.type === 'event' && msg.name === 'node-notification') { onNodeNotification(msg); return; }
  if (msg.type === 'event' && msg.name === 'card-action') { onCardAction(msg); return; }
  if (msg.type !== 'tool-call') return;
  const method = TOOL_METHODS[msg.tool];
  if (!method) return;
  const startedAt = Date.now();
  const args = msg.args || {};
  // 这些调用中途被宿主取消或超时时，要通知 Node 停下（删除在准备阶段也能停）。
  const isTransfer = method === 'obs/download' || method === 'obs/upload' || method === 'obs/delete';
  try {
    // obs_job_status 查的是确认编号：由插件自己回答。
    if (method === 'job/status' && typeof args.job_id === 'string' && args.job_id.startsWith('confirm-')) {
      const rec = await findConfirm({ id: args.job_id });
      const r = rec
        ? await confirmStatus(rec, args, msg.callId, startedAt)
        : { ok: false, code: 'OBS_JOB_NOT_FOUND', message: '找不到这个确认编号（可能已过期，或插件重启过）。请用 obs_list 核对实际状态，需要的话重新发起。' };
      await reply(msg.callId, r);
      return;
    }
    const config = method === 'job/status' ? null : await loadConfig();
    const params = buildParams(msg.tool, args, config, msg.callId);
    if (config && needsConfirm(msg.tool, args, config)) {
      // 非默认桶：放确认卡，本次调用里先等一会儿；用户点得晚也没关系，点了之后插件自己执行。
      const rec = createConfirm(msg.callId, msg.tool, method, params, describe(msg.tool, args, config));
      const until = startedAt + IN_CALL_WAIT_MS;
      while (rec.state === 'waiting' && Date.now() < until) {
        cindy.send({ type: 'tool-progress', callId: msg.callId, message: '等待用户在对话里的确认卡上点击确认…' });
        await waitChange(rec, Math.min(15000, until - Date.now()));
      }
      const budgetEnd = startedAt + CALL_BUDGET_MS;
      while (rec.state === 'running' && Date.now() < budgetEnd) {
        await waitChange(rec, Math.min(15000, budgetEnd - Date.now()));
      }
      await reply(msg.callId, confirmOutcome(rec));
      return;
    }
    if (LONG_METHODS.has(method)) progressCalls.add(msg.callId);
    const r = unwrap(await callWorker(method, params, msg.callId));
    if (!r.ok) {
      // 首次下载/上传调用还没交卷就被取消或超时：通知 Node 停止传输、删掉没交付的下载文件。
      // obs_job_status 中断不影响后台继续传输。
      if (isTransfer && !r.fromWorker) {
        cindy.node.request({ method: 'job/cancel', params: { callId: msg.callId } }).catch(() => {});
      }
      let message = r.message || 'OBS 调用失败，请稍后重试或在插件设置里点「测试连接」排查。';
      if (method === 'obs/delete' && !r.fromWorker) {
        message = '插件没有拿到删除结果（' + (r.message || '调用中断') + '）。删除已尝试停止，请用 obs_list 确认这个文件是否还在。';
      }
      if (method === 'obs/upload' && !r.fromWorker) {
        message = '插件没有拿到上传结果（' + (r.message || '调用中断') + '）。上传已尝试停止，请用 obs_list 确认 OBS 上是否已有这个文件。';
      }
      await reply(msg.callId, { ok: false, code: r.code, message });
      return;
    }
    await reply(msg.callId, r);
  } catch (err) {
    await reply(msg.callId, {
      ok: false,
      code: err instanceof PluginError ? err.code : 'OBS_PLUGIN_ERROR',
      message: err instanceof PluginError ? err.message : '插件运行出错：' + String((err && err.message) || err) + '。',
    });
  } finally {
    progressCalls.delete(msg.callId);
  }
});

function reply(callId, r) {
  if (r.ok) return cindy.send({ type: 'tool-result', callId, ok: true, result: r.result });
  return cindy.send({ type: 'tool-result', callId, ok: false, errorCode: r.code, message: r.message || 'OBS 调用失败。' });
}

// 设置页「测试连接」：设置页经 BroadcastChannel 发请求，这里转给 Node 进程。AK/SK 仍由宿主注入。
const channel = new BroadcastChannel(CHANNEL);
const handled = new Set();
channel.onmessage = async function (event) {
  const data = event.data || {};
  if (data.type !== 'test-connection' || !data.reqId || handled.has(data.reqId)) return;
  handled.add(data.reqId);
  let reply;
  try {
    const saved = await savedSecrets();
    if (saved && (!saved.has('access_key_id') || !saved.has('secret_access_key'))) {
      reply = { ok: false, message: '还没有保存 AK 和 SK，请先在上方保存。' };
    } else {
      const r = unwrap(await callWorker('obs/ping', { config: await loadConfig() }));
      reply = r.ok ? { ok: true, result: r.result } : { ok: false, message: r.message || '连接失败' };
    }
  } catch (err) {
    reply = { ok: false, message: String((err && err.message) || err) };
  }
  channel.postMessage(Object.assign({ type: 'test-result', reqId: data.reqId }, reply));
};
