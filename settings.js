// 设置页：区域和默认桶存 /kv（不含任何密钥）；AK/SK 只经 /secrets 交给宿主保险库，读不回原文。
const CHANNEL = 'huawei-obs';
const $ = (id) => document.getElementById(id);

function setStatus(el, text, kind) {
  el.textContent = text || '';
  el.className = 'status' + (kind ? ' ' + kind : '');
}

async function readKv() {
  const res = await fetch('/kv');
  if (!res.ok) throw new Error('读取设置失败（' + res.status + '）');
  return res.json();
}

// /kv 是整体覆盖：先读旧值再合并写回；多次保存排队执行，避免互相覆盖。
let kvQueue = Promise.resolve();
function writeKv(patch) {
  const run = kvQueue.then(async () => {
    const cfg = await readKv();
    Object.assign(cfg, patch);
    delete cfg.pendingConfirmations; // 1.1.0–1.1.1 放在这里的确认记录，现在改存插件数据目录
    return fetch('/kv', { method: 'PUT', body: JSON.stringify(cfg) });
  });
  kvQueue = run.catch(() => {});
  return run;
}

async function loadConfig() {
  let cfg = {};
  try { cfg = await readKv(); } catch (err) { setStatus($('confStatus'), String(err.message || err), 'err'); }
  $('endpoint').value = cfg.endpoint || '';
  $('defaultBucket').value = cfg.defaultBucket || '';
}

function checkEndpoint(text) {
  if (!text) return '请填写区域，例如 cn-north-4';
  if (/^[a-z]{2}-[a-z]+-\d+$/i.test(text)) return null;
  if (/^http:\/\//i.test(text)) return '访问域名需要用 https://';
  const host = text.replace(/^https:\/\//i, '').replace(/\/+$/, '');
  if (!/^[A-Za-z0-9.-]+(:\d{1,5})?$/.test(host)) return '只填区域或域名，例如 cn-north-4 或 obs.cn-north-4.myhuaweicloud.com';
  return null;
}

async function saveConf() {
  const endpoint = $('endpoint').value.trim();
  const bucket = $('defaultBucket').value.trim();
  const bad = checkEndpoint(endpoint);
  if (bad) { setStatus($('confStatus'), bad, 'err'); return false; }
  if (bucket && !/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(bucket)) {
    setStatus($('confStatus'), '桶名格式不对（3–63 位小写字母、数字、点或连字符）', 'err');
    return false;
  }
  try {
    const res = await writeKv({ endpoint, defaultBucket: bucket });
    setStatus($('confStatus'), res.ok ? '已保存' : '保存失败（' + res.status + '）', res.ok ? 'ok' : 'err');
    return res.ok;
  } catch (err) {
    setStatus($('confStatus'), String(err.message || err), 'err');
    return false;
  }
}

// ---------- 保险库里的密钥（只写，读不回原文） ----------

const SECRETS = {
  access_key_id: { state: 'akState', input: 'ak', status: 'akStatus', name: 'AK' },
  secret_access_key: { state: 'skState', input: 'sk', status: 'skStatus', name: 'SK' },
};

async function loadSecretStates() {
  let list = null;
  try { list = await (await fetch('/secrets')).json(); } catch { /* 下面按未知处理 */ }
  for (const [key, ui] of Object.entries(SECRETS)) {
    const el = $(ui.state);
    const item = Array.isArray(list) ? list.find((s) => s.key === key) : null;
    if (!Array.isArray(list)) {
      el.textContent = '无法读取' + ui.name + '状态';
      el.className = 'pw-state';
    } else if (item && item.saved) {
      el.textContent = item.tail ? '已保存（末尾 ' + item.tail + '）' : '已保存';
      el.className = 'pw-state saved';
    } else {
      el.textContent = '还没有保存' + ui.name;
      el.className = 'pw-state missing';
    }
  }
}

async function saveSecret(key) {
  const ui = SECRETS[key];
  const input = $(ui.input);
  const value = input.value.trim();
  if (!value) { setStatus($(ui.status), '请先输入' + ui.name, 'err'); return; }
  try {
    const res = await fetch('/secrets/' + key, { method: 'PUT', body: JSON.stringify({ value }) });
    setStatus($(ui.status), res.ok ? ui.name + '已保存到 Cindy 保险库' : '保存失败（' + res.status + '）', res.ok ? 'ok' : 'err');
  } catch (err) {
    setStatus($(ui.status), '保存失败：' + String((err && err.message) || err), 'err');
  } finally {
    input.value = ''; // 无论成败都清空，不在页面里保留
  }
  loadSecretStates();
}

async function clearSecret(key) {
  const ui = SECRETS[key];
  try {
    const res = await fetch('/secrets/' + key, { method: 'DELETE' });
    setStatus($(ui.status), res.ok ? ui.name + '已清除' : '清除失败（' + res.status + '）', res.ok ? 'ok' : 'err');
  } catch (err) {
    setStatus($(ui.status), '清除失败：' + String((err && err.message) || err), 'err');
  }
  loadSecretStates();
}

// ---------- 经插件后台测试：唤醒后台，BroadcastChannel 发请求，按 reqId 重发直到收到回执 ----------

const channel = new BroadcastChannel(CHANNEL);
const pending = new Map();

channel.onmessage = (event) => {
  const data = event.data || {};
  if (data.type !== 'test-result') return;
  const done = pending.get(data.reqId);
  if (done) done(data);
};

async function askBackground(type) {
  try { await fetch('/wake'); } catch { /* 已在运行时忽略 */ }
  const reqId = type + '-' + Date.now() + '-' + Math.random().toString(36).slice(2);
  return new Promise((resolve) => {
    const send = () => channel.postMessage({ type, reqId });
    let tries = 0;
    const timer = setInterval(() => { if (++tries > 10) clearInterval(timer); else send(); }, 600);
    const stop = setTimeout(() => finish({ ok: false, message: '等待超时：插件后台没有响应，请稍后再试。' }), 100000);
    function finish(data) { clearInterval(timer); clearTimeout(stop); pending.delete(reqId); resolve(data); }
    pending.set(reqId, finish);
    send();
  });
}

async function testConnection() {
  const btn = $('test');
  const out = $('testResult');
  out.hidden = true;
  if (!(await saveConf())) { setStatus($('testStatus'), '请先修正区域或桶名', 'err'); return; }
  btn.disabled = true;
  setStatus($('testStatus'), '连接中…');
  const result = await askBackground('test-connection');
  btn.disabled = false;
  if (result.ok) {
    const r = result.result || {};
    setStatus($('testStatus'), '连接成功', 'ok');
    const lines = ['访问域名：' + (r.endpoint || '')];
    if (r.bucket) {
      lines.push('默认桶：' + r.bucket + '（可以访问）');
      const sample = Array.isArray(r.sample) ? r.sample : [];
      lines.push(sample.length ? '桶里的前几个文件：' : '桶里暂时没有文件。', ...sample.map((k) => '  ' + k));
    }
    if (Array.isArray(r.buckets)) {
      lines.push('', '这个 AK 能看到的桶（' + r.buckets.length + ' 个）：',
        ...r.buckets.map((b) => '  ' + b.name + (b.region ? '（' + b.region + '）' : '')));
    }
    if (r.bucketsNote) lines.push('', r.bucketsNote);
    out.textContent = lines.join('\n');
  } else {
    setStatus($('testStatus'), '连接失败', 'err');
    out.textContent = result.message || '未知错误';
  }
  out.hidden = false;
}

$('saveConf').addEventListener('click', saveConf);
$('saveAk').addEventListener('click', () => saveSecret('access_key_id'));
$('clearAk').addEventListener('click', () => clearSecret('access_key_id'));
$('ak').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveSecret('access_key_id'); });
$('saveSk').addEventListener('click', () => saveSecret('secret_access_key'));
$('clearSk').addEventListener('click', () => clearSecret('secret_access_key'));
$('sk').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveSecret('secret_access_key'); });
$('test').addEventListener('click', testConnection);

loadConfig();
loadSecretStates();
