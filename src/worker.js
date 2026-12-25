// 华为云 OBS 插件的本地工作进程：通过 JSON-RPC（stdin/stdout，一行一条）接收 main.js 的请求。
// AK/SK 由宿主在每次请求里临时注入（request.cindy.secrets），这里用完即丢，不缓存、不落盘、不写日志。
// stdout 只写协议消息；不输出任何日志。

'use strict';

const readline = require('node:readline');
const nodeCrypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');
const ObsClient = require('esdk-obs-nodejs');

const AK_SECRET = 'access_key_id';
const SK_SECRET = 'secret_access_key';
const REQUEST_TIMEOUT_SECONDS = 60; // 单个 HTTP 请求的超时
const MAX_REPLY_BYTES = 900 * 1024; // stdout 单行上限 1MB，留余量

const DEFAULT_LIST_KEYS = 200;
const MAX_LIST_KEYS = 1000;
const DEFAULT_LINK_MINUTES = 60;
const MAX_LINK_MINUTES = 7 * 24 * 60;

const DEFAULT_WAIT_SECONDS = 45;
const MAX_WAIT_SECONDS = 100;
const DEFAULT_TIMEOUT_MINUTES = 120;
const MAX_TIMEOUT_MINUTES = 240;
const MAX_RUNNING_JOBS = 4;
const JOB_TTL_MS = 2 * 60 * 60 * 1000;
const PROGRESS_EVERY_MS = 10000;
const PART_SIZE = 16 * 1024 * 1024; // 分段大小
const TASK_NUM = 4; // 同时传输的分段数
const SIMPLE_UPLOAD_MAX = 32 * 1024 * 1024; // 不超过这个大小直接一次上传
const DOWNLOAD_DIR = 'obs-downloads';
const TEMP_SUFFIX = '.obs-part';
const SDK_TEMP_SUFFIXES = ['.obsnodejssdk.tmp', '.obsnodejssdk.chkpt'];
const FORCE_STOP_MS = 15000; // 取消或超时后，传输最多再等这么久就强制结束
const VERIFY_TIMEOUT_MS = 20000; // 停止后核对 OBS 实际结果，最多等这么久

function reply(message) {
  let line = JSON.stringify(message);
  if (Buffer.byteLength(line) > MAX_REPLY_BYTES && message.id !== undefined) {
    line = JSON.stringify({
      jsonrpc: '2.0',
      id: message.id,
      result: { __error: { message: '结果太大，无法返回。请缩小前缀范围或减少 max_keys。', errorCode: 'RESULT_TOO_LARGE' } },
    });
  }
  process.stdout.write(line + '\n');
}

class UserError extends Error {
  constructor(message, code) {
    super(message);
    this.userCode = code || 'BAD_REQUEST';
  }
}

// ---------- 配置与凭证 ----------

function secretOf(request, key) {
  const secrets = request && request.cindy && request.cindy.secrets;
  const value = secrets && secrets[key];
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

// endpoint 可以填区域（cn-north-4）、域名（obs.cn-north-4.myhuaweicloud.com）或 https:// 开头的完整地址。
function resolveEndpoint(raw) {
  const text = String(raw || '').trim().replace(/\/+$/, '');
  if (!text) {
    throw new UserError('还没有填写 OBS 区域或访问域名：请在插件设置里填写，例如 cn-north-4。', 'NOT_CONFIGURED');
  }
  if (/^[a-z]{2}-[a-z]+-\d+$/i.test(text)) return `https://obs.${text.toLowerCase()}.myhuaweicloud.com`;
  if (/^http:\/\//i.test(text)) {
    throw new UserError('访问域名需要用 https://，不支持不加密的 http 地址。', 'NOT_CONFIGURED');
  }
  const url = /^https:\/\//i.test(text) ? text : `https://${text}`;
  let parsed;
  try { parsed = new URL(url); } catch { parsed = null; }
  if (!parsed || parsed.username || parsed.password || (parsed.pathname && parsed.pathname !== '/') || parsed.search) {
    throw new UserError('访问域名格式不对，只填域名，例如 obs.cn-north-4.myhuaweicloud.com。', 'NOT_CONFIGURED');
  }
  return `https://${parsed.host}`;
}

function readConfig(params) {
  const cfg = (params && params.config) || {};
  return {
    server: resolveEndpoint(cfg.endpoint),
    defaultBucket: typeof cfg.defaultBucket === 'string' ? cfg.defaultBucket.trim() : '',
  };
}

// ---------- 桶所在区域 ----------
// 华为云 OBS 只能从桶所在区域的地址访问它，从别的区域访问会报“桶不存在”。
// 设置里填的是标准区域地址时，自动查出每个桶的区域并换到对应地址；填的是自定义域名时不改动。

const BUCKET_REGION_TTL_MS = 30 * 60 * 1000;
// 键带上设置里的访问地址：改了区域或域名（.com / .eu）后不会沿用旧结果。只缓存确认过的区域。
const bucketServers = new Map(); // `${设置的地址}|${桶名}` -> { server, at }

function cacheKey(cfg, bucket) {
  return `${cfg.server}|${bucket}`;
}

function standardEndpoint(server) {
  const m = /^https:\/\/obs\.([a-z0-9-]+)\.(myhuaweicloud\.(?:com|eu))$/i.exec(server);
  return m ? { region: m[1].toLowerCase(), domain: m[2].toLowerCase() } : null;
}

function serverForRegion(base, region) {
  const r = String(region || '').trim().toLowerCase();
  if (!base || !/^[a-z]{2}-[a-z]+-\d+$/.test(r)) return null;
  return `https://obs.${r}.${base.domain}`;
}

// 返回 { server, sure }：sure 表示区域是 OBS 明确告诉的，可以缓存。
// agent：调用方的连接池，调用被取消时断开它，查询也随之中止（此时不关闭它，由调用方处理）。
async function lookupBucketServer(request, cfg, bucket, base, agent) {
  const probe = openClient(request, cfg, { bucket, agent });
  try {
    // 先在设置的区域上查桶信息：桶就在这个区域时一次请求就能确定。
    try {
      const r = await call(probe, cfg, 'getBucketMetadata', { Bucket: bucket }, `桶 ${bucket}`);
      const server = serverForRegion(base, r.Location || r.LocationObs || r.LocationV2);
      return { server: server || cfg.server, sure: true };
    } catch (err) {
      if (!(err instanceof UserError) || err.userCode === 'NETWORK' || err.userCode === 'TLS_FAILED' || err.userCode === 'AUTH_FAILED') throw err;
    }
    // 查不到（多半是桶在别的区域）：列出全部桶，按返回的区域找。没有列桶权限时就按设置的区域访问，但不缓存。
    try {
      const r = await call(probe, cfg, 'listBuckets', {}, '列出桶');
      const now = Date.now();
      let found = null;
      for (const b of r.Buckets || []) {
        const server = serverForRegion(base, b.Location);
        if (!server) continue;
        bucketServers.set(cacheKey(cfg, b.BucketName), { server, at: now });
        if (b.BucketName === bucket) found = server;
      }
      return found ? { server: found, sure: true } : { server: cfg.server, sure: false };
    } catch {
      return { server: cfg.server, sure: false };
    }
  } finally {
    if (!agent) closeClient(probe);
  }
}

// 返回一份访问地址换成桶所在区域的配置。
async function forBucket(request, cfg, bucket, agent) {
  const base = standardEndpoint(cfg.server);
  if (!bucket || !base) return cfg;
  const k = cacheKey(cfg, bucket);
  const hit = bucketServers.get(k);
  let server = hit && Date.now() - hit.at < BUCKET_REGION_TTL_MS ? hit.server : null;
  if (!server) {
    const r = await lookupBucketServer(request, cfg, bucket, base, agent);
    server = r.server;
    if (r.sure) bucketServers.set(k, { server, at: Date.now() });
  }
  return server === cfg.server ? cfg : { ...cfg, server };
}

// 正在准备（还没登记为任务）的传输涉及的文件，删除时一并避让。
const startingKeys = new Map(); // `${bucket}\n${key}` -> 计数
function markStarting(bucket, key) {
  const tag = `${bucket}\n${key}`;
  startingKeys.set(tag, (startingKeys.get(tag) || 0) + 1);
  let done = false;
  return () => {
    if (done) return;
    done = true;
    const n = (startingKeys.get(tag) || 1) - 1;
    if (n > 0) startingKeys.set(tag, n); else startingKeys.delete(tag);
  };
}

function pickBucket(params, cfg, required) {
  const raw = params && typeof params.bucket === 'string' ? params.bucket.trim() : '';
  const bucket = raw || cfg.defaultBucket;
  if (!bucket && required) {
    throw new UserError('没有指定桶：请传 bucket，或在插件设置里填写默认桶。', 'NO_BUCKET');
  }
  if (bucket && !/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(bucket)) {
    throw new UserError(`桶名「${bucket}」格式不对（3–63 位小写字母、数字、点或连字符）。`);
  }
  return bucket;
}

function readKey(params, field) {
  const key = params && typeof params[field] === 'string' ? params[field] : '';
  if (!key || key.length > 1024) throw new UserError('需要提供对象名（key），例如 exports/2026-12/data.csv。');
  if (key.startsWith('/')) throw new UserError('对象名不要以 / 开头。');
  return key;
}

// 每次请求用自己的连接池：取消传输时直接断开它，正在传的分段立刻停下。
function newAgent() {
  return new https.Agent({ keepAlive: true, maxSockets: TASK_NUM + 2 });
}

// bucket：桶名带点时改用路径方式访问，否则 bucket.name.obs... 这样的域名不在证书覆盖范围内。
function openClient(request, cfg, opts) {
  const bucket = (opts && opts.bucket) || '';
  const agent = opts && opts.agent;
  const ak = secretOf(request, AK_SECRET);
  const sk = secretOf(request, SK_SECRET);
  if (!ak || !sk) {
    throw new UserError('还没有保存 AK/SK：请在插件设置里填写（只存进 Cindy 加密保险库，不会出现在对话里）。', 'NOT_CONFIGURED');
  }
  return new ObsClient({
    access_key_id: ak,
    secret_access_key: sk,
    server: cfg.server,
    timeout: REQUEST_TIMEOUT_SECONDS,
    max_retry_count: 3,
    signature: 'obs',
    is_signature_negotiation: false, // 华为云 OBS 用 OBS 签名，省掉每次调用前的协商请求
    ssl_verify: true, // SDK 默认不校验证书，必须显式打开
    path_style: bucket.includes('.'),
    https_agent: agent || newAgent(),
  });
}

// 不调用 SDK 的 close()：它会删掉内部对象，之后还在收尾的分段请求一回调就会让进程崩溃。只断开连接池。
function closeClient(client) {
  try {
    const agent = client && client.util && client.util.httpsAgent;
    if (agent && agent.destroy) agent.destroy();
  } catch { /* ignore */ }
}

// ---------- OBS 调用与错误 ----------

function obsFailure(status, code, message, context) {
  const where = context ? `（${context}）` : '';
  const c = String(code || '');
  if (c === 'NoSuchKey') {
    return new UserError(`OBS 上没有这个文件${where}。可以先用 obs_list 看一下确切的对象名。`, 'NOT_FOUND');
  }
  if (c === 'NoSuchBucket') return new UserError(`桶不存在${where}，或不在当前填写的区域。请检查桶名和插件设置里的区域。`, 'NO_SUCH_BUCKET');
  if (c === 'InvalidAccessKeyId') return new UserError('AK 无效：请在插件设置里检查 Access Key ID。', 'AUTH_FAILED');
  if (c === 'SignatureDoesNotMatch') return new UserError('签名校验失败，通常是 SK 填错了：请在插件设置里重新保存 Secret Access Key。', 'AUTH_FAILED');
  if (c === 'AccessDenied' || status === 403) {
    return new UserError(`没有权限${where}：请在华为云 IAM 里给这个 AK 对应的用户授予该桶的相应权限（${c || '403'}）。`, 'ACCESS_DENIED');
  }
  if (c === 'PreconditionFailed' || status === 412) {
    return new UserError(`下载过程中 OBS 上的文件被改动了${where}，已停止，请重新下载。`, 'OBJECT_CHANGED');
  }
  if (c === 'PermanentRedirect' || c === 'AuthorizationHeaderMalformed' || status === 301) {
    return new UserError(`这个桶不在插件设置里填写的区域${where}，请把区域改成桶所在的区域。`, 'WRONG_REGION');
  }
  if (status === 404) return new UserError(`OBS 上没有这个文件或桶${where}。可以先用 obs_list 看一下确切的名称。`, 'NOT_FOUND');
  return new UserError(`OBS 返回错误${where}：${status || ''} ${c} ${message || ''}`.trim(), 'OBS_ERROR');
}

function networkFailure(err, server) {
  const code = err && err.code;
  const raw = String((err && err.message) || err || '未知错误');
  if (code === 'ENOTFOUND' || code === 'EAI_AGAIN') return new UserError(`找不到 OBS 访问域名 ${server}，请检查插件设置里的区域或访问域名。`, 'NETWORK');
  if (code === 'ECONNREFUSED') return new UserError(`连不上 ${server}（连接被拒绝）。`, 'NETWORK');
  if (/certificate|CERT_|self.signed|altnames/i.test(raw) || /CERT|SELF_SIGNED/.test(String(code || ''))) {
    return new UserError(`${server} 的 HTTPS 证书校验没有通过，为防止数据被截获已停止连接。请确认访问域名填写正确，并检查网络是否经过了会替换证书的代理。`, 'TLS_FAILED');
  }
  if (code === 'ETIMEDOUT' || /timeout/i.test(raw)) return new UserError(`连接 ${server} 超时，请检查网络。`, 'NETWORK');
  return new UserError(`访问 OBS 失败：${raw}`, 'NETWORK');
}

// SDK 的 Promise 接口：网络错误 reject；HTTP 错误在 CommonMsg 里。成功返回 InterfaceResult。
async function call(client, cfg, method, input, context) {
  let result;
  try {
    result = await client[method](input);
  } catch (err) {
    throw networkFailure(err, cfg.server);
  }
  const msg = (result && result.CommonMsg) || {};
  if (msg.Status >= 300) throw obsFailure(msg.Status, msg.Code, msg.Message, context);
  return result.InterfaceResult || {};
}

// downloadFile / uploadFile 的回调错误是字符串 "Code:Message"。
function callbackFailure(err, context) {
  const text = String(err || '').split('\n')[0]; // 只要第一行，不带 SDK 的调用栈
  if (/certificate|CERT_|self.signed|altnames/i.test(text)) {
    return new UserError('OBS 的 HTTPS 证书校验没有通过，为防止数据被截获已停止传输。', 'TLS_FAILED');
  }
  const i = text.indexOf(':');
  const code = i > 0 ? text.slice(0, i) : text;
  const message = i > 0 ? text.slice(i + 1) : '';
  if (/ECONN|ETIMEDOUT|ENOTFOUND|socket|timeout|aborted|DownloadFileFailed|UploadFileFailed/i.test(text)) return new UserError(`传输中断：${text.slice(0, 300)}`, 'NETWORK');
  return obsFailure(0, code, message.slice(0, 300), context);
}

function sizeText(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${Math.round(n)} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[i]}`;
}

function localTime(value) {
  const d = value ? new Date(value) : null;
  if (!d || Number.isNaN(d.getTime())) return value || undefined;
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

async function headObject(client, cfg, bucket, key) {
  const r = await call(client, cfg, 'getObjectMetadata', { Bucket: bucket, Key: key }, `${bucket}/${key}`);
  return {
    size: Number(r.ContentLength) || 0,
    lastModified: r.LastModified,
    contentType: r.ContentType,
    etag: r.ETag,
  };
}

// 对象是否存在：404 返回 null，其它错误照常抛出。
async function objectExists(client, cfg, bucket, key) {
  try {
    return await headObject(client, cfg, bucket, key);
  } catch (err) {
    if (err instanceof UserError && err.userCode === 'NOT_FOUND') return null;
    throw err;
  }
}

// ---------- 测试连接 ----------

async function ping(request) {
  const cfg = readConfig(request.params);
  const client = openClient(request, cfg, {});
  try {
    const out = { endpoint: cfg.server };
    if (cfg.defaultBucket) {
      const bcfg = await forBucket(request, cfg, cfg.defaultBucket);
      const bclient = openClient(request, bcfg, { bucket: cfg.defaultBucket });
      try {
        const r = await call(bclient, bcfg, 'listObjects', { Bucket: cfg.defaultBucket, MaxKeys: 5 }, `桶 ${cfg.defaultBucket}`);
        out.bucket = cfg.defaultBucket;
        if (bcfg.server !== cfg.server) out.bucketEndpoint = bcfg.server;
        out.sample = (r.Contents || []).map((x) => x.Key);
      } finally {
        closeClient(bclient);
      }
    }
    try {
      const r = await call(client, cfg, 'listBuckets', {}, '列出桶');
      out.buckets = (r.Buckets || []).map((b) => ({ name: b.BucketName, region: b.Location || undefined }));
    } catch (err) {
      if (!cfg.defaultBucket) throw err;
      out.bucketsNote = '这个 AK 没有列出全部桶的权限（只授权了单个桶时属于正常情况）。';
    }
    return out;
  } finally {
    closeClient(client);
  }
}

// ---------- 列出 ----------

async function list(request) {
  const p = request.params || {};
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, false);
  cfg = await forBucket(request, cfg, bucket);
  const client = openClient(request, cfg, { bucket });
  try {
    if (!bucket) {
      const r = await call(client, cfg, 'listBuckets', {}, '列出桶');
      return {
        kind: 'buckets',
        buckets: (r.Buckets || []).map((b) => ({ name: b.BucketName, region: b.Location || undefined, created: localTime(b.CreationDate) })),
        note: '没有指定桶，列出了这个 AK 能看到的全部桶。传 bucket 查看桶里的文件，或在插件设置里填默认桶。',
      };
    }
    const prefix = typeof p.prefix === 'string' ? p.prefix : '';
    const recursive = p.recursive === true;
    let maxKeys = Number(p.maxKeys);
    if (!Number.isFinite(maxKeys) || maxKeys < 1) maxKeys = DEFAULT_LIST_KEYS;
    maxKeys = Math.min(MAX_LIST_KEYS, Math.floor(maxKeys));
    const input = { Bucket: bucket, Prefix: prefix || undefined, MaxKeys: maxKeys };
    if (!recursive) input.Delimiter = '/';
    if (typeof p.marker === 'string' && p.marker) input.Marker = p.marker;
    const r = await call(client, cfg, 'listObjects', input, `桶 ${bucket}`);
    const objects = (r.Contents || [])
      .filter((x) => !(x.Key === prefix && x.Key.endsWith('/'))) // 文件夹占位对象
      .map((x) => ({
        key: x.Key,
        size: Number(x.Size) || 0,
        sizeText: sizeText(x.Size),
        lastModified: localTime(x.LastModified),
        storageClass: x.StorageClass || undefined,
      }));
    const folders = (r.CommonPrefixes || []).map((x) => x.Prefix);
    const truncated = String(r.IsTruncated) === 'true';
    const result = { kind: 'objects', bucket, prefix, folders, objects, truncated };
    if (truncated) {
      result.nextMarker = r.NextMarker || (objects.length ? objects[objects.length - 1].key : undefined);
      result.note = `结果没有列完，传 marker:"${result.nextMarker}" 继续列下一页，或用更具体的 prefix 缩小范围。`;
    }
    if (objects.some((x) => x.storageClass === 'COLD' || x.storageClass === 'DEEP_ARCHIVE')) {
      result.coldNote = '归档存储（COLD / DEEP_ARCHIVE）的文件要先在 OBS 控制台恢复后才能下载。';
    }
    return result;
  } finally {
    closeClient(client);
  }
}

// ---------- 限时下载链接 ----------

function readLinkMinutes(p) {
  let minutes = Number(p.expiresMinutes);
  if (p.expiresMinutes === undefined || p.expiresMinutes === null || p.expiresMinutes === '') minutes = DEFAULT_LINK_MINUTES;
  if (!Number.isFinite(minutes) || minutes < 1) throw new UserError(`expires_minutes 必须是 1–${MAX_LINK_MINUTES} 之间的分钟数。`);
  return Math.min(MAX_LINK_MINUTES, Math.floor(minutes));
}

async function presign(request) {
  const p = request.params || {};
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  const key = readKey(p, 'key');
  const minutes = readLinkMinutes(p);
  cfg = await forBucket(request, cfg, bucket);
  const client = openClient(request, cfg, { bucket });
  try {
    const meta = await headObject(client, cfg, bucket, key); // 先确认文件存在，避免生成打不开的链接
    const r = client.createSignedUrlSync({ Method: 'GET', Bucket: bucket, Key: key, Expires: minutes * 60 });
    const expiresAt = new Date(Date.now() + minutes * 60 * 1000);
    return {
      kind: 'link',
      url: r.SignedUrl,
      bucket,
      key,
      size: meta.size,
      sizeText: sizeText(meta.size),
      expiresMinutes: minutes,
      expiresAt: localTime(expiresAt),
      note: '拿到链接的人在有效期内都能下载这个文件，只发给需要的人。链接里带有 AK（访问密钥 ID，相当于账号名，单独拿到不能访问数据），不含 SK。',
    };
  } finally {
    closeClient(client);
  }
}

// ---------- 删除 ----------

function readDeleteKey(p) {
  const key = readKey(p, 'key');
  if (key.endsWith('/')) {
    throw new UserError('不能直接删除文件夹（以 / 结尾）。请指定具体的文件；要清空文件夹，先用 obs_list 列出，再逐个删除。');
  }
  if (key.split('/').some((seg) => seg === '.' || seg === '..')) {
    throw new UserError('对象名里不能有 . 或 .. 这样的路径段，请用 obs_list 列出的完整对象名。');
  }
  return key;
}

async function remove(request) {
  const p = request.params || {};
  const callId = typeof p.callId === 'string' ? p.callId : null;
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  const key = readDeleteKey(p);
  const busy = runningJobs().find((j) => j.bucket === bucket && j.key === key);
  if (busy || startingKeys.has(`${bucket}\n${key}`)) {
    throw new UserError(`这个文件正在${busy ? verb(busy) + `（任务 ${busy.id}）` : '准备上传或下载'}，请等它结束或取消后再删除。`, 'OBJECT_BUSY');
  }
  const agent = newAgent();
  let cancelled = false;
  if (callId) pendingStarts.set(callId, () => { cancelled = true; agent.destroy(); });
  try {
    cfg = await forBucket(request, cfg, bucket, agent);
    if (cancelled) throw cancelledError();
    const client = openClient(request, cfg, { bucket, agent });
    const meta = await headObject(client, cfg, bucket, key); // 先确认文件存在，删错名字时给出明确提示
    if (cancelled) throw cancelledError();
    await call(client, cfg, 'deleteObject', { Bucket: bucket, Key: key }, `${bucket}/${key}`);
    if (await objectExists(client, cfg, bucket, key)) {
      throw new UserError(`OBS 返回删除成功，但「${key}」仍然存在，请稍后用 obs_list 确认。`, 'DELETE_UNCONFIRMED');
    }
    return {
      kind: 'deleted',
      bucket,
      key,
      size: meta.size,
      sizeText: sizeText(meta.size),
      lastModified: localTime(meta.lastModified),
      note: '已删除。桶开启了多版本控制时，旧版本仍保留在 OBS 上，可在控制台恢复；没有开启时无法恢复。',
    };
  } finally {
    if (callId) pendingStarts.delete(callId);
    agent.destroy();
  }
}

// ---------- 后台传输任务（下载 / 上传） ----------

const jobs = new Map(); // jobId -> job
const callIdToJobId = new Map(); // 首次调用的 callId -> jobId
const pendingStarts = new Map(); // 首次调用还在准备阶段：callId -> abort()
const activeTempPaths = new Set();
let startingCount = 0; // 还在准备阶段（查元数据等）的传输，也占并发名额

function readWaitSeconds(params) {
  const raw = params && params.waitSeconds;
  if (raw === undefined || raw === null || raw === '') return DEFAULT_WAIT_SECONDS;
  const v = Number(raw);
  if (!Number.isFinite(v) || v < 0) throw new UserError(`wait_seconds 必须是 0–${MAX_WAIT_SECONDS} 之间的数字。`);
  return Math.min(MAX_WAIT_SECONDS, Math.floor(v));
}

function readTimeoutMinutes(params) {
  const raw = params && params.timeoutMinutes;
  if (raw === undefined || raw === null || raw === '') return DEFAULT_TIMEOUT_MINUTES;
  const v = Number(raw);
  if (!Number.isFinite(v) || v < 1) throw new UserError(`timeout_minutes 必须是 1–${MAX_TIMEOUT_MINUTES} 之间的整数。`);
  return Math.min(MAX_TIMEOUT_MINUTES, Math.floor(v));
}

function pruneJobs() {
  const now = Date.now();
  for (const [id, job] of jobs) {
    if (job.status !== 'running' && job.finishedAt && now - job.finishedAt > JOB_TTL_MS) {
      jobs.delete(id);
      if (job.callId && callIdToJobId.get(job.callId) === id) callIdToJobId.delete(job.callId);
    }
  }
}

function runningJobs() {
  return Array.from(jobs.values()).filter((j) => j.status === 'running');
}

// 占一个并发名额；返回的函数可以重复调用，只释放一次。
function reserveSlot() {
  if (runningJobs().length + startingCount >= MAX_RUNNING_JOBS) {
    throw new UserError(`已有 ${MAX_RUNNING_JOBS} 个传输任务在进行，请先用 obs_job_status 等待完成或取消。`, 'TOO_MANY_JOBS');
  }
  startingCount++;
  let released = false;
  return () => {
    if (!released) { released = true; startingCount--; }
  };
}

function wakeWaiters(job) {
  const list = Array.from(job.waiters);
  job.waiters.clear();
  for (const fn of list) { try { fn(); } catch { /* ignore */ } }
}

function waitJob(job, waitMs, callId) {
  if (job.status !== 'running' || waitMs <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      job.waiters.delete(finish);
      if (callId) job.progressCallIds.delete(callId);
      resolve();
    };
    const timer = setTimeout(finish, waitMs);
    job.waiters.add(finish);
    if (callId) job.progressCallIds.add(callId);
  });
}

function sendProgress(callId, job) {
  reply({
    jsonrpc: '2.0',
    method: 'job/progress',
    params: { callId, kind: job.kind, done: job.doneBytes, total: job.totalBytes },
  });
}

function progressFields(job) {
  const endAt = job.finishedAt || Date.now();
  const elapsedSeconds = Math.max(0, Math.round((endAt - job.startedAt) / 1000));
  const percent = job.totalBytes > 0 ? Math.min(100, Math.floor((job.doneBytes / job.totalBytes) * 100)) : undefined;
  const speed = elapsedSeconds > 0 ? job.doneBytes / elapsedSeconds : 0;
  return {
    transferred: sizeText(job.doneBytes),
    total: sizeText(job.totalBytes),
    percent,
    speed: speed ? `${sizeText(speed)}/s` : undefined,
    elapsedSeconds,
  };
}

function verb(job) {
  return job.kind === 'download' ? '下载' : '上传';
}

function runningPayload(job) {
  return {
    kind: `${job.kind}_running`,
    job_id: job.id,
    status: 'running',
    bucket: job.bucket,
    key: job.key,
    ...progressFields(job),
    note: `${verb(job)}仍在后台进行，不会因工具超时中断。请调用 obs_job_status(job_id="${job.id}") 继续等待结果或查看进度，传 action:"cancel" 可取消。`,
  };
}

function cancellingPayload(job) {
  return {
    kind: `${job.kind}_cancelling`,
    job_id: job.id,
    status: 'cancelling',
    bucket: job.bucket,
    key: job.key,
    ...progressFields(job),
    note: `已发出取消，${verb(job)}正在停止，还没有确认最终结果。请稍后调用 obs_job_status(job_id="${job.id}") 查看是否已取消。`,
  };
}

function cancelledPayload(job) {
  return {
    kind: `${job.kind}_cancelled`,
    job_id: job.id,
    status: 'cancelled',
    bucket: job.bucket,
    key: job.key,
    ...progressFields(job),
    note: job.kind === 'download'
      ? '下载已取消，没有留下文件。'
      : job.verifyFailed
        ? '上传已取消，但没能连上 OBS 核对最终结果，请稍后用 obs_list 确认 OBS 上这个文件的状态。'
        : '上传已取消，已核对 OBS：这次上传没有生效' + (job.hadExisting ? '，原来的同名文件保持不变。' : '，OBS 上没有这个文件。'),
  };
}

function jobSummary(job) {
  return {
    job_id: job.id,
    kind: job.kind,
    status: job.status === 'running' && job.stopReason ? 'cancelling' : job.status,
    bucket: job.bucket,
    key: job.key,
    ...progressFields(job),
    file: job.result ? job.result.file : undefined,
    error: job.error ? job.error.message : undefined,
  };
}

// 请求停止（取消或超时）。传输自己停下后结束任务；超过 FORCE_STOP_MS 还没停下就强制结束，避免任务永远卡在运行中。
function stopJob(job, reason) {
  if (job.status !== 'running' || job.stopReason) return;
  job.stopReason = reason;
  try { if (job.abort) job.abort(); } catch { /* ignore */ }
  job.forceTimer = setTimeout(() => job.forceStop(), FORCE_STOP_MS);
}

function finishedResult(job) {
  job.delivered = true;
  return job.result;
}

// 建一个任务，run(job) 负责实际传输并返回结果；首次调用最多等 waitSeconds，没完成就转入后台。
// 调用前必须已经校验好参数、占好并发名额（这里同步登记任务，名额随即由运行中的任务计数接管）。
async function startJob(kind, info, opts, run) {
  const job = {
    id: `${kind === 'download' ? 'dl' : 'up'}_${nodeCrypto.randomBytes(6).toString('hex')}`,
    kind,
    callId: opts.callId,
    bucket: info.bucket,
    key: info.key,
    hadExisting: Boolean(info.hadExisting),
    status: 'running',
    startedAt: Date.now(),
    finishedAt: null,
    doneBytes: 0,
    totalBytes: info.size || 0,
    waiters: new Set(),
    progressCallIds: new Set(),
    abort: null, // 停止传输（由 run 设置）
    afterStop: null, // 停止后核对实际结果，传输其实已完成时返回结果（由 run 设置）
    cleanup: null, // 任务结束时的清理（由 run 设置）
    stopReason: null,
    forceStop: null,
    forceTimer: null,
    result: null,
    error: null,
    delivered: false,
  };
  jobs.set(job.id, job);
  if (opts.callId) callIdToJobId.set(opts.callId, job.id);

  const forced = new Promise((_, reject) => {
    job.forceStop = () => reject(new UserError('传输没有及时停下，已强制结束。', 'STOPPED'));
  });
  forced.catch(() => {});
  const ticker = setInterval(() => {
    for (const cid of job.progressCallIds) sendProgress(cid, job);
  }, PROGRESS_EVERY_MS);
  const hardTimer = setTimeout(() => stopJob(job, 'timeout'), opts.timeoutMinutes * 60 * 1000);

  (async () => {
    try {
      const runP = Promise.resolve().then(() => run(job));
      runP.catch(() => {});
      const result = await Promise.race([runP, forced]);
      // 传输自己正常完成，即使期间收到过取消，也以实际结果为准。
      if (job.stopReason) result.note = `取消请求到达时已经完成。${result.note || ''}`;
      job.result = result;
      job.status = 'completed';
    } catch (err) {
      let rescued = null;
      if (job.stopReason && job.afterStop) {
        try {
          rescued = await Promise.race([
            job.afterStop(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('verify timeout')), VERIFY_TIMEOUT_MS)),
          ]);
        } catch { rescued = null; job.verifyFailed = true; }
      }
      if (rescued) {
        job.result = rescued;
        job.status = 'completed';
      } else if (job.stopReason === 'timeout') {
        job.status = 'failed';
        job.error = new UserError(`传输超过 ${opts.timeoutMinutes} 分钟上限，已停止。可以调大 timeout_minutes（最高 ${MAX_TIMEOUT_MINUTES} 分钟）后重试。`, 'TIMEOUT');
      } else if (job.stopReason === 'cancel') {
        job.status = 'cancelled';
      } else {
        job.status = 'failed';
        job.error = err instanceof UserError ? err : new UserError('传输失败：' + String((err && err.message) || err).split('\n')[0], 'TRANSFER_FAILED');
      }
    } finally {
      clearInterval(ticker);
      clearTimeout(hardTimer);
      clearTimeout(job.forceTimer);
      if (job.cleanup) { try { job.cleanup(); } catch { /* ignore */ } }
      job.finishedAt = Date.now();
      wakeWaiters(job);
    }
  })();

  await waitJob(job, opts.waitSeconds * 1000, opts.callId);
  if (job.status === 'completed') return finishedResult(job);
  if (job.status === 'failed') throw job.error;
  if (job.status === 'cancelled') return cancelledPayload(job);
  return job.stopReason ? cancellingPayload(job) : runningPayload(job);
}

async function jobStatus(request) {
  pruneJobs();
  const p = request.params || {};
  const action = !p.action ? 'status' : String(p.action);
  if (action !== 'status' && action !== 'cancel') throw new UserError('action 只能是 status 或 cancel。');
  const waitSeconds = readWaitSeconds(p);
  const jobId = typeof p.jobId === 'string' ? p.jobId.trim() : '';
  if (!jobId) {
    if (action === 'cancel') throw new UserError('取消需要提供 job_id。');
    const list = Array.from(jobs.values()).sort((a, b) => b.startedAt - a.startedAt).map(jobSummary);
    return { kind: 'jobs', runningCount: list.filter((j) => j.status === 'running' || j.status === 'cancelling').length, jobs: list };
  }
  const job = jobs.get(jobId);
  if (!job) throw new UserError(`没有找到编号为 ${jobId} 的任务（可能已超过保留时间，或插件进程已重启）。`, 'JOB_NOT_FOUND');
  const callId = typeof p.callId === 'string' ? p.callId : null;
  if (action === 'cancel') {
    stopJob(job, 'cancel');
    await waitJob(job, FORCE_STOP_MS + 10000, callId);
  } else if (job.status === 'running') {
    await waitJob(job, waitSeconds * 1000, callId);
  }
  if (job.status === 'completed') return finishedResult(job);
  if (job.status === 'failed') throw job.error;
  if (job.status === 'cancelled') return cancelledPayload(job);
  return job.stopReason ? cancellingPayload(job) : runningPayload(job);
}

// main.js 在首次下载/上传调用被取消或超时（没拿到结果）时调用：停止任务，删除没人知道的下载文件。
async function jobCancel(request) {
  const id = request.params && request.params.callId;
  const pending = id ? pendingStarts.get(id) : null;
  if (pending) { pending(); return { cancelled: true }; }
  const jobId = id ? callIdToJobId.get(id) : null;
  const job = jobId ? jobs.get(jobId) : null;
  if (!job) return { cancelled: false };
  if (job.status === 'running') {
    stopJob(job, 'cancel');
    return { cancelled: true };
  }
  if (job.status === 'completed' && !job.delivered && job.kind === 'download' && job.result && job.result.absolutePath) {
    try { fs.unlinkSync(job.result.absolutePath); } catch { /* ignore */ }
    job.status = 'cancelled';
    job.result = null;
    return { cancelled: true, removed: true };
  }
  return { cancelled: false };
}

// ---------- 下载 ----------

// 文件名按 UTF-8 字节截断，避免中文长名在 Linux/Windows 上超过 255 字节。
function truncateBytes(text, maxBytes) {
  let out = '';
  let bytes = 0;
  for (const ch of text) {
    const n = Buffer.byteLength(ch);
    if (bytes + n > maxBytes) break;
    out += ch;
    bytes += n;
  }
  return out;
}

function safeFileName(name) {
  const raw = String(name || '').trim();
  const ext = path.extname(raw).slice(0, 16);
  let base = (ext ? raw.slice(0, -ext.length) : raw).replace(/[^\p{L}\p{N}_.-]+/gu, '_').replace(/^[._-]+/, '');
  base = truncateBytes(base, 120);
  const cleanExt = ext.replace(/[^A-Za-z0-9.]/g, '');
  if (!base) base = 'obs-file';
  return { base, ext: cleanExt };
}

function checkWorkdir(workdir, action) {
  if (typeof workdir !== 'string' || !path.isAbsolute(workdir)) {
    throw new UserError(`拿不到当前任务的工作目录，无法${action}。`, 'NO_WORKDIR');
  }
}

function ensureDownloadDir(workdir) {
  const dir = path.join(workdir, DOWNLOAD_DIR);
  try { fs.mkdirSync(dir, { mode: 0o700 }); } catch (err) { if (err.code !== 'EEXIST') throw err; }
  const st = fs.lstatSync(dir);
  if (st.isSymbolicLink() || !st.isDirectory()) {
    throw new UserError(`工作目录里的 ${DOWNLOAD_DIR} 不是普通文件夹（可能是指向别处的链接），为避免把文件写到别的位置，已停止下载。`, 'DOWNLOAD_DIR_INVALID');
  }
  try {
    fs.writeFileSync(path.join(dir, '.gitignore'), '# 从 OBS 下载的文件可能含敏感数据，不要提交到代码仓库\n*\n', { flag: 'wx' });
  } catch { /* 已存在 */ }
  cleanStaleTemps(dir);
  return dir;
}

// 清理一小时前遗留的临时文件（进程被强制结束时可能留下），跳过正在写入的。
function cleanStaleTemps(dir) {
  try {
    const cutoff = Date.now() - 60 * 60 * 1000;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(TEMP_SUFFIX) && !SDK_TEMP_SUFFIXES.some((s) => f.endsWith(TEMP_SUFFIX + s))) continue;
      const full = path.join(dir, f);
      if (activeTempPaths.has(full)) continue;
      const st = fs.lstatSync(full);
      if (st.isFile() && st.mtimeMs < cutoff) fs.unlinkSync(full);
    }
  } catch { /* ignore */ }
}

// 占一个临时文件名（O_EXCL，不跟随符号链接），下载完成后不覆盖地改成正式文件名。
function claimTemp(dir, name) {
  for (let i = 0; i < 1000; i++) {
    const tmp = path.join(dir, `.${name}.${nodeCrypto.randomBytes(4).toString('hex')}${TEMP_SUFFIX}`);
    try {
      fs.closeSync(fs.openSync(tmp, 'wx', 0o600));
      activeTempPaths.add(tmp);
      return tmp;
    } catch (err) {
      if (err.code !== 'EEXIST') throw err;
    }
  }
  throw new UserError('无法创建临时文件。');
}

function removeTemp(tmp) {
  for (const f of [tmp, ...SDK_TEMP_SUFFIXES.map((s) => tmp + s)]) {
    try { fs.unlinkSync(f); } catch { /* ignore */ }
    activeTempPaths.delete(f);
  }
}

// 把临时文件落成正式文件：同名已存在就加序号，不覆盖。优先硬链接，不支持时复制。
function finalizeDownload(dir, base, ext, tmp) {
  try {
    for (let i = 0; i < 1000; i++) {
      const name = i === 0 ? `${base}${ext}` : `${base}-${i}${ext}`;
      const full = path.join(dir, name);
      try {
        try {
          fs.linkSync(tmp, full);
        } catch (err) {
          if (err.code === 'EEXIST') throw err;
          fs.copyFileSync(tmp, full, fs.constants.COPYFILE_EXCL);
        }
        fs.chmodSync(full, 0o600);
        return { name, full };
      } catch (err) {
        if (err.code !== 'EEXIST') throw err;
      }
    }
    throw new UserError('下载目录里同名文件太多，请换一个文件名。');
  } finally {
    removeTemp(tmp);
  }
}

function cancelledError() {
  return new UserError('已取消', 'CANCELLED');
}

async function download(request) {
  const p = request.params || {};
  const callId = typeof p.callId === 'string' ? p.callId : null;
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  const key = readKey(p, 'key');
  if (key.endsWith('/')) throw new UserError('这是一个文件夹（以 / 结尾），请指定具体的文件；可以先用 obs_list 列出里面的文件。');
  const opts = { waitSeconds: readWaitSeconds(p), timeoutMinutes: readTimeoutMinutes(p), callId };
  checkWorkdir(p.workdir, '保存下载文件');
  const release = reserveSlot();
  const agent = newAgent();
  let handedOff = false;
  let cancelled = false;
  const unmark = markStarting(bucket, key);
  if (callId) pendingStarts.set(callId, () => { cancelled = true; agent.destroy(); });
  try {
    cfg = await forBucket(request, cfg, bucket, agent);
    if (cancelled) throw cancelledError();
    const client = openClient(request, cfg, { bucket, agent });
    const meta = await headObject(client, cfg, bucket, key);
    if (cancelled) throw cancelledError();
    const dir = ensureDownloadDir(p.workdir);
    const { base, ext } = safeFileName(p.fileName || path.posix.basename(key));
    const tmp = claimTemp(dir, base + ext);
    for (const s of SDK_TEMP_SUFFIXES) activeTempPaths.add(tmp + s);
    handedOff = true;
    if (callId) pendingStarts.delete(callId);
    release();
    unmark();
    return await startJob('download', { bucket, key, size: meta.size }, opts, async (job) => {
      job.cleanup = () => { removeTemp(tmp); agent.destroy(); };
      if (meta.size > 0) {
        await new Promise((resolve, reject) => {
          // SDK 开始传分段时才交出取消钩子；在那之前收到的停止请求由 ResumeCallback 补上。
          // 注意：hook.cancel() 会同步触发下面的完成回调，回调里又会 halt()，必须用标记防止来回递归。
          let hook = null;
          let halted = false;
          let settled = false;
          const halt = () => {
            if (halted) return;
            halted = true;
            agent.destroy(); // 断开正在传的分段
            if (hook) hook.cancel(); // 不再安排新的分段
          };
          job.abort = halt;
          client.downloadFile({
            Bucket: bucket,
            Key: key,
            DownloadFile: tmp,
            PartSize: PART_SIZE,
            TaskNum: TASK_NUM,
            EnableCheckpoint: false,
            // SDK 会把请求头里的引号转成 %22，带引号的 ETag 永远匹配不上，所以去掉引号再传。
            IfMatch: String(meta.etag || '').replace(/"/g, '') || undefined,
            ProgressCallback: (done, total) => { job.doneBytes = done; if (total) job.totalBytes = total; },
            ResumeCallback: (h) => {
              hook = h;
              if (halted || job.stopReason) { halted = true; agent.destroy(); h.cancel(); }
            },
          }, (err) => {
            if (settled) return;
            settled = true;
            if (!err) { resolve(); return; }
            halt(); // 某个分段失败后 SDK 仍会继续发剩下的分段，这里一并停掉
            reject(job.stopReason ? cancelledError() : callbackFailure(err, `${bucket}/${key}`));
          });
        });
      }
      if (job.stopReason) throw cancelledError();
      // 下载完再核对一次：途中 OBS 上的文件被改动过，就可能拼出新旧混合的内容，直接丢弃。
      // （If-Match 只保证每一段来自同一版本，这里再确认整体没变。）
      if (meta.size > 0) {
        const after = await headObject(client, cfg, bucket, key);
        if (!sameObject(after, meta)) {
          throw new UserError(`下载过程中 OBS 上的文件被改动了（${bucket}/${key}），已丢弃这次下载，请重新下载。`, 'OBJECT_CHANGED');
        }
        if (job.stopReason) throw cancelledError();
      }
      const st = fs.statSync(tmp);
      job.doneBytes = st.size;
      const saved = finalizeDownload(dir, base, ext, tmp);
      const rel = path.relative(p.workdir, saved.full).split(path.sep).join('/');
      return {
        kind: 'download',
        job_id: job.id,
        bucket,
        key,
        file: rel,
        absolutePath: saved.full,
        size: st.size,
        sizeText: sizeText(st.size),
        lastModified: localTime(meta.lastModified),
        elapsedSeconds: Math.max(0, Math.round((Date.now() - job.startedAt) / 1000)),
        note: `已保存到工作目录的 ${DOWNLOAD_DIR}/（这个文件夹不会被提交到 git）。文件可能含敏感数据，用完提醒用户删除。`,
      };
    });
  } finally {
    if (callId) pendingStarts.delete(callId);
    release();
    unmark();
    if (!handedOff) agent.destroy();
  }
}

// ---------- 上传 ----------

function resolveLocalFile(workdir, raw) {
  checkWorkdir(workdir, '读取要上传的文件');
  const input = typeof raw === 'string' ? raw.trim() : '';
  if (!input) throw new UserError('需要提供要上传的本地文件路径（path），相对当前任务的工作目录。');
  const root = fs.realpathSync(workdir);
  let full;
  try {
    full = fs.realpathSync(path.isAbsolute(input) ? input : path.join(root, input));
  } catch {
    throw new UserError(`找不到文件「${input}」。路径相对当前任务的工作目录。`, 'LOCAL_NOT_FOUND');
  }
  const rel = path.relative(root, full);
  if (!rel || rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel)) {
    throw new UserError('只能上传当前任务工作目录里的文件。其它位置的文件请先复制到工作目录。', 'OUTSIDE_WORKDIR');
  }
  const st = fs.statSync(full);
  if (!st.isFile()) throw new UserError(`「${input}」不是文件（不能直接上传文件夹，请逐个上传或先打包）。`);
  return { full, rel: rel.split(path.sep).join('/'), name: path.basename(input), size: st.size, mtimeMs: st.mtimeMs, ctimeMs: st.ctimeMs, ino: st.ino, dev: st.dev };
}

function uploadKey(local, raw) {
  let key = typeof raw === 'string' ? raw.trim() : '';
  if (!key) key = local.name;
  else if (key.endsWith('/')) key += local.name;
  readKey({ key }, 'key');
  return key;
}

// 用户确认的是“这一个文件的这一版内容”：确认后执行前再核对一次，变了就不传。
// ctime（状态改变时间）在用户态改不回去，改内容后再把修改时间调回原样也能被发现。
function fileIdentity(local) {
  return { rel: local.rel, size: local.size, mtimeMs: local.mtimeMs, ctimeMs: local.ctimeMs, ino: local.ino, dev: local.dev };
}

function sameIdentity(a, b) {
  return ['rel', 'size', 'mtimeMs', 'ctimeMs', 'ino', 'dev'].every((k) => a[k] === b[k]);
}

function checkExpected(local, key, expect) {
  if (!expect) return;
  const same = sameIdentity(fileIdentity(local), expect) && expect.key === key;
  if (!same) {
    throw new UserError('要上传的文件在你确认之后被改动、替换或改名了，为安全起见没有上传。请重新发起上传，并在新的确认卡上核对。', 'FILE_CHANGED');
  }
}

// 停止后核对 OBS 上的实际结果：对象变成了这次上传的内容，说明取消到达时上传已经完成。
function sameObject(a, b) {
  return a && b && a.etag === b.etag && String(a.lastModified) === String(b.lastModified) && a.size === b.size;
}

async function upload(request) {
  const p = request.params || {};
  const callId = typeof p.callId === 'string' ? p.callId : null;
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  const opts = { waitSeconds: readWaitSeconds(p), timeoutMinutes: readTimeoutMinutes(p), callId };
  const local = resolveLocalFile(p.workdir, p.path);
  const key = uploadKey(local, p.key);
  checkExpected(local, key, p.expect);
  const ctx = `${bucket}/${key}`;
  const release = reserveSlot();
  const agent = newAgent();
  let handedOff = false;
  let cancelled = false;
  const unmark = markStarting(bucket, key);
  if (callId) pendingStarts.set(callId, () => { cancelled = true; agent.destroy(); });
  try {
    cfg = await forBucket(request, cfg, bucket, agent);
    if (cancelled) throw cancelledError();
    const client = openClient(request, cfg, { bucket, agent });
    const existing = await objectExists(client, cfg, bucket, key);
    if (existing && p.overwrite !== true) {
      throw new UserError(`OBS 上已经有「${key}」（${sizeText(existing.size)}，${localTime(existing.lastModified)}）。确认要覆盖时传 overwrite:true，或换一个对象名。`, 'OBJECT_EXISTS');
    }
    if (cancelled) throw cancelledError();
    handedOff = true;
    if (callId) pendingStarts.delete(callId);
    release();
    unmark();
    // 经过确认的上传：传完再看一眼本地文件，上传过程中被改动过就在结果里提醒。
    const changedDuring = () => {
      if (!p.expect) return false;
      try {
        const st = fs.statSync(local.full);
        return !sameIdentity(fileIdentity({ ...local, size: st.size, mtimeMs: st.mtimeMs, ctimeMs: st.ctimeMs, ino: st.ino, dev: st.dev }), p.expect);
      } catch {
        return true;
      }
    };
    const doneResult = (job, extraNote) => {
      const changed = changedDuring();
      return {
      kind: 'upload',
      ...(changed ? { fileChangedDuringUpload: true } : {}),
      job_id: job.id,
      bucket,
      key,
      localFile: local.rel,
      size: local.size,
      sizeText: sizeText(local.size),
      overwritten: existing ? true : undefined,
      elapsedSeconds: Math.max(0, Math.round((Date.now() - job.startedAt) / 1000)),
      note: (changed ? '注意：本地文件在上传过程中被改动过，OBS 上的内容可能和用户确认时的版本不一致，请告诉用户。' : '')
        + (extraNote || '') + '已上传。需要分享给别人时可以用 obs_link 生成限时下载链接。',
      };
    };
    return await startJob('upload', { bucket, key, size: local.size, hadExisting: Boolean(existing) }, opts, async (job) => {
      job.cleanup = () => agent.destroy();
      job.afterStop = async () => {
        const vAgent = newAgent();
        try {
          const vClient = openClient(request, cfg, { bucket, agent: vAgent });
          const now = await objectExists(vClient, cfg, bucket, key);
          if (now && now.size === local.size && !sameObject(now, existing)) {
            job.doneBytes = local.size;
            return doneResult(job, '取消请求到达时上传已经完成，文件已在 OBS 上。');
          }
          if (job.abortUncertain) throw new Error('abort unconfirmed');
          return null;
        } finally {
          vAgent.destroy();
        }
      };
      if (local.size <= SIMPLE_UPLOAD_MAX) {
        // 一次上传：取消时直接断开连接，没传完的请求 OBS 不会保存。
        job.abort = () => agent.destroy();
        try {
          await call(client, cfg, 'putObject', {
            Bucket: bucket,
            Key: key,
            SourceFile: local.full,
            ProgressCallback: (done) => { job.doneBytes = done; },
          }, ctx);
        } catch (err) {
          throw job.stopReason ? cancelledError() : err;
        }
      } else {
        await new Promise((resolve, reject) => {
          let hook = null;
          let aborting = null;
          let onAbortDone = null;
          let settled = false;
          // 撤销分段上传：OBS 丢弃已传的分段，不留碎片，也不影响原来的同名文件。
          const abortUpload = () => {
            if (aborting) return aborting;
            if (!hook) return Promise.resolve();
            aborting = new Promise((done) => {
              let finished = false;
              const finish = (timedOut) => {
                if (finished) return;
                finished = true;
                clearTimeout(timer);
                // 撤销请求迟迟没有回音：服务端可能仍在完成这次上传，事后核对的结果不能算确定。
                if (timedOut) job.abortUncertain = true;
                agent.destroy();
                done();
              };
              const timer = setTimeout(() => finish(true), FORCE_STOP_MS - 2000);
              onAbortDone = () => finish(false);
            });
            hook.abort();
            return aborting;
          };
          job.abort = () => { abortUpload(); };
          client.uploadFile({
            Bucket: bucket,
            Key: key,
            UploadFile: local.full,
            PartSize: PART_SIZE,
            TaskNum: TASK_NUM,
            EnableCheckpoint: false,
            ProgressCallback: (done) => { job.doneBytes = done; },
            ResumeCallback: (h) => { hook = h; if (job.stopReason) abortUpload(); },
          }, (err) => {
            if (onAbortDone) onAbortDone();
            if (settled) return;
            settled = true;
            if (!err) { resolve(); return; }
            if (job.stopReason) { reject(cancelledError()); return; }
            const failure = callbackFailure(err, ctx);
            // 失败时也撤销分段上传，避免已传的分段一直留在 OBS 上计费。
            abortUpload().then(() => reject(failure), () => reject(failure));
          });
        });
      }
      job.doneBytes = local.size;
      return doneResult(job, '');
    });
  } finally {
    if (callId) pendingStarts.delete(callId);
    release();
    unmark();
    if (!handedOff) agent.destroy();
  }
}

// ---------- 退出清理 ----------

let shuttingDown = false;
async function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  const running = runningJobs();
  for (const job of running) stopJob(job, 'cancel');
  // 最多等 3 秒：让分段上传的撤销请求发出去、不在 OBS 上留碎片，也让正在处理的请求把结果写回去。
  await Promise.race([
    Promise.all([...running.map((job) => waitJob(job, 3000, null)), ...Array.from(inflight)]),
    new Promise((resolve) => setTimeout(resolve, 3000)),
  ]);
  for (const tmp of activeTempPaths) {
    try { fs.unlinkSync(tmp); } catch { /* ignore */ }
  }
  process.exit(0);
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
// 最后一道保险：SDK 内部回调里的异常不应让整个进程（连同其它传输）退出。只写 stderr。
process.on('uncaughtException', (err) => {
  try { process.stderr.write('[huawei-obs] uncaught: ' + String((err && err.stack) || err).split('\n').slice(0, 3).join(' | ') + '\n'); } catch { /* ignore */ }
});

// ---------- 分发 ----------

// ---------- 确认卡预检 ----------
// 非默认桶的操作在弹确认卡前先走一遍和真正执行时相同的参数解析，卡片上显示的就是实际会做的事。
// 不联网、不用密钥。
async function prepare(request) {
  const p = request.params || {};
  const cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  if (p.action === 'link') return { bucket, key: readKey(p, 'key'), minutes: readLinkMinutes(p) };
  if (p.action === 'delete') return { bucket, key: readDeleteKey(p) };
  if (p.action === 'upload') {
    readWaitSeconds(p);
    readTimeoutMinutes(p);
    const local = resolveLocalFile(p.workdir, p.path);
    const key = uploadKey(local, p.key);
    return {
      bucket, key, rel: local.rel, sizeText: sizeText(local.size), modified: localTime(new Date(local.mtimeMs)),
      expect: { ...fileIdentity(local), key },
    };
  }
  throw new UserError('未知的预检类型。');
}

const METHODS = {
  'obs/prepare': prepare,
  'obs/ping': ping,
  'obs/list': list,
  'obs/link': presign,
  'obs/download': download,
  'obs/upload': upload,
  'obs/delete': remove,
  'job/status': jobStatus,
  'job/cancel': jobCancel,
};

const inflight = new Set();

async function handle(request) {
  const fn = METHODS[request.method];
  if (!fn) {
    reply({ jsonrpc: '2.0', id: request.id, error: { code: -32601, message: 'Method not found' } });
    return;
  }
  try {
    const result = await fn(request);
    reply({ jsonrpc: '2.0', id: request.id, result });
  } catch (err) {
    // 业务错误作为正常结果返回（带 __error），让 main.js 区分“插件明确报错”和“宿主超时/取消”。
    // 桶不存在 / 区域不对：可能是缓存的区域过时了，清掉，下次重新查。
    if (err instanceof UserError && (err.userCode === 'NO_SUCH_BUCKET' || err.userCode === 'WRONG_REGION')) bucketServers.clear();
    const userErr = err instanceof UserError ? err : new UserError('插件内部错误：' + String((err && err.message) || err).split('\n')[0], 'PLUGIN_INTERNAL');
    reply({ jsonrpc: '2.0', id: request.id, result: { __error: { message: userErr.message, errorCode: userErr.userCode } } });
  }
}

const rl = readline.createInterface({ input: process.stdin });
rl.on('line', (line) => {
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    reply({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    return;
  }
  if (!request || request.id === undefined) return; // 忽略通知
  const done = handle(request);
  inflight.add(done);
  done.finally(() => inflight.delete(done));
});
// 宿主关掉管道而没有发信号时，同样停止传输、清理临时文件后退出。
rl.on('close', shutdown);
