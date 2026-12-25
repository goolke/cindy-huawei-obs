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
  obs_upload: { action: 'upload', verb: '上传', title: '上传到非默认桶', button: '确认上传', danger: false },
  obs_delete: { action: 'delete', verb: '删除', title: '删除非默认桶里的文件', button: '确认删除', danger: true },
  obs_link: { action: 'link', verb: '生成链接', title: '为非默认桶里的文件生成分享链接', button: '确认生成', danger: false },
};
// 确认卡 25 分钟内有效（Cindy 让卡片保持可更新最多 30 分钟）。
const CONFIRM_TTL_MS = 25 * 60 * 1000;
// 跨电脑的插件调用每次最多 120 秒：本次调用里最多等用户 40 秒，整次调用控制在约 95 秒内。
const IN_CALL_WAIT_MS = 40 * 1000;
const CALL_BUDGET_MS = 95 * 1000;
const KEEP_FINISHED_MS = 30 * 60 * 1000;
const BG_POLL_MS = 30 * 1000;
const CONFIRMED_UPLOAD_WAIT_SECONDS = 20;
// 确认记录存在插件私有数据目录，每条一个文件：插件闲置被停掉后用户再点卡片也能接着处理。
const STORE_DIR = 'confirmations';
const FINAL_STATES = new Set(['done', 'stopped', 'failed', 'cancelled', 'expired']);
const confirms = new Map(); // 确认编号 -> 记录（内存里的那一份为准）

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

// 控制字符、零宽字符、文字方向控制符等看不见的字符在卡片上显示成 \u{…}，免得名字“看起来一样”。
// 也包括不换行空格等特殊空格、开头/结尾的普通空格，以及容易“看起来一样”的组合附加符号
// （分解形式的字符、或附在英文字母上的符号）；印地文、emoji 等正常文字照常显示。
function visible(text) {
  const esc = (c) => `\\u{${c.codePointAt(0).toString(16).toUpperCase()}}`;
  const raw = String(text == null ? '' : text);
  const decomposed = raw !== raw.normalize('NFC');
  let out = '';
  let prev = '';
  for (const ch of raw) {
    if (/[\p{C}\p{Zl}\p{Zp}]/u.test(ch) || (ch !== ' ' && /\p{Zs}/u.test(ch))) out += esc(ch);
    else if (/\p{M}/u.test(ch) && (decomposed || /^[\x00-\x7F]$/.test(prev))) out += esc(ch);
    else out += ch;
    prev = ch;
  }
  return out.replace(/^ +| +$/g, (m) => m.replace(/ /g, esc));
}

function minutesText(minutes) {
  if (minutes >= 1440 && minutes % 1440 === 0) return `${minutes / 1440} 天`;
  if (minutes >= 60 && minutes % 60 === 0) return `${minutes / 60} 小时`;
  return `${minutes} 分钟`;
}

function randomHex(bytes) {
  const buf = new Uint8Array(bytes);
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') globalThis.crypto.getRandomValues(buf);
  else for (let i = 0; i < bytes; i++) buf[i] = Math.floor(Math.random() * 256);
  return Array.from(buf, (b) => b.toString(16).padStart(2, '0')).join('');
}

const CONFIRM_ID_RE = /^confirm-[0-9a-f]{24}$/;

// 卡片 callId 可能含任意字符，索引文件名用它的 FNV-1a 64 位摘要，文件里再核对原值。
function cardKey(callId) {
  let h = 0xcbf29ce484222325n;
  for (const ch of String(callId)) {
    h ^= BigInt(ch.codePointAt(0));
    h = (h * 0x100000001b3n) & 0xffffffffffffffffn;
  }
  return h.toString(16).padStart(16, '0');
}

// 卡片上展示的内容来自 Node 端预检（与真正执行时同一套解析），见 worker 的 obs/prepare。
function describe(tool, prep, args) {
  const rows = [['桶', visible(prep.bucket)]];
  if (tool === 'obs_upload') {
    const asked = typeof args.path === 'string' ? args.path.trim() : '';
    rows.push(['本地文件', visible(prep.rel) + (asked && asked !== prep.rel ? `（AI 给的路径：${visible(asked)}）` : '')]);
    rows.push(['大小 / 修改时间', `${prep.sizeText} · ${prep.modified}`]);
    rows.push(['上传为', visible(prep.key)]);
    rows.push(['已有同名文件时', args.overwrite === true ? '覆盖' : '不覆盖（报错）']);
  } else if (tool === 'obs_link') {
    rows.push(['文件', visible(prep.key)]);
    rows.push(['有效期', minutesText(prep.minutes)]);
  } else {
    rows.push(['文件', visible(prep.key)]);
  }
  return rows;
}

function confirmCard(rec, frozen) {
  const c = CONFIRM_TOOLS[rec.tool];
  const changed = rec.state === 'done' && rec.result && rec.result.fileChangedDuringUpload === true;
  const status = frozen ? ['waiting', '上传仍在后台进行'] : changed ? ['failure', '上传完成，但本地文件在上传过程中被改动过'] : {
    waiting: ['waiting', `请确认：${c.title}`],
    running: ['running', `已确认，正在${c.verb}…`],
    background: ['running', '已确认，文件较大，正在后台上传…'],
    stopped: ['cancelled', '上传已停止'],
    cancelled: ['cancelled', `已取消${c.verb}`],
    expired: ['cancelled', `超过 ${Math.round(CONFIRM_TTL_MS / 60000)} 分钟没有确认，已取消${c.verb}`],
    done: ['success', `${c.verb}完成`],
    failed: ['failure', `${c.verb}没有成功`],
  }[rec.state];
  const noteText = changed ? 'OBS 上的内容可能和你确认时的版本不一致，请核对后再使用。' : rec.note;
  const lines = rec.rows.map(([k, v]) => `<div style="display:flex;gap:8px;margin:2px 0"><span style="flex:none;width:104px;opacity:.65">${escapeHtml(k)}</span><span style="word-break:break-all;white-space:pre-wrap">${escapeHtml(v)}</span></div>`).join('');
  const buttons = rec.state === 'waiting'
    ? `<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        <button data-ghost-action="obs-confirm" data-ghost-primary data-ghost-pending-label="正在处理…" style="padding:6px 14px;border-radius:6px;border:1px solid ${c.danger ? '#d9534f' : 'rgba(80,140,255,.7)'};background:${c.danger ? '#d9534f' : 'rgba(80,140,255,.9)'};color:#fff;font:inherit;cursor:pointer">${escapeHtml(c.button)}</button>
        <button data-ghost-action="obs-cancel" style="padding:6px 14px;border-radius:6px;border:1px solid var(--border-default, rgba(128,128,128,.4));background:transparent;color:inherit;font:inherit;cursor:pointer">取消</button>
      </div>`
    : '';
  const note = noteText ? `<div style="margin-top:8px;opacity:.75;word-break:break-all">${escapeHtml(noteText)}</div>` : '';
  return `<div style="padding:12px 14px;font-size:13px;line-height:1.5;color:var(--text-primary, inherit)">
    <div style="font-weight:600;margin-bottom:6px"><span data-ghost-status="${status[0]}"></span>${escapeHtml(status[1])}</div>
    ${lines}${note}${buttons}</div>`;
}

function cardHeight(rec) {
  let lines = 2 + (rec.state === 'waiting' ? 2 : 0) + (rec.note ? Math.ceil(rec.note.length / 32) : 0);
  for (const [, v] of rec.rows) lines += Math.max(1, Math.ceil(String(v).length / 30));
  return Math.min(600, 40 + lines * 22);
}

const cardQueues = new Map(); // 卡片 callId -> { last, queue }
function showCard(rec, forceFinal) {
  if (rec.cardFrozen) return Promise.resolve();
  const html = confirmCard(rec, forceFinal === true && !FINAL_STATES.has(rec.state));
  const final = forceFinal === true || FINAL_STATES.has(rec.state);
  const height = cardHeight(rec);
  // Cindy 对同一张卡限速 ≥1 秒/版，每张卡各自排队，靠得太近的更新会被丢弃。
  const q = cardQueues.get(rec.cardId) || { last: 0, queue: Promise.resolve() };
  cardQueues.set(rec.cardId, q);
  q.queue = q.queue.then(async () => {
    const wait = q.last + 1100 - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    q.last = Date.now();
    try {
      await cindy.send({ type: 'card-update', callId: rec.cardId, v: 2, state: final ? 'done' : 'working', html, height });
    } catch { /* 卡片显示失败不影响结果 */ }
    if (final) setTimeout(() => { if (cardQueues.get(rec.cardId) === q) cardQueues.delete(rec.cardId); }, 5000);
  });
  return q.queue;
}

// ---- 持久化（插件私有数据目录） ----
// 不保存限时链接原文；其它结果（删除/上传回执）不含敏感信息。
// 每条记录带递增的 rev，以磁盘上 rev 更大的为准。Cindy 同一时间只运行一个插件实例（更新、重启时
// 先停旧的再起新的），rev 主要防止旧实例残留的写盘盖住新状态，不负责两个实例同时处理同一条记录。
function persistable(rec) {
  const keepResult = rec.result && rec.result.kind !== 'link' ? rec.result : null;
  return {
    id: rec.id, cardId: rec.cardId, sessionId: rec.sessionId, tool: rec.tool, method: rec.method, params: rec.params, rows: rec.rows,
    state: rec.state, rev: rec.rev, createdAt: rec.createdAt, updatedAt: rec.updatedAt, finishedAt: rec.finishedAt || null,
    expiresAt: rec.expiresAt, cardFrozen: rec.cardFrozen === true,
    result: keepResult, error: rec.error, jobId: rec.jobId, note: rec.note, cancelledBy: rec.cancelledBy || null,
  };
}

async function fsCall(req) {
  const r = await cindy.fs({ root: 'data', ...req });
  if (!r || r.ok !== true) throw new Error((r && r.message) || '读写插件数据目录失败');
  return r;
}

function recordPath(id) {
  return `${STORE_DIR}/${id}.json`;
}

function indexPath(cardId) {
  return `${STORE_DIR}/card-${cardKey(cardId)}.json`;
}

// 同一条记录的写盘按顺序排队，每次写的都是当时最新的状态，旧状态不会盖住新状态。
function enqueue(rec, job) {
  const run = (rec.writeChain || Promise.resolve()).then(job);
  rec.writeChain = run.catch(() => {});
  return run;
}

function persist(rec) {
  rec.rev = (rec.rev || 0) + 1;
  rec.updatedAt = Date.now();
  return enqueue(rec, () => fsCall({ op: 'write', path: recordPath(rec.id), content: JSON.stringify(persistable(rec)) }));
}

// 终态写盘失败时再试两次（1 秒、3 秒后），尽量别让磁盘停在旧状态。
function persistFinal(rec) {
  const attempt = (n) => persist(rec).catch(() => {
    if (n < 2) setTimeout(() => attempt(n + 1), n === 0 ? 1000 : 3000);
  });
  attempt(0);
}

async function storeReadJson(path) {
  try {
    const r = await fsCall({ op: 'read', path });
    return JSON.parse(r.content);
  } catch {
    return null;
  }
}

function storeDelete(rec) {
  return enqueue(rec, async () => {
    await fsCall({ op: 'delete', path: recordPath(rec.id) }).catch(() => {});
    await fsCall({ op: 'delete', path: indexPath(rec.cardId) }).catch(() => {});
  });
}

// 终态记录保留 30 分钟（从结束时算起），之后从内存和磁盘删掉。
function scheduleCleanup(rec) {
  clearTimeout(rec.cleanupTimer);
  const left = Math.max(0, (rec.finishedAt || Date.now()) + KEEP_FINISHED_MS - Date.now());
  rec.cleanupTimer = setTimeout(() => {
    if (confirms.get(rec.id) === rec) confirms.delete(rec.id);
    storeDelete(rec);
  }, left);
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

// 进入终态：更新卡片、写盘、唤醒等待者。已是终态时不再改动。
function finishConfirm(rec, state, fields) {
  if (FINAL_STATES.has(rec.state)) return;
  Object.assign(rec, fields || {});
  rec.state = state;
  rec.finishedAt = Date.now();
  clearTimeout(rec.timer);
  clearTimeout(rec.pollTimer);
  scheduleCleanup(rec);
  showCard(rec);
  persistFinal(rec);
  notify(rec);
}

function expireIfDue(rec) {
  if (rec && rec.state === 'waiting' && Date.now() >= rec.expiresAt) finishConfirm(rec, 'expired');
  return rec;
}

// 磁盘上有更新的版本（另一个实例处理过）就采用它。返回 true 表示状态被别处改过。
const ADOPT_FIELDS = ['state', 'rev', 'updatedAt', 'finishedAt', 'cardFrozen', 'result', 'error', 'jobId', 'note', 'cancelledBy'];
async function refreshFromDisk(rec) {
  const disk = await storeReadJson(recordPath(rec.id));
  if (!disk || disk.id !== rec.id || !((disk.rev || 0) > (rec.rev || 0))) return false;
  const before = rec.state;
  for (const k of ADOPT_FIELDS) rec[k] = disk[k];
  if (rec.state !== before) {
    clearTimeout(rec.timer);
    clearTimeout(rec.pollTimer);
    if (FINAL_STATES.has(rec.state)) scheduleCleanup(rec);
    else if (rec.state === 'background') pollBackground(rec);
    else if (rec.state === 'waiting') armExpiry(rec);
    else if (rec.state === 'running') checkInterrupted(rec);
    notify(rec);
  }
  return true;
}

function armExpiry(rec) {
  clearTimeout(rec.timer);
  rec.timer = setTimeout(async () => {
    await refreshFromDisk(rec); // 别的实例可能已经执行了，不能再标成过期
    expireIfDue(rec);
  }, Math.max(0, rec.expiresAt - Date.now()) + 50);
}

// 恢复出来的“执行中”记录：执行通常不到 1 分半（上传 20 秒后就转后台），单次 Node 调用最长 5 分钟，
// 超过 6 分钟没动静才算中断。
const STALE_RUNNING_MS = 6 * 60 * 1000;
function checkInterrupted(rec) {
  clearTimeout(rec.timer);
  const wait = (rec.updatedAt || 0) + STALE_RUNNING_MS - Date.now();
  if (wait > 0) {
    rec.timer = setTimeout(async () => {
      await refreshFromDisk(rec);
      if (rec.state === 'running') checkInterrupted(rec);
    }, wait + 50);
    return;
  }
  rec.state = 'interrupted';
  finishConfirm(rec, 'failed', {
    error: { code: 'OBS_RESULT_UNKNOWN', message: `插件在${CONFIRM_TOOLS[rec.tool].verb}过程中重启过，没拿到最终结果。请用 obs_list 核对 OBS 上这个文件的实际状态。` },
    note: '插件中途重启过，结果不明，请让 AI 核对。',
  });
}

// 从磁盘恢复（插件重启过）。同一编号只恢复一份。
function revive(saved) {
  if (confirms.has(saved.id)) return confirms.get(saved.id);
  const rec = { ...saved, waiters: [], timer: null, pollTimer: null, cleanupTimer: null, writeChain: null, revived: true };
  confirms.set(rec.id, rec);
  if (rec.state === 'waiting') {
    armExpiry(rec);
    expireIfDue(rec);
  } else if (rec.state === 'running') {
    checkInterrupted(rec); // 不会再次执行
  } else if (rec.state === 'background') {
    pollBackground(rec);
  } else {
    if (!rec.finishedAt) rec.finishedAt = rec.updatedAt || rec.createdAt || Date.now();
    scheduleCleanup(rec);
  }
  return rec;
}

async function findById(id) {
  if (!CONFIRM_ID_RE.test(String(id))) return null;
  const known = confirms.get(id);
  if (known) {
    if (!FINAL_STATES.has(known.state)) await refreshFromDisk(known);
    return expireIfDue(known);
  }
  const saved = await storeReadJson(recordPath(id));
  if (!saved || saved.id !== id) return null;
  return revive(saved);
}

async function findByCard(cardId) {
  for (const rec of confirms.values()) {
    if (rec.cardId === cardId) return findById(rec.id);
  }
  const idx = await storeReadJson(indexPath(cardId));
  if (!idx || idx.cardId !== cardId) return null;
  return findById(idx.id);
}

// 插件启动时整理：恢复每条记录（过期的等待改成已过期、中断的执行标成结果不明、终态记录按结束时间清理），
// 删掉没有对应记录的索引文件。以记录里的时间为准，不看文件修改时间。
async function sweepStore() {
  let entries = [];
  try {
    entries = (await fsCall({ op: 'list', path: STORE_DIR })).entries || [];
  } catch {
    return;
  }
  for (const e of entries) {
    let path = e && typeof e.path === 'string' ? e.path : '';
    if (!path) continue;
    if (!path.startsWith(`${STORE_DIR}/`)) path = `${STORE_DIR}/${path}`;
    const rec = /\/(confirm-[0-9a-f]{24})\.json$/.exec(path);
    if (rec) {
      if (!(await findById(rec[1]))) fsCall({ op: 'delete', path }).catch(() => {}); // 读不出来的坏文件
      continue;
    }
    if (/\/card-[0-9a-f]{16}\.json$/.test(path)) {
      const idx = await storeReadJson(path);
      const alive = idx && CONFIRM_ID_RE.test(String(idx.id)) && (confirms.has(idx.id) || await storeReadJson(recordPath(idx.id)));
      if (!alive) fsCall({ op: 'delete', path }).catch(() => {});
    }
  }
}

// 先写好记录再出卡：卡片能点的时候，点击一定找得到记录。
async function createConfirm(callId, sessionId, tool, method, params, rows) {
  const now = Date.now();
  const rec = {
    id: `confirm-${randomHex(12)}`, cardId: callId, sessionId: sessionId || null, tool, method, params, rows,
    state: 'waiting', rev: 0, createdAt: now, updatedAt: now, finishedAt: null, expiresAt: now + CONFIRM_TTL_MS, cardFrozen: false,
    waiters: [], timer: null, pollTimer: null, cleanupTimer: null, writeChain: null, result: null, error: null, jobId: null, note: '',
  };
  await persist(rec);
  try {
    await fsCall({ op: 'write', path: indexPath(callId), content: JSON.stringify({ cardId: callId, id: rec.id }) });
  } catch (err) {
    fsCall({ op: 'delete', path: recordPath(rec.id) }).catch(() => {});
    throw err;
  }
  confirms.set(rec.id, rec);
  armExpiry(rec);
  showCard(rec);
  return rec;
}

// 后台上传：Node 任务的结果映射回确认记录。返回 true 表示已到终态。
function applyJobResult(rec, r) {
  if (r.ok) {
    const res = r.result || {};
    if (res.kind === 'upload') { finishConfirm(rec, 'done', { result: res, note: '' }); return true; }
    if (res.kind === 'upload_cancelled') { finishConfirm(rec, 'stopped', { result: res, note: res.note || '' }); return true; }
    return false;
  }
  if (r.fromWorker) {
    const message = r.code === 'OBS_JOB_NOT_FOUND'
      ? '后台上传任务找不到了（插件进程重启过），结果不明。请用 obs_list 核对 OBS 上这个文件的实际状态。'
      : r.message || '后台上传失败。';
    finishConfirm(rec, 'failed', { error: { code: r.code === 'OBS_JOB_NOT_FOUND' ? 'OBS_RESULT_UNKNOWN' : r.code, message }, note: message });
    return true;
  }
  return false; // 调用本身出错（偶发），下次再查
}

// Cindy 只让卡片在首个“进行中”版本后 30 分钟内可更新；快到时先把卡片定格，结果改由 AI 查看。
const CARD_WINDOW_MS = 28 * 60 * 1000;
function freezeCardIfDue(rec) {
  if (rec.cardFrozen || Date.now() < rec.createdAt + CARD_WINDOW_MS) return;
  rec.note = '上传还在后台进行，这张卡之后不会再更新；结果请让 AI 用 obs_job_status 查看。';
  showCard(rec, true);
  rec.cardFrozen = true;
  persist(rec).catch(() => {});
}

function pollBackground(rec) {
  clearTimeout(rec.pollTimer);
  rec.pollTimer = setTimeout(async () => {
    if (rec.state !== 'background') return;
    freezeCardIfDue(rec);
    const r = unwrap(await callWorker('job/status', { jobId: rec.jobId, waitSeconds: 0 }, null));
    if (rec.state !== 'background') return;
    if (!r.ok && r.code === 'OBS_JOB_NOT_FOUND' && await refreshFromDisk(rec)) return; // 别的实例已有结果
    if (rec.state === 'background' && !applyJobResult(rec, r)) pollBackground(rec);
  }, BG_POLL_MS);
}

// 用户点了确认：插件自己执行，不依赖当初那次工具调用还在不在。
async function runConfirmed(rec) {
  if (rec.state !== 'waiting') return;
  clearTimeout(rec.timer);
  rec.state = 'running'; // 同步改状态，重复点击不会再执行
  notify(rec);
  try {
    await persist(rec); // 先记下“已开始”，插件中途重启也不会重复执行
  } catch {
    finishConfirm(rec, 'failed', {
      error: { code: 'OBS_STORE_FAILED', message: '插件没能记录确认状态，为安全起见没有执行。请稍后重新发起。' },
      note: '没能记录确认状态，没有执行。',
    });
    return;
  }
  showCard(rec);
  const params = { ...rec.params };
  delete params.callId;
  if (rec.method === 'obs/upload') params.waitSeconds = CONFIRMED_UPLOAD_WAIT_SECONDS; // 没传完就转后台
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
    rec.state = 'background';
    rec.jobId = res.job_id;
    rec.result = res;
    rec.note = '上传完成后这张卡会自动更新（卡片最多跟进约 28 分钟，之后结果请问 AI）。';
    showCard(rec);
    persist(rec).catch(() => {});
    notify(rec);
    pollBackground(rec);
  } else {
    finishConfirm(rec, 'done', { result: res, note: res.kind === 'link' && res.expiresAt ? `链接有效至 ${res.expiresAt}。` : '' });
  }
}

async function onCardAction(msg) {
  const ack = (status, note) => {
    if (msg.clickId) cindy.send({ type: 'card-action-ack', clickId: msg.clickId, status, ...(note ? { note } : {}) });
  };
  try {
    const known = msg.actionId === 'obs-confirm' || msg.actionId === 'obs-cancel';
    const rec = known ? await findByCard(msg.callId) : null;
    if (!rec || rec.state !== 'waiting') {
      const why = rec && rec.state === 'expired' ? '这个确认已经过期' : '这个确认已经处理过或已失效';
      ack('rejected', `${why}，没有执行任何操作。需要的话请让 AI 重新发起。`);
      if (rec && FINAL_STATES.has(rec.state)) showCard(rec); // 把还显示按钮的旧卡换成最终状态
      return;
    }
    ack('accepted');
    if (msg.actionId === 'obs-confirm') await runConfirmed(rec);
    else finishConfirm(rec, 'cancelled', { cancelledBy: 'user' });
  } catch (err) {
    ack('rejected', '插件处理这次点击时出错，没有执行。请让 AI 重新发起。');
  }
}

// 把确认记录换成交给 AI 的结果。ok:false 时带错误码。
function confirmOutcome(rec) {
  const verb = CONFIRM_TOOLS[rec.tool].verb;
  switch (rec.state) {
    case 'done':
      if (!rec.result) {
        return { ok: true, result: { kind: 'confirmed_done', job_id: rec.id, status: 'done', note: `用户已确认，${verb}已完成。插件重启过，没有保留结果详情（限时链接不落盘）；需要链接的话请重新生成。` } };
      }
      return { ok: true, result: rec.result };
    case 'stopped':
    case 'background':
      return { ok: true, result: rec.state === 'background' ? { ...rec.result, job_id: rec.id, note: `用户已确认，文件较大，正在后台上传。请调用 obs_job_status(job_id="${rec.id}") 等待结果。` } : rec.result };
    case 'failed':
      return { ok: false, code: rec.error.code, message: rec.error.message };
    case 'cancelled':
      if (rec.cancelledBy === 'ai') return { ok: false, code: 'OBS_NOT_CONFIRMED', message: '这个确认已撤回，操作没有执行。' };
      return { ok: false, code: 'OBS_NOT_CONFIRMED', message: '用户在确认卡上点了「取消」，操作没有执行。不要换个方式重试，先问用户怎么处理。' };
    case 'expired':
      return { ok: false, code: 'OBS_NOT_CONFIRMED', message: `用户在 ${Math.round(CONFIRM_TTL_MS / 60000)} 分钟内没有确认，操作没有执行。需要的话请重新发起，并提醒用户点对话里的确认卡。` };
    default: {
      const left = Math.max(0, Math.round((rec.expiresAt - Date.now()) / 1000));
      const running = rec.state === 'running';
      return {
        ok: true,
        result: {
          kind: running ? 'confirmed_running' : 'awaiting_confirmation',
          job_id: rec.id,
          status: running ? 'running' : 'waiting_user',
          bucket: rec.params.bucket,
          action: verb,
          ...(running ? {} : { confirmExpiresInSeconds: left }),
          note: running
            ? `用户已确认，正在执行。请调用 obs_job_status(job_id="${rec.id}") 等待结果。`
            : `目标不是默认桶，已在对话里放了一张确认卡（${left} 秒内有效）。请告诉用户点卡片上的「${CONFIRM_TOOLS[rec.tool].button}」；用户点了之后插件会自动执行。之后用 obs_job_status(job_id="${rec.id}") 等结果。不要重复调用本工具，否则会再出一张确认卡。`,
        },
      };
    }
  }
}

function readWait(args) {
  const raw = args.wait_seconds;
  if (raw === undefined || raw === null || raw === '') return 45;
  const v = Number(raw);
  if (!Number.isFinite(v) || v < 0) throw new PluginError('wait_seconds 必须是 0–100 之间的数字。', 'OBS_BAD_ARGS');
  return Math.min(100, Math.floor(v));
}

// 等待确认/执行，期间每 15 秒报一次进度。
async function waitWhile(rec, states, until, callId) {
  while (states.includes(expireIfDue(rec).state) && Date.now() < until) {
    cindy.send({ type: 'tool-progress', callId, message: rec.state === 'waiting' ? '等待用户在对话里的确认卡上点击确认…' : '用户已确认，正在执行…' });
    await waitChange(rec, Math.min(15000, until - Date.now()));
  }
}

// obs_job_status 查询确认编号：等用户确认/操作结束；上传转后台后改查真正的传输任务。
async function confirmStatus(rec, args, callId, startedAt) {
  const deadline = startedAt + Math.min(readWait(args) * 1000, CALL_BUDGET_MS);
  if (args.action === 'cancel') {
    if (rec.state === 'waiting') finishConfirm(rec, 'cancelled', { cancelledBy: 'ai', note: '已由 AI 撤回，没有执行。' });
    else if (rec.state === 'running') return { ok: true, result: { kind: 'confirmed_running', job_id: rec.id, status: 'running', note: '用户已确认、操作已经开始，不能撤回了。请稍后再查看结果。' } };
  }
  await waitWhile(rec, ['waiting', 'running'], deadline, callId);
  if (rec.state === 'background' && rec.jobId) {
    const left = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    const params = { jobId: rec.jobId, waitSeconds: args.action === 'cancel' ? 0 : left, callId };
    if (args.action === 'cancel') params.action = 'cancel';
    progressCalls.add(callId);
    const r = unwrap(await callWorker('job/status', params, callId));
    applyJobResult(rec, r);
    if (!FINAL_STATES.has(rec.state) && r.ok) {
      const note = r.result && r.result.kind === 'upload_cancelling'
        ? `已发出取消，上传正在停止，还没有确认最终结果。请稍后调用 obs_job_status(job_id="${rec.id}") 查看。`
        : `上传仍在后台进行。请调用 obs_job_status(job_id="${rec.id}") 继续等待结果，传 action:"cancel" 可取消。`;
      return { ok: true, result: { ...r.result, job_id: rec.id, note } };
    }
    if (!FINAL_STATES.has(rec.state)) return r;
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
  const ctx = args.session_context || null;
  // 这些调用中途被宿主取消或超时时，要通知 Node 停下（删除在准备阶段也能停）。
  const isTransfer = method === 'obs/download' || method === 'obs/upload' || method === 'obs/delete';
  try {
    // obs_job_status 查的是确认编号：由插件自己回答。确认记录只对发起它的任务可见。
    if (method === 'job/status' && typeof args.job_id === 'string' && args.job_id.trim().startsWith('confirm-')) {
      const rec = await findById(args.job_id.trim());
      const visibleHere = rec && (rec.sessionId || null) === ((ctx && ctx.session_id) || null);
      const r = visibleHere
        ? await confirmStatus(rec, args, msg.callId, startedAt)
        : { ok: false, code: 'OBS_JOB_NOT_FOUND', message: '找不到这个确认编号（可能已过期，或不是这个任务发起的）。请用 obs_list 核对实际状态，需要的话重新发起。' };
      await reply(msg.callId, r);
      return;
    }
    const config = method === 'job/status' ? null : await loadConfig();
    const params = buildParams(msg.tool, args, config, msg.callId);
    if (config && needsConfirm(msg.tool, args, config)) {
      // 非默认桶：先按真正执行时的规则预检，卡片上显示的就是实际会做的事。
      const prep = unwrap(await callWorker('obs/prepare', { ...params, action: CONFIRM_TOOLS[msg.tool].action }, msg.callId));
      if (!prep.ok) { await reply(msg.callId, prep); return; }
      const p = prep.result;
      params.bucket = p.bucket;
      if (msg.tool === 'obs_link') { params.key = p.key; params.expiresMinutes = p.minutes; }
      if (msg.tool === 'obs_delete') params.key = p.key;
      if (msg.tool === 'obs_upload') params.expect = p.expect;
      let rec;
      try {
        rec = await createConfirm(msg.callId, ctx && ctx.session_id, msg.tool, method, params, describe(msg.tool, p, args));
      } catch {
        await reply(msg.callId, { ok: false, code: 'OBS_STORE_FAILED', message: '插件没能保存确认记录，所以没有发出确认卡，也没有执行。请稍后重试。' });
        return;
      }
      // 本次调用里先等一会儿；用户点得晚也没关系，点了之后插件自己执行。
      await waitWhile(rec, ['waiting'], startedAt + IN_CALL_WAIT_MS, msg.callId);
      await waitWhile(rec, ['running'], startedAt + CALL_BUDGET_MS, msg.callId);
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

// 插件启动时整理确认记录。旧版本放在 /kv 里的记录由设置页下次保存时顺手去掉。
setTimeout(() => {
  sweepStore().catch(() => {});
}, 0);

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
