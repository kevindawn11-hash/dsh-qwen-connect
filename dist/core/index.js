// src/shared/sites.ts
var SITE_CN = "cn";
var SITE_INTL = "intl";
var SITE_IDS = [SITE_CN, SITE_INTL];
var MAX_INPUT_TOKENS = 1e6;
var DEFAULT_MAX_OUTPUT_TOKENS = 131072;
var MAX_OUTPUT_TOKENS = DEFAULT_MAX_OUTPUT_TOKENS;
var HARD_MAX_OUTPUT_TOKENS = 393216;
var CN_FALLBACK_MODELS = Object.freeze([
  Object.freeze({
    id: "flash",
    shortName: "\u6807\u51C6",
    billingRate: 0.1,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS,
    isDefault: true,
    isRecommended: true
  }),
  Object.freeze({
    id: "pro",
    shortName: "\u9AD8\u7EA7",
    billingRate: 1,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS
  }),
  Object.freeze({
    id: "deepseek-flash",
    shortName: "DeepSeek-Flash",
    billingRate: 0.1,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS,
    isNew: true
  }),
  Object.freeze({
    id: "deepseek-v4-pro",
    shortName: "Deepseek-V4-Pro",
    billingRate: 0.2,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS,
    isNew: true
  }),
  Object.freeze({
    id: "qwen4-max",
    shortName: "Qwen4-Max",
    billingRate: 1.6,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS
  }),
  Object.freeze({
    id: "qwen3.8-max-preview",
    shortName: "Qwen3.8-Max",
    billingRate: 1.8,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS,
    isNew: true
  })
]);
var INTL_FALLBACK_MODELS = Object.freeze([
  Object.freeze({
    id: "qwork-advanced",
    shortName: "Pro",
    billingRate: null,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS,
    isDefault: true
  }),
  Object.freeze({
    id: "qwork-auto",
    shortName: "Standard\uFF5CQwen3.8-Flash",
    billingRate: null,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS,
    isRecommended: true
  }),
  Object.freeze({
    id: "qwork-ultimate",
    shortName: "Flagship",
    billingRate: null,
    supportsImages: true,
    isReasoning: true,
    contextWindow: MAX_INPUT_TOKENS,
    maxTokens: DEFAULT_MAX_OUTPUT_TOKENS
  })
]);
var SITES = Object.freeze({
  [SITE_CN]: Object.freeze({
    id: SITE_CN,
    label: "QwenWork",
    provider: "qwenwork",
    gateway: "https://gateway.qwenwork.cn",
    clientId: "e883ade2-e6e3-4d6d-adf7-f92ceff5fdcb",
    redirectUri: "qwenwork-cn://",
    cosyVersion: "1.1.32",
    appVersion: "1.0.5",
    appReleaseVersion: "1.0.5-26090806",
    appBuild: "26090806",
    credentialFile: "qwenwork-desktop.json",
    envCredentialFile: "QWENWORK_CREDENTIAL_FILE",
    machineIdFile: "qwenwork-machine-id",
    wallets: true,
    fallbackModels: CN_FALLBACK_MODELS
  }),
  [SITE_INTL]: Object.freeze({
    id: SITE_INTL,
    label: "QwenWork Global",
    provider: "qwenwork-intl",
    gateway: "https://gateway.qwenwork.ai",
    clientId: "cc65e5fc-05bd-4f5d-a4e8-0df19aa3d75a",
    redirectUri: "qwenwork://",
    cosyVersion: "1.1.71",
    appVersion: "1.4.1",
    appReleaseVersion: "1.4.1-26111002",
    appBuild: "26111002",
    credentialFile: "qwenwork-global.json",
    envCredentialFile: "QWENWORK_INTL_CREDENTIAL_FILE",
    machineIdFile: "qwenwork-machine-id",
    wallets: false,
    fallbackModels: INTL_FALLBACK_MODELS
  })
});
var SITE_ALIASES = Object.freeze({
  cn: SITE_CN,
  china: SITE_CN,
  qwenwork: SITE_CN,
  "qwenwork-cn": SITE_CN,
  intl: SITE_INTL,
  global: SITE_INTL,
  ai: SITE_INTL,
  international: SITE_INTL,
  "qwenwork-intl": SITE_INTL,
  "qwenwork-global": SITE_INTL
});
function parseSiteId(value) {
  if (typeof value !== "string") return void 0;
  const raw = value.trim().toLowerCase();
  return raw === "" ? void 0 : SITE_ALIASES[raw];
}
function normalizeSiteId(value, fallback = SITE_CN) {
  return parseSiteId(value) ?? fallback;
}
function isKnownSite(value) {
  return parseSiteId(value) !== void 0;
}
function siteOf(siteId) {
  return SITES[siteId];
}
function siteIdOfProvider(provider) {
  if (typeof provider !== "string") return void 0;
  return SITE_IDS.find((id) => SITES[id].provider === provider);
}
function allProviderIds(sites = SITE_IDS) {
  return sites.map((id) => SITES[id].provider);
}
function formatBillingRate(rate) {
  if (typeof rate !== "number" || !Number.isFinite(rate)) return "";
  if (rate === 0) return "\u514D\u8D39";
  return `x${rate.toFixed(2)}`;
}
function formatModelDisplayName(entry) {
  const parts = [entry.shortName || entry.id];
  const rate = formatBillingRate(entry.billingRate);
  if (rate !== "") parts.push(rate);
  if (entry.isDefault === true) parts.push("\u9ED8\u8BA4");
  if (entry.isRecommended === true) parts.push("\u63A8\u8350");
  if (entry.isNew === true) parts.push("\u65B0");
  return parts.join(" \xB7 ");
}
function describeModel(entry) {
  const rate = formatBillingRate(entry.billingRate);
  const ctx = entry.contextWindow >= 1e6 ? "1M" : `${Math.round(entry.contextWindow / 1e3)}K`;
  return [
    entry.supportsImages ? "\u89C6\u89C9" : "\u4EC5\u6587\u672C",
    ctx,
    rate === "" ? void 0 : rate
  ].filter((item) => typeof item === "string" && item !== "").join(" \xB7 ");
}
function normalizeModelKey(model, catalog) {
  return catalog.find((entry) => entry.id === model)?.id ?? model;
}

// src/shared/contracts.ts
var PLUGIN_PACKAGE_NAME = "dsh-qwenwork-connect";
var PLUGIN_CORDIS_NAME = "llm-qwenwork";
var PLUGIN_SETTINGS_NS = "qwenwork";
var ROUTE_PREFIX = "/plugins/dsh-qwenwork-connect";
var STATUS_PATH = `${ROUTE_PREFIX}/status`;
var LOGIN_START_PATH = `${ROUTE_PREFIX}/login/start`;
var LOGIN_STATUS_PATH = `${ROUTE_PREFIX}/login/status`;
var LOGOUT_PATH = `${ROUTE_PREFIX}/logout`;
var MODELS_TOGGLE_PATH = `${ROUTE_PREFIX}/models/toggle`;
var SETTINGS_PATH = `${ROUTE_PREFIX}/settings`;
var STATUS_POLL_INTERVAL_MS = 6e4;
var LOGIN_POLL_INTERVAL_MS = 2e3;
var LOGIN_WAIT_TIMEOUT_MS = 18e4;
function pathForSite(basePath, siteId) {
  return siteId === SITE_CN ? basePath : `${basePath}?site=${encodeURIComponent(siteId)}`;
}
function siteFromRequestUrl(rawUrl) {
  if (typeof rawUrl !== "string" || rawUrl === "") return SITE_CN;
  const qIndex = rawUrl.indexOf("?");
  if (qIndex === -1) return SITE_CN;
  try {
    const params = new URLSearchParams(rawUrl.slice(qIndex + 1));
    return normalizeSiteId(params.get("site"), SITE_CN);
  } catch {
    return SITE_CN;
  }
}

// src/core/errors.ts
var QwenErrorCode = {
  CREDENTIALS_MISSING: "CREDENTIALS_MISSING",
  SCHEMA_INVALID: "SCHEMA_INVALID",
  TOKEN_EXPIRED_NO_REFRESH: "TOKEN_EXPIRED_NO_REFRESH",
  REFRESH_REJECTED: "REFRESH_REJECTED",
  REFRESH_NETWORK: "REFRESH_NETWORK",
  API_UNAUTHORIZED: "API_UNAUTHORIZED",
  API_ERROR: "API_ERROR",
  TLS_CERTIFICATE: "TLS_CERTIFICATE"
};
var RECOVERY_HINTS = Object.freeze({
  [QwenErrorCode.CREDENTIALS_MISSING]: "\u5C1A\u672A\u767B\u5F55\u5343\u95EE\u529E\u516C\u3002\u8BF7\u5728\u63D2\u4EF6\u8BBE\u7F6E\u5361\u7247\u70B9\u51FB\u300C\u767B\u5F55\u300D\uFF0C\u6216\u8FD0\u884C `npx dsh-qwenwork-connect login`\u3002",
  [QwenErrorCode.SCHEMA_INVALID]: "\u672C\u5730\u51ED\u636E\u683C\u5F0F\u65E0\u6548\u6216\u5DF2\u635F\u574F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002",
  [QwenErrorCode.TOKEN_EXPIRED_NO_REFRESH]: "\u767B\u5F55\u5DF2\u8FC7\u671F\u4E14\u7F3A\u5C11 refresh token\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002",
  [QwenErrorCode.REFRESH_REJECTED]: "\u7EED\u671F\u88AB\u7F51\u5173\u62D2\u7EDD\uFF08refresh token \u53EF\u80FD\u5DF2\u64A4\u9500\u6216\u8FC7\u671F\uFF09\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002",
  [QwenErrorCode.REFRESH_NETWORK]: "\u7EED\u671F\u65F6\u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",
  [QwenErrorCode.API_UNAUTHORIZED]: "\u63A5\u53E3\u9274\u6743\u5931\u8D25\uFF0C\u767B\u5F55\u6001\u53EF\u80FD\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002",
  [QwenErrorCode.API_ERROR]: "\u4E0A\u6E38\u7F51\u5173\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  [QwenErrorCode.TLS_CERTIFICATE]: "\u4F01\u4E1A VPC \u7F51\u5173\u8BC1\u4E66\u6821\u9A8C\u5931\u8D25\u3002\u8BF7\u5728\u63D2\u4EF6\u914D\u7F6E\u4E2D\u8BBE\u7F6E `vpc.caCertPath`\uFF08\u81EA\u7B7E\u6839\u8BC1\u4E66\u8DEF\u5F84\uFF09\u6216\u663E\u5F0F\u5F00\u542F `vpc.insecureTls: true`\u3002"
});
var QwenError = class extends Error {
  code;
  recovery;
  retryable;
  status;
  constructor(code, message, opts = {}) {
    super(message, opts.cause !== void 0 ? { cause: opts.cause } : void 0);
    this.name = "QwenError";
    this.code = code;
    this.recovery = opts.recovery ?? RECOVERY_HINTS[code];
    this.retryable = opts.retryable ?? false;
    this.status = opts.status;
  }
  toJSON() {
    return {
      code: this.code,
      message: redactSecrets(this.message),
      ...this.recovery !== "" ? { recovery: redactSecrets(this.recovery) } : {},
      retryable: this.retryable
    };
  }
};
function isQwenError(error) {
  return error instanceof QwenError;
}
var JWT_RE = /\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/gu;
var BEARER_RE = /\b(Bearer\s+)[A-Za-z0-9._~+/-]+=*/giu;
var SECRET_KV_RE = /(\b(?:code|token|refresh_token|access_token|id_token|secret|password)=)[^&\s]+/giu;
function redactSecrets(input, maxLength = 500) {
  const raw = input instanceof Error ? input.message : String(input ?? "");
  return raw.replace(JWT_RE, "[redacted token]").replace(BEARER_RE, "$1[redacted]").replace(SECRET_KV_RE, "$1[redacted]").slice(0, maxLength);
}
var TLS_ERROR_CODES = /* @__PURE__ */ new Set([
  "DEPTH_ZERO_SELF_SIGNED_CERT",
  "SELF_SIGNED_CERT_IN_CHAIN",
  "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
  "UNABLE_TO_GET_ISSUER_CERT",
  "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
  "CERT_HAS_EXPIRED",
  "ERR_TLS_CERT_ALTNAME_INVALID"
]);
function isTlsCertError(error) {
  let cur = error;
  for (let depth = 0; depth < 5 && cur !== null && typeof cur === "object"; depth += 1) {
    const rec = cur;
    if (typeof rec.code === "string" && TLS_ERROR_CODES.has(rec.code)) return true;
    cur = rec.cause;
  }
  return false;
}
var QUEUED_CODE = "10605";
var CONTENT_BLOCKED_CODE = "406";
var QUOTA_CODES = /* @__PURE__ */ new Set(["110", "112", "113", "114", "115", "116", "117", "118", "119", "122"]);
var REQUEST_CODES = /* @__PURE__ */ new Set(["416", "430", "80411", "80412", "100400", "100401", "100403"]);
var ALL_MODELS_FAILED_RE = /all models failed/i;
var UPSTREAM_FAILED_RE = /error in upstream response/i;
var QUOTA_TEXT_RE = /quota|credits?|usage limit|insufficient (?:balance|quota|credits?)|out of credits?|exceeded.*(?:quota|limit)|余额不足|额度/i;
var DEFAULT_BUSY_WAIT_SEC = 30;
function parseUpstreamFailureText(input) {
  if (isRecord(input)) return fromParsedRecord(input);
  const raw = typeof input === "string" ? input.trim() : "";
  if (raw === "") return {};
  const parsed = tryParseJson(raw);
  if (!isRecord(parsed)) return { message: raw.slice(0, 400) };
  return fromParsedRecord(parsed);
}
function fromParsedRecord(json) {
  const status = toPositiveInt(json.statusCodeValue ?? json.statusCode);
  let code = json.code === void 0 || json.code === null ? "" : String(json.code);
  let message = typeof json.message === "string" ? json.message : "";
  let queue = isRecord(json.queue) ? json.queue : void 0;
  if (json.details !== void 0) {
    const details = typeof json.details === "string" ? tryParseJson(json.details) : json.details;
    const detailMessage = isRecord(details) && isRecord(details.error) && typeof details.error.message === "string" ? details.error.message : void 0;
    if (detailMessage !== void 0 && detailMessage !== "") {
      message = message === "" ? detailMessage : `${message}: ${detailMessage}`;
    }
  }
  const nested = tryParseJson(message);
  if (isRecord(nested)) {
    if (["", "401", "403"].includes(code) && nested.code !== void 0 && nested.code !== null) {
      code = String(nested.code);
    }
    if (typeof nested.message === "string" && nested.message !== "") {
      message = nested.message;
    }
    if (queue === void 0 && isRecord(nested.queue)) queue = nested.queue;
    if (queue === void 0 && hasQueueFields(nested)) queue = nested;
  }
  return {
    ...status === void 0 ? {} : { status },
    ...code === "" ? {} : { code },
    ...message === "" ? {} : { message },
    ...queue === void 0 ? {} : { queue }
  };
}
function classifyUpstreamFailure(input = {}, options = {}) {
  const status = toPositiveInt(input.status);
  const code = input.code ?? "";
  const message = typeof input.message === "string" && input.message.trim() !== "" ? redactSecrets(input.message.trim(), 400) : status === void 0 ? "upstream error" : `HTTP ${status}`;
  const queue = isRecord(input.queue) ? input.queue : void 0;
  if (code === QUEUED_CODE || queue?.isQueued === true || queue?.serviceAvailable === false) {
    const waitSec = retryAfterSecondsOf(queue);
    const label = queue?.isQueued === true ? "\u5DF2\u6392\u961F" : "\u6B63\u5FD9";
    return {
      status: 503,
      kind: "QUEUED",
      llmCode: "SERVER",
      message: `\u5343\u95EE\u529E\u516C${label}\uFF08queued\uFF09\uFF0C\u7EA6 ${waitSec} \u79D2\u540E\u91CD\u8BD5\uFF1A${message}`,
      retryAfterMs: waitSec * 1e3
    };
  }
  if (QUOTA_CODES.has(code)) {
    return {
      status: 429,
      kind: "QUOTA_EXCEEDED",
      llmCode: "QUOTA",
      message: `\u7528\u91CF\u5DF2\u7528\u5B8C\uFF08insufficient quota\uFF09\uFF1A${message}`
    };
  }
  if (code === CONTENT_BLOCKED_CODE || status === 406) {
    const detail = options.afterOutput === true ? `\u8F93\u51FA\u4E2D\u9014\u89E6\u53D1\u5343\u95EE\u529E\u516C\u5185\u5BB9\u5B89\u5168\u5BA1\u6838\uFF08406\uFF09\uFF1A${message}\u3002\u5386\u53F2\u4E0A\u4E0B\u6587\u901A\u5E38\u672A\u53D7\u5F71\u54CD\uFF0C\u53EF\u76F4\u63A5\u53D1\u9001\u300C\u7EE7\u7EED\u300D\u6062\u590D\uFF0C\u65E0\u9700\u6E05\u7A7A\u4E0A\u4E0B\u6587\u3002` : `\u89E6\u53D1\u5343\u95EE\u529E\u516C\u5185\u5BB9\u5B89\u5168\u5BA1\u6838\uFF08406\uFF09\uFF1A${message}\u3002\u82E5\u662F\u8BEF\u62E6\u622A\uFF0C\u53EF\u76F4\u63A5\u53D1\u9001\u300C\u7EE7\u7EED\u300D\u6216\u8C03\u6574\u63AA\u8F9E\u540E\u91CD\u8BD5\uFF0C\u901A\u5E38\u65E0\u9700\u6E05\u7A7A\u4E0A\u4E0B\u6587\u3002`;
    return {
      status: 400,
      kind: "CONTENT_BLOCKED",
      llmCode: "INVALID_REQUEST",
      message: detail
    };
  }
  if (REQUEST_CODES.has(code)) {
    return {
      status: 400,
      kind: "INVALID_REQUEST",
      llmCode: "INVALID_REQUEST",
      message: `\u5343\u95EE\u529E\u516C\u62D2\u7EDD\u4E86\u8FD9\u6B21\u8BF7\u6C42\uFF08${code}\uFF09\uFF1A${message}`
    };
  }
  if (status === 402 || code === "402") {
    return {
      status: 402,
      kind: "QUOTA_EXCEEDED",
      llmCode: "QUOTA",
      message: `\u5F53\u524D\u8D26\u53F7\u989D\u5EA6\u6216\u5957\u9910\u4E0D\u652F\u6301\u6B64\u6B21\u8BF7\u6C42\uFF08HTTP 402\uFF09\uFF1A${message}`
    };
  }
  if (status === 400 || code === "400") {
    return {
      status: 400,
      kind: "INVALID_REQUEST",
      llmCode: "INVALID_REQUEST",
      message: `\u5343\u95EE\u529E\u516C\u62D2\u7EDD\u4E86\u8FD9\u6B21\u8BF7\u6C42\uFF08HTTP 400\uFF0C\u53C2\u6570\u53EF\u80FD\u8D85\u51FA\u6A21\u578B\u9650\u5236\uFF09\uFF1A${message}`
    };
  }
  if (UPSTREAM_FAILED_RE.test(message)) {
    return {
      status: 502,
      kind: "SERVER",
      llmCode: "SERVER",
      message: `\u4E0A\u6E38\u670D\u52A1\u9519\u8BEF\uFF08HTTP 502\uFF09\uFF1A${message}`
    };
  }
  if (ALL_MODELS_FAILED_RE.test(message)) {
    return {
      status: 503,
      kind: "MODEL_POOL_BUSY",
      llmCode: "SERVER",
      message: `\u5343\u95EE\u529E\u516C\u6A21\u578B\u6C60\u6682\u65F6\u4E0D\u53EF\u7528\uFF08model pool busy\uFF09\uFF0C\u7EA6 ${DEFAULT_BUSY_WAIT_SEC} \u79D2\u540E\u91CD\u8BD5\uFF1A${message}`,
      retryAfterMs: DEFAULT_BUSY_WAIT_SEC * 1e3
    };
  }
  if (status === 401 || status === 403) {
    return {
      status: 401,
      kind: "AUTH",
      llmCode: "AUTH",
      message: `\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\uFF08\u4E0A\u6E38 ${status}\uFF1A${message}\uFF09`
    };
  }
  if (QUOTA_TEXT_RE.test(message)) {
    return {
      status: 429,
      kind: "QUOTA_EXCEEDED",
      llmCode: "QUOTA",
      message: `\u7528\u91CF\u5DF2\u7528\u5B8C\uFF08insufficient quota\uFF09\uFF1A${message}`
    };
  }
  if (status === 429) {
    return {
      status: 429,
      kind: "MODEL_POOL_BUSY",
      llmCode: "RATE_LIMIT",
      message: `\u4E0A\u6E38\u9650\u6D41\uFF08rate limit\uFF09\uFF0C\u7EA6 ${DEFAULT_BUSY_WAIT_SEC} \u79D2\u540E\u91CD\u8BD5\uFF1A${message}`,
      retryAfterMs: DEFAULT_BUSY_WAIT_SEC * 1e3
    };
  }
  if (status !== void 0 && status >= 500) {
    return { status, kind: "SERVER", llmCode: "SERVER", message };
  }
  if (status === 400) {
    return { status: 400, kind: "INVALID_REQUEST", llmCode: "INVALID_REQUEST", message };
  }
  return {
    status: status ?? 502,
    kind: status !== void 0 && status >= 500 ? "SERVER" : "INVALID_REQUEST",
    llmCode: status !== void 0 && status >= 500 ? "SERVER" : "INVALID_REQUEST",
    message
  };
}
function retryAfterSecondsOf(queue) {
  const n = Number(queue?.retryAfterSeconds);
  return Number.isFinite(n) && n > 0 ? Math.ceil(n) : DEFAULT_BUSY_WAIT_SEC;
}
function hasQueueFields(value) {
  return "isQueued" in value || "serviceAvailable" in value || "retryAfterSeconds" in value;
}
function toPositiveInt(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : void 0;
}
function tryParseJson(value) {
  if (value.trim() === "") return void 0;
  try {
    return JSON.parse(value);
  } catch {
    return void 0;
  }
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// src/core/cosy.ts
import {
  constants,
  createCipheriv,
  createHash,
  publicEncrypt,
  randomBytes,
  randomUUID
} from "node:crypto";
var COSY_RSA_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDA8iMH5c02LilrsERw9t6Pv5Nc
4k6Pz1EaDicBMpdpxKduSZu5OANqUq8er4GM95omAGIOPOh+Nx0spthYA2BqGz+l
6HRkPJ7S236FZz73In/KVuLnwI8JJ2CbuJap8kvheCCZpmAWpb/cPx/3Vr/J6I17
XcW+ML9FoCI6AOvOzwIDAQAB
-----END PUBLIC KEY-----`;
var ALPHABET = "_doRTgHZBKcGVjlvpC,@aFSx#DPuNJme&i*MzLOEn)sUrthbf%Y^w.(kIQyXqWA!";
var PAD = "$";
var ALPHABET_INDEX = new Map(
  [...ALPHABET].map((ch, idx) => [ch, idx])
);
var textEncoder = new TextEncoder();
var textDecoder = new TextDecoder("utf-8");
function encodeBody(text) {
  return swapThirds(segmentEncode(textEncoder.encode(text)));
}
function decodeBody(wire) {
  const s = swapThirds(wire);
  const out = [];
  for (let g = 0; g + 4 <= s.length; g += 4) {
    const vals = [];
    for (let i = g; i < g + 4; i += 1) {
      const ch = s[i];
      if (ch === PAD) continue;
      const idx = ALPHABET_INDEX.get(ch);
      if (idx === void 0) {
        throw new Error("qwenwork: body contains unknown character, not COSY encoded");
      }
      vals.push(idx);
    }
    let x = 0;
    for (const v of vals) x = x * 64 + v;
    const n = Math.floor(6 * vals.length / 8);
    for (let k = 0; k < n; k += 1) {
      out.push(Math.floor(x / 2 ** (6 * vals.length - 8 * (k + 1))) & 255);
    }
  }
  return textDecoder.decode(new Uint8Array(out));
}
function looksEncoded(text) {
  const t = String(text ?? "").trim();
  if (t === "" || t.startsWith("{") || t.startsWith("[")) return false;
  for (let i = 0; i < t.length; i += 1) {
    const ch = t[i];
    if (ch !== PAD && !ALPHABET_INDEX.has(ch)) return false;
  }
  return true;
}
function signedPath(url) {
  let pathname = new URL(url).pathname;
  if (pathname.startsWith("/algo")) pathname = pathname.slice(5);
  return pathname;
}
function buildCosyHeaders(params) {
  const user = params.credential.user;
  const uid = String(user?.id ?? "");
  const token = params.credential.token;
  if (uid === "" || token === "") {
    throw new Error("qwenwork: COSY signing requires non-empty uid and token");
  }
  if (params.machineId === "") {
    throw new Error("qwenwork: COSY signing requires non-empty machineId");
  }
  const { info, key } = buildUserBlob({
    uid,
    name: user?.name ?? "",
    email: user?.email ?? "",
    token
  });
  const payload = Buffer.from(
    JSON.stringify({
      version: "v1",
      requestId: randomUUID(),
      info,
      cosyVersion: params.cosyVersion,
      ideVersion: ""
    })
  ).toString("base64");
  const path2 = signedPath(params.url);
  const ts = Math.floor(Date.now() / 1e3);
  const body = params.body ?? "";
  const signature = createHash("md5").update(`${payload}
${key}
${ts}
${body}
${path2}`).digest("hex");
  const headers = {
    ...params.extraHeaders,
    Accept: params.mode === "chat" ? "text/event-stream" : "application/json",
    "Content-Type": "application/json",
    Authorization: `Bearer COSY.${payload}.${signature}`,
    "Cosy-Business-Product": "qoder_work",
    "Cosy-Business-Type": "agent",
    "Cosy-ClientType": "6",
    "Cosy-Data-Policy": user?.dataPolicyAgreed === false ? "disagree" : "agree",
    "Cosy-Date": String(ts),
    "Cosy-Key": key,
    "Cosy-MachineId": params.machineId,
    "Cosy-MachineToken": params.machineId,
    "Cosy-MachineType": "5",
    ...user?.organizationId ? { "Cosy-Organization-Id": user.organizationId } : {},
    "Cosy-Scene": "assistant",
    "Cosy-User": uid,
    "Cosy-Version": params.cosyVersion,
    "Login-Version": "v2"
  };
  if (params.mode === "chat") {
    headers["Cache-Control"] = "no-cache";
    headers.Connection = "keep-alive";
    if (params.modelKey !== void 0 && params.modelKey !== "") {
      headers["X-Model-Key"] = params.modelKey;
    }
  }
  return { headers, payload, signature, timestamp: ts };
}
function buildUserBlob(input) {
  const raw = JSON.stringify({
    uid: input.uid,
    aid: "",
    name: input.name,
    email: input.email,
    security_oauth_token: input.token
  });
  const key = Buffer.from(randomBytes(8).toString("hex").slice(0, 16));
  const cipher = createCipheriv("aes-128-cbc", key, key);
  const info = Buffer.concat([cipher.update(raw, "utf8"), cipher.final()]).toString("base64");
  const wrapped = publicEncrypt(
    { key: COSY_RSA_PUBLIC_KEY, padding: constants.RSA_PKCS1_PADDING },
    key
  ).toString("base64");
  return { info, key: wrapped };
}
function segmentEncode(bytes) {
  let s = "";
  let acc = 0;
  let nb = 0;
  for (const b of bytes) {
    acc = (acc << 8 | b) & 16777215;
    nb += 8;
    while (nb >= 6) {
      nb -= 6;
      s += ALPHABET[acc >> nb & 63];
    }
  }
  if (nb > 0) s += ALPHABET[acc << 6 - nb & 63];
  while (s.length % 4 !== 0) s += PAD;
  return s;
}
function swapThirds(s) {
  const t = Math.floor(s.length / 3);
  return t > 0 ? s.slice(s.length - t) + s.slice(t, s.length - t) + s.slice(0, t) : s;
}

// src/core/sse.ts
var MAX_SSE_BUFFER_BYTES = 8 * 1024 * 1024;
var SseParser = class {
  buffer = "";
  decoder = new TextDecoder("utf-8");
  done = false;
  droppedFrames = 0;
  push(chunk) {
    if (this.done) return [];
    if (chunk !== void 0 && chunk !== null && chunk !== "") {
      this.buffer += typeof chunk === "string" ? chunk : this.decoder.decode(chunk, { stream: true });
    }
    return this.drain(false);
  }
  flush() {
    const out = this.drain(true);
    try {
      const tail = this.decoder.decode();
      if (tail !== "") this.buffer += tail;
    } catch {
    }
    if (this.buffer !== "") {
      const payload = extractData(this.buffer);
      this.buffer = "";
      if (payload !== null && payload !== "" && payload !== "[DONE]") out.push(payload);
    }
    return out;
  }
  drain(atEnd) {
    const out = [];
    if (this.buffer.length > MAX_SSE_BUFFER_BYTES) {
      this.droppedFrames += 1;
      this.buffer = "";
      return out;
    }
    while (true) {
      const nl = this.buffer.indexOf("\n");
      if (nl === -1) break;
      let line = this.buffer.slice(0, nl);
      this.buffer = this.buffer.slice(nl + 1);
      if (line.endsWith("\r")) line = line.slice(0, -1);
      const payload = extractData(line);
      if (payload !== null) {
        if (payload === "[DONE]") {
          this.done = true;
          return out;
        }
        if (payload === "") {
          this.droppedFrames += 1;
          continue;
        }
        out.push(payload);
      }
    }
    if (atEnd && this.buffer !== "") {
      const payload = extractData(this.buffer);
      this.buffer = "";
      if (payload !== null && payload !== "" && payload !== "[DONE]") out.push(payload);
    }
    return out;
  }
};
function extractData(line) {
  if (line === "" || line.startsWith(":") || !line.startsWith("data:")) return null;
  let payload = line.slice(5);
  if (payload.startsWith(" ")) payload = payload.slice(1);
  return payload.trim();
}
function parseQwenWorkFrame(payload) {
  if (typeof payload !== "string") return { kind: "skip" };
  const text = payload.startsWith("data:") ? payload.slice(5).trim() : payload.trim();
  if (text === "" || text === "[DONE]") return { kind: "skip" };
  let outer;
  try {
    outer = JSON.parse(text);
  } catch {
    return { kind: "skip" };
  }
  if (!isRecord2(outer)) return { kind: "skip" };
  const statusValue = typeof outer.statusCodeValue === "number" ? outer.statusCodeValue : null;
  if (statusValue !== null && statusValue >= 400) {
    const parsed = parseUpstreamFailureText(outer.body);
    return {
      kind: "error",
      error: { ...parsed, status: statusValue }
    };
  }
  const modelName = pickModelName(outer);
  let inner = outer.body;
  if (typeof inner === "string") {
    let innerText = inner;
    if (looksEncoded(innerText)) {
      try {
        innerText = decodeBody(innerText).trim();
      } catch {
        return { kind: "skip" };
      }
    }
    try {
      inner = JSON.parse(innerText);
    } catch {
      return { kind: "skip" };
    }
  }
  if (!isRecord2(inner)) return { kind: "skip" };
  if (inner.code !== void 0 && inner.code !== null && inner.message !== void 0) {
    return {
      kind: "error",
      error: {
        code: String(inner.code),
        message: String(inner.message),
        ...isRecord2(inner.queue) ? { queue: inner.queue } : {}
      }
    };
  }
  const usage = parseUsage(inner.usage) ?? parseUsage(inner.raw_usage) ?? void 0;
  const choices = Array.isArray(inner.choices) ? inner.choices : [];
  const choice = isRecord2(choices[0]) ? choices[0] : void 0;
  if (choice === void 0) {
    if (usage === void 0) return { kind: "skip" };
    return {
      kind: "chunk",
      delta: {},
      finishReason: null,
      modelName,
      usage
    };
  }
  const rawDelta = isRecord2(choice.delta) ? choice.delta : {};
  const content = typeof rawDelta.content === "string" && rawDelta.content !== "" ? rawDelta.content : void 0;
  const reasoning = typeof rawDelta.reasoning_content === "string" && rawDelta.reasoning_content !== "" ? rawDelta.reasoning_content : void 0;
  const toolCalls = Array.isArray(rawDelta.tool_calls) && rawDelta.tool_calls.length > 0 ? rawDelta.tool_calls.filter(isRecord2) : void 0;
  return {
    kind: "chunk",
    delta: {
      ...content === void 0 ? {} : { content },
      ...reasoning === void 0 ? {} : { reasoning },
      ...toolCalls === void 0 || toolCalls.length === 0 ? {} : { toolCalls }
    },
    finishReason: typeof choice.finish_reason === "string" ? choice.finish_reason : null,
    modelName,
    ...usage === void 0 ? {} : { usage }
  };
}
function parseUsage(rawUsage) {
  if (!isRecord2(rawUsage)) return null;
  const data = isRecord2(rawUsage.data) ? rawUsage.data : rawUsage;
  const prompt = toNonNegInt(data.prompt_tokens);
  const completion = toNonNegInt(data.completion_tokens);
  const total = toNonNegInt(data.total_tokens);
  if (prompt !== null || completion !== null || total !== null) {
    const details = isRecord2(data.prompt_tokens_details) ? data.prompt_tokens_details : void 0;
    const completionDetails = isRecord2(data.completion_tokens_details) ? data.completion_tokens_details : void 0;
    const cached = toNonNegInt(details?.cached_tokens);
    const reasoning = toNonNegInt(completionDetails?.reasoning_tokens);
    const rawPrompt = prompt ?? 0;
    const cacheRead = cached !== null && cached > 0 ? Math.min(cached, rawPrompt) : 0;
    const inputTokens = Math.max(0, rawPrompt - cacheRead);
    const outputTokens = completion ?? 0;
    const totalTokens = total ?? rawPrompt + outputTokens;
    return {
      inputTokens,
      outputTokens,
      totalTokens,
      ...cacheRead > 0 ? { cacheReadTokens: cacheRead } : {},
      ...reasoning !== null && reasoning > 0 ? { reasoningTokens: reasoning } : {}
    };
  }
  const input = toNonNegInt(data.input_tokens);
  const output = toNonNegInt(data.output_tokens);
  if (input !== null || output !== null) {
    const cacheRead = toNonNegInt(data.cache_read_input_tokens) ?? 0;
    const cacheWrite = toNonNegInt(data.cache_creation_input_tokens) ?? 0;
    const inputTokens = input ?? 0;
    const outputTokens = output ?? 0;
    return {
      inputTokens,
      outputTokens,
      totalTokens: inputTokens + cacheRead + cacheWrite + outputTokens,
      ...cacheRead > 0 ? { cacheReadTokens: cacheRead } : {},
      ...cacheWrite > 0 ? { cacheWriteTokens: cacheWrite } : {}
    };
  }
  return null;
}
var ToolCallIndexNormalizer = class {
  byId = /* @__PURE__ */ new Map();
  byUpstreamIndex = /* @__PURE__ */ new Map();
  nextIndex = 0;
  normalize(toolCalls) {
    return toolCalls.map((tc) => {
      const upstreamIndex = typeof tc.index === "number" && Number.isFinite(tc.index) ? tc.index : 0;
      const id = typeof tc.id === "string" && tc.id !== "" ? tc.id : null;
      let normalized;
      if (id !== null) {
        const existing = this.byId.get(id);
        if (existing === void 0) {
          normalized = this.nextIndex;
          this.nextIndex += 1;
          this.byId.set(id, normalized);
        } else {
          normalized = existing;
        }
        this.byUpstreamIndex.set(upstreamIndex, normalized);
      } else {
        normalized = this.byUpstreamIndex.get(upstreamIndex) ?? upstreamIndex;
      }
      return { ...tc, index: normalized };
    });
  }
};
function toNonNegInt(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return null;
  return Math.round(value);
}
function pickModelName(outer) {
  const headers = isRecord2(outer.headers) ? outer.headers : void 0;
  if (headers === void 0) return null;
  const name = headers["X-Model-Name"];
  if (Array.isArray(name) && typeof name[0] === "string") return name[0];
  if (typeof name === "string") return name;
  return null;
}
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// src/core/credentials.ts
import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
function defaultMachineIdPath(homeDir = os.homedir()) {
  return path.join(homeDir, ".dsh", "qwenwork-machine-id");
}
function defaultCredentialPath(siteId, homeDir = os.homedir()) {
  return path.join(homeDir, ".dsh", siteOf(siteId).credentialFile);
}
function resolveSiteCredentialPath(siteId, explicit, env = process.env, homeDir = os.homedir()) {
  if (typeof explicit === "string" && explicit !== "") return explicit;
  const site = siteOf(siteId);
  const fromEnv = env[site.envCredentialFile];
  if (typeof fromEnv === "string" && fromEnv.trim() !== "") return fromEnv.trim();
  return defaultCredentialPath(siteId, homeDir);
}
async function getOrCreateMachineId(filePath = defaultMachineIdPath()) {
  try {
    const existing = (await fs.readFile(filePath, "utf8")).trim();
    if (existing.length > 0) return existing;
  } catch {
  }
  const id = crypto.randomUUID();
  try {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, id, { mode: 384 });
  } catch {
  }
  return id;
}
function decodeJwtPayload(token) {
  if (typeof token !== "string" || token === "") return null;
  const parts = token.split(".");
  if (parts.length < 2 || !parts[1]) return null;
  try {
    const json = Buffer.from(parts[1], "base64url").toString("utf8");
    const parsed = JSON.parse(json);
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
function isTokenExpired(credential, skewMs = 6e4, now = Date.now()) {
  if (!credential.expiresAt) return false;
  const ts = Date.parse(credential.expiresAt);
  if (Number.isNaN(ts)) return false;
  return ts - skewMs <= now;
}
function normalizeCredential(raw, siteId) {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    throw new QwenError(QwenErrorCode.SCHEMA_INVALID, "\u51ED\u636E\u5185\u5BB9\u4E0D\u662F\u5408\u6CD5\u5BF9\u8C61\u3002");
  }
  const rec = raw;
  const token = typeof rec.token === "string" && rec.token !== "" ? rec.token : "";
  if (token === "") {
    throw new QwenError(QwenErrorCode.SCHEMA_INVALID, "\u51ED\u636E\u7F3A\u5C11 token \u5B57\u6BB5\u3002");
  }
  const refreshToken = typeof rec.refreshToken === "string" ? rec.refreshToken : "";
  const claims = decodeJwtPayload(token) ?? {};
  const rawUser = typeof rec.user === "object" && rec.user !== null && !Array.isArray(rec.user) ? rec.user : {};
  const organizationId = asNonEmptyString(rawUser.organizationId) ?? asNonEmptyString(rawUser.organization_id) ?? asNonEmptyString(claims.biz_org_id) ?? null;
  const user = {
    id: asNonEmptyString(rawUser.id) ?? asNonEmptyString(rawUser.uid) ?? asNonEmptyString(claims.user_id) ?? asNonEmptyString(claims.sub) ?? null,
    name: asNonEmptyString(rawUser.name) ?? asNonEmptyString(claims.username) ?? null,
    username: asNonEmptyString(rawUser.username) ?? asNonEmptyString(claims.username) ?? null,
    email: asNonEmptyString(rawUser.email) ?? asNonEmptyString(claims.email) ?? null,
    organizationId,
    dataPolicyAgreed: rawUser.dataPolicyAgreed === false || rawUser.data_policy_agreed === false ? false : true
  };
  const loginDeviceId = asNonEmptyString(rec.loginDeviceId) ?? asNonEmptyString(rec.machineId) ?? "";
  return {
    schemaVersion: typeof rec.schemaVersion === "number" ? rec.schemaVersion : 2,
    siteId,
    token,
    refreshToken,
    expiresAt: toIsoString(rec.expiresAt) ?? toIsoString(claims.exp),
    refreshTokenExpiresAt: toIsoString(rec.refreshTokenExpiresAt),
    loginDeviceId,
    loginMethod: asNonEmptyString(rec.loginMethod) ?? "device-flow",
    user
  };
}
var FileCredentialStore = class {
  pathResolver;
  queues = /* @__PURE__ */ new Map();
  constructor(opts = {}) {
    this.pathResolver = opts.pathForSite ?? ((siteId) => resolveSiteCredentialPath(siteId, void 0, opts.env, opts.homeDir));
  }
  filePathFor(siteId) {
    return this.pathResolver(siteId);
  }
  async read(siteId) {
    const file = this.pathResolver(siteId);
    let text;
    try {
      text = await fs.readFile(file, "utf8");
    } catch (error) {
      if (error?.code === "ENOENT") return void 0;
      throw new QwenError(
        QwenErrorCode.CREDENTIALS_MISSING,
        `\u65E0\u6CD5\u8BFB\u53D6\u51ED\u636E\u6587\u4EF6\uFF1A${error instanceof Error ? error.message : String(error)}`,
        { cause: error }
      );
    }
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (error) {
      throw new QwenError(QwenErrorCode.SCHEMA_INVALID, "\u51ED\u636E\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5 JSON\u3002", { cause: error });
    }
    return normalizeCredential(parsed, siteId);
  }
  async write(siteId, credential) {
    await this.enqueue(siteId, async () => {
      await writeJsonAtomic(this.pathResolver(siteId), credential);
    });
  }
  async update(siteId, mutate) {
    return this.enqueue(siteId, async () => {
      const current = await this.read(siteId);
      const next = await mutate(current);
      if (next === void 0) return current;
      await writeJsonAtomic(this.pathResolver(siteId), next);
      return next;
    });
  }
  async clear(siteId) {
    return this.enqueue(siteId, async () => {
      const file = this.pathResolver(siteId);
      try {
        await fs.unlink(file);
        return true;
      } catch (error) {
        if (error?.code === "ENOENT") return false;
        throw error;
      }
    });
  }
  enqueue(siteId, task) {
    const prev = this.queues.get(siteId) ?? Promise.resolve();
    const run = prev.catch(() => void 0).then(task);
    this.queues.set(siteId, run);
    const clear = () => {
      if (this.queues.get(siteId) === run) this.queues.delete(siteId);
    };
    run.then(clear, clear);
    return run;
  }
};
async function writeJsonAtomic(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  const payload = JSON.stringify(data, null, 2);
  try {
    await fs.writeFile(tmpPath, payload, { mode: 384 });
    await fs.rename(tmpPath, filePath);
  } catch (error) {
    await fs.rm(tmpPath, { force: true }).catch(() => void 0);
    throw error;
  }
}
function asNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}
function toIsoString(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    const ms = value > 1e12 ? value : value * 1e3;
    const d = new Date(ms);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }
  if (typeof value === "string" && value.trim() !== "") {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }
  return null;
}

// src/core/transport.ts
import fs2 from "node:fs";
import http from "node:http";
import https from "node:https";
import { Readable } from "node:stream";
import zlib from "node:zlib";
var VPC_MARKER = ".vpc.";
function isVpcEndpoint(endpoint) {
  return endpoint.includes(VPC_MARKER);
}
function resolveGatewayEndpoint(credential, siteId) {
  const iss = credential?.token ? decodeJwtPayload(credential.token)?.iss : void 0;
  if (typeof iss === "string" && iss !== "") {
    try {
      const origin = new URL(iss).origin;
      if (origin.startsWith("https://") && isVpcEndpoint(origin)) {
        return origin;
      }
    } catch {
    }
  }
  return siteOf(credential?.siteId ?? siteId).gateway;
}
var HOP_BY_HOP = /* @__PURE__ */ new Set([
  "connection",
  "keep-alive",
  "proxy-connection",
  "transfer-encoding",
  "upgrade",
  "content-encoding",
  "content-length"
]);
function createGatewayTransport(endpoint, tls = {}, baseFetch = globalThis.fetch) {
  const needsCustomAgent = isVpcEndpoint(endpoint) && (tls.insecureTls === true || typeof tls.caCertPath === "string" && tls.caCertPath !== "");
  if (!needsCustomAgent) {
    return {
      fetch: (url, init) => baseFetch(url, init),
      dispose: () => {
      }
    };
  }
  const ca = typeof tls.caCertPath === "string" && tls.caCertPath !== "" ? fs2.readFileSync(tls.caCertPath) : void 0;
  const agent = new https.Agent({
    keepAlive: true,
    ...ca === void 0 ? {} : { ca },
    rejectUnauthorized: tls.insecureTls === true ? false : true
  });
  return {
    fetch: (url, init) => fetchWithAgent(url, init, agent, tls.insecureTls === true),
    dispose: () => {
      agent.destroy();
    }
  };
}
function fetchWithAgent(url, init = {}, agent, insecureTls) {
  const target = new URL(url);
  const secure = target.protocol === "https:";
  const transport = secure ? https : http;
  const signal = init.signal;
  if (signal?.aborted) {
    return Promise.reject(
      signal.reason instanceof Error ? signal.reason : new Error("The operation was aborted")
    );
  }
  const payload = init.body === void 0 || init.body === null ? null : Buffer.isBuffer(init.body) ? init.body : Buffer.from(String(init.body));
  return new Promise((resolve, reject) => {
    const req = transport.request(
      {
        protocol: target.protocol,
        hostname: target.hostname,
        port: target.port || (secure ? 443 : 80),
        path: `${target.pathname}${target.search}`,
        method: init.method ?? "GET",
        headers: toHeaderRecord(init.headers),
        agent: secure ? agent : void 0,
        ...secure && insecureTls ? { rejectUnauthorized: false } : {}
      },
      (res) => {
        const stream = decodeContentEncoding(res);
        resolve(
          new Response(Readable.toWeb(stream), {
            status: res.statusCode ?? 0,
            headers: toFetchHeaders(res.headers)
          })
        );
      }
    );
    req.on("error", reject);
    if (signal) {
      const onAbort = () => {
        req.destroy(
          signal.reason instanceof Error ? signal.reason : new Error("The operation was aborted")
        );
      };
      signal.addEventListener("abort", onAbort, { once: true });
      req.on("close", () => signal.removeEventListener("abort", onAbort));
    }
    if (payload !== null) req.end(payload);
    else req.end();
  });
}
function toHeaderRecord(headers) {
  const out = {};
  if (headers === void 0) return out;
  for (const [key, value] of new Headers(headers)) {
    out[key] = value;
  }
  return out;
}
function decodeContentEncoding(res) {
  const encoding = String(res.headers["content-encoding"] ?? "").toLowerCase();
  if (encoding.includes("gzip")) return res.pipe(zlib.createGunzip());
  if (encoding.includes("deflate")) return res.pipe(zlib.createInflate());
  if (encoding.includes("br")) return res.pipe(zlib.createBrotliDecompress());
  return res;
}
function toFetchHeaders(raw) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(raw)) {
    if (HOP_BY_HOP.has(key) || value === void 0) continue;
    for (const item of Array.isArray(value) ? value : [value]) {
      try {
        headers.append(key, String(item));
      } catch {
      }
    }
  }
  return headers;
}

// src/core/device-flow.ts
import crypto2 from "node:crypto";
function createPkce() {
  const verifier = crypto2.randomBytes(48).toString("base64url");
  const challenge = crypto2.createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}
function buildAuthUrl(params) {
  const site = siteOf(params.siteId);
  const qs = new URLSearchParams({
    challenge: params.challenge,
    challenge_method: "S256",
    nonce: params.nonce,
    machine_id: params.machineId,
    client_id: site.clientId,
    redirect_uri: site.redirectUri
  });
  return `${params.base ?? site.gateway}/device/selectAccounts?${qs.toString()}`;
}
async function pollDeviceToken(options) {
  const {
    siteId,
    nonce,
    verifier,
    intervalMs = 2e3,
    timeoutMs = 5 * 60 * 1e3,
    fetchImpl = globalThis.fetch,
    base = siteOf(siteId).gateway,
    signal
  } = options;
  const qs = new URLSearchParams({ nonce, verifier, challenge_method: "S256" });
  const url = `${base}/api/v1/deviceToken/poll?${qs.toString()}`;
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (signal?.aborted) {
      throw new Error("login aborted");
    }
    let response;
    try {
      response = await fetchImpl(url, { signal });
    } catch (error) {
      if (signal?.aborted) throw error;
      await cancellableSleep(intervalMs, signal);
      continue;
    }
    if (response.status === 200) {
      const body = await response.json().catch(() => ({}));
      if (typeof body.token === "string" && body.token.length > 0) {
        return body;
      }
    } else if (response.status !== 404) {
      const text = await response.text().catch(() => "");
      throw new Error(
        `deviceToken/poll HTTP ${response.status}${text ? `: ${text.slice(0, 200)}` : ""}`
      );
    }
    await cancellableSleep(intervalMs, signal);
  }
  throw new Error(`login timed out after ${Math.round(timeoutMs / 1e3)}s`);
}
function credentialFromPollPayload(payload, params) {
  const claims = decodeJwtPayload(payload.token) ?? {};
  return normalizeCredential(
    {
      schemaVersion: 2,
      token: payload.token,
      refreshToken: payload.refresh_token ?? payload.refreshToken ?? "",
      expiresAt: payload.expires_at ?? claims.exp,
      loginDeviceId: params.machineId,
      loginMethod: "device-flow",
      user: {
        id: payload.user_id ?? claims.user_id ?? claims.sub ?? null,
        name: payload.user_name ?? claims.username ?? null,
        username: claims.username ?? null,
        email: claims.email ?? null,
        organizationId: claims.biz_org_id ?? null,
        dataPolicyAgreed: true
      }
    },
    params.siteId
  );
}
async function startDeviceLogin(options) {
  const machineId = await getOrCreateMachineId(options.machineIdPath);
  const { verifier, challenge } = createPkce();
  const nonce = crypto2.randomUUID();
  const url = buildAuthUrl({
    siteId: options.siteId,
    challenge,
    nonce,
    machineId,
    base: options.base
  });
  options.onUrl?.(url);
  const payload = await pollDeviceToken({
    siteId: options.siteId,
    nonce,
    verifier,
    intervalMs: options.intervalMs,
    timeoutMs: options.timeoutMs,
    fetchImpl: options.fetchImpl,
    base: options.base,
    signal: options.signal
  });
  const credential = credentialFromPollPayload(payload, {
    siteId: options.siteId,
    machineId
  });
  await options.store.write(options.siteId, credential);
  return {
    siteId: options.siteId,
    url,
    machineId,
    credential
  };
}
function cancellableSleep(ms, signal) {
  if (signal?.aborted) return Promise.reject(new Error("login aborted"));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new Error("login aborted"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// src/core/gateway-client.ts
import crypto3 from "node:crypto";
var REFRESH_PATH = "/api/v1/deviceToken/refresh";
var CATALOG_PATH = "/algo/api/v2/model/list?Encode=1";
var INFER_PATH = "/algo/api/v2/service/pro/sse/agent_chat_generation?FetchKeys=llm_model_result&AgentId=agent_common&Encode=1";
var REST_ENDPOINTS = Object.freeze({
  accountContext: "/api/v1/adapter/user/account-context?include=user,plan,quota,page,data_sharing",
  quotaUsage: "/api/v2/quota/usage",
  userPlan: "/api/v2/user/plan"
});
var DEFAULT_HEADER_TIMEOUT_MS = 18e4;
var DEFAULT_FIRST_CONTENT_TIMEOUT_MS = 9e4;
var DEFAULT_IDLE_TIMEOUT_MS = 3e5;
function buildInferBody(params) {
  const requestId = params.requestId ?? crypto3.randomUUID();
  const maxInput = params.maxInputTokens ?? MAX_INPUT_TOKENS;
  const maxOutput = params.maxOutputTokens === null ? void 0 : params.maxOutputTokens === void 0 ? MAX_OUTPUT_TOKENS : params.maxOutputTokens > 0 ? Math.floor(params.maxOutputTokens) : void 0;
  const isVl = params.isVl === true;
  const isReasoning = params.isReasoning !== false;
  const lastUserText = extractLastUserText(params.messages);
  const parameters = {
    enable_thinking: isReasoning,
    context_length: maxInput,
    ...maxOutput !== void 0 ? { max_tokens: maxOutput } : {}
  };
  const body = {
    request_id: requestId,
    request_set_id: requestId,
    chat_record_id: requestId,
    session_id: params.sessionId,
    stream: true,
    chat_task: "FREE_INPUT",
    chat_context: {
      text: lastUserText,
      features: [],
      extra: {
        context: [],
        modelConfig: {
          key: params.modelKey,
          source: "system",
          is_reasoning: isReasoning
        },
        originalContent: lastUserText
      },
      chatPrompt: "",
      imageUrls: null
    },
    is_reply: true,
    is_retry: false,
    source: 1,
    version: "3",
    agent_id: "agent_common",
    task_id: "common",
    session_type: params.sessionType ?? process.env.QODERCN_SESSION_TYPE ?? "qoder_work",
    aliyun_user_type: "",
    model_config: {
      key: params.modelKey,
      display_name: params.modelKey,
      model: "",
      format: "openai",
      is_vl: isVl,
      is_reasoning: isReasoning,
      api_key: "",
      url: "",
      source: "system",
      max_input_tokens: maxInput
    },
    system: [],
    messages: params.messages,
    tools: params.tools ? [...params.tools] : [],
    parameters,
    business: {
      product: "qoder_work",
      type: "agent",
      stage: "init"
    }
  };
  return JSON.stringify(body);
}
var GatewayClient = class {
  siteId;
  store;
  getTlsOptions;
  baseFetch;
  cosyVersionOverride;
  refreshInflight = null;
  transportCache = null;
  constructor(options) {
    this.siteId = options.siteId;
    this.store = options.store;
    this.getTlsOptions = options.getTlsOptions ?? (() => ({}));
    this.baseFetch = options.fetchImpl ?? globalThis.fetch;
    this.cosyVersionOverride = options.cosyVersionOverride;
  }
  dispose() {
    this.transportCache?.transport.dispose();
    this.transportCache = null;
  }
  async hasCredential() {
    try {
      const cred = await this.store.read(this.siteId);
      return cred !== void 0 && cred.token !== "";
    } catch {
      return false;
    }
  }
  /**
   * Return a valid (non-expired) credential, refreshing with singleflight +
   * serialized store `update()` when near expiry.
   */
  async getValidCredential(opts = {}) {
    const current = await this.store.read(this.siteId);
    if (current === void 0) {
      throw new QwenError(
        QwenErrorCode.CREDENTIALS_MISSING,
        `\u672A\u627E\u5230 ${siteOf(this.siteId).label} \u767B\u5F55\u51ED\u636E\u3002`
      );
    }
    const now = opts.now ?? Date.now();
    if (!opts.forceRefresh && !isTokenExpired(current, 6e4, now)) {
      return current;
    }
    if (this.refreshInflight !== null) {
      return this.refreshInflight;
    }
    const run = this.refreshSerialized(now, opts.forceRefresh === true);
    this.refreshInflight = run;
    const clear = () => {
      if (this.refreshInflight === run) this.refreshInflight = null;
    };
    run.then(clear, clear);
    return run;
  }
  async fetchAccountOverview(signal) {
    const cred = await this.getValidCredential();
    const endpoint = resolveGatewayEndpoint(cred, this.siteId);
    let contextError;
    try {
      const payload = await this.restGet(endpoint, REST_ENDPOINTS.accountContext, cred.token, signal);
      const parsed = extractAccountContext(payload);
      if (parsed !== null) return parsed;
    } catch (error) {
      contextError = error;
    }
    const [usage, plan] = await Promise.all([
      this.restGet(endpoint, REST_ENDPOINTS.quotaUsage, cred.token, signal).catch(() => null),
      this.restGet(endpoint, REST_ENDPOINTS.userPlan, cred.token, signal).catch(() => null)
    ]);
    if (usage === null && plan === null) {
      throw contextError instanceof Error ? contextError : new QwenError(QwenErrorCode.API_ERROR, "\u8D26\u53F7\u4FE1\u606F\u67E5\u8BE2\u5931\u8D25\u3002", { retryable: true });
    }
    const planRec = isRecord3(plan) ? plan : null;
    const usageRec = isRecord3(usage) ? usage : null;
    return {
      degraded: true,
      user: null,
      plan: planRec ? {
        pid: asString(planRec.plan_tier),
        name: asString(planRec.plan_tier_name),
        isPersonalVersion: typeof planRec.is_personal_version === "boolean" ? planRec.is_personal_version : null,
        nextDueDate: null
      } : null,
      quota: {
        remaining: null,
        total: null,
        used: null,
        usedPercentage: firstFiniteNumber(usageRec?.total_usage_percentage),
        unit: "credits"
      }
    };
  }
  async fetchModelCatalog(signal) {
    const cred = await this.getValidCredential();
    const endpoint = resolveGatewayEndpoint(cred, this.siteId);
    const url = `${endpoint}${CATALOG_PATH}`;
    const cosyVersion = this.resolveCosyVersion();
    const { headers } = buildCosyHeaders({
      url,
      credential: cred,
      machineId: cred.loginDeviceId,
      cosyVersion,
      body: "",
      mode: "json"
    });
    const response = await this.doFetch(endpoint, url, {
      method: "GET",
      headers,
      signal
    });
    if (!response.ok) {
      throw new QwenError(
        response.status === 401 || response.status === 403 ? QwenErrorCode.API_UNAUTHORIZED : QwenErrorCode.API_ERROR,
        `model list HTTP ${response.status}`,
        { status: response.status, retryable: response.status >= 500 || response.status === 429 }
      );
    }
    const payload = await response.json();
    const parsed = parseCatalogPayload(payload);
    if (parsed.length === 0) {
      throw new QwenError(QwenErrorCode.API_ERROR, "model list returned no usable models");
    }
    return parsed;
  }
  /**
   * Perform a signed streaming chat request and yield parsed QwenWork frames.
   * Handles distinct cancellable timeouts:
   * - header timeout (clears as soon as headers arrive — never kills long streams)
   * - first-content timeout (aborts silent 200 queues early)
   * - per-chunk idle timeout
   */
  async openChatStream(options) {
    const cred = await this.getValidCredential();
    if (!cred.loginDeviceId) {
      throw new QwenError(
        QwenErrorCode.CREDENTIALS_MISSING,
        "\u51ED\u636E\u7F3A\u5C11 loginDeviceId\uFF0C\u65E0\u6CD5\u5B8C\u6210 COSY \u7B7E\u540D\u3002"
      );
    }
    const endpoint = resolveGatewayEndpoint(cred, this.siteId);
    const url = `${endpoint}${INFER_PATH}`;
    const wireBody = encodeBody(options.bodyJson);
    const { headers } = buildCosyHeaders({
      url,
      credential: cred,
      machineId: cred.loginDeviceId,
      cosyVersion: this.resolveCosyVersion(),
      body: wireBody,
      mode: "chat",
      modelKey: options.modelKey,
      extraHeaders: options.attributionHeaders
    });
    const headerTimeoutMs = options.headerTimeoutMs ?? DEFAULT_HEADER_TIMEOUT_MS;
    const firstContentTimeoutMs = options.firstContentTimeoutMs ?? DEFAULT_FIRST_CONTENT_TIMEOUT_MS;
    const idleTimeoutMs = options.idleTimeoutMs ?? DEFAULT_IDLE_TIMEOUT_MS;
    const headerAbort = new AbortController();
    const streamAbort = new AbortController();
    const headerTimer = setTimeout(() => {
      headerAbort.abort(new DOMException("Upstream response header timeout", "TimeoutError"));
    }, headerTimeoutMs);
    const requestSignals = [headerAbort.signal, streamAbort.signal];
    if (options.signal) requestSignals.push(options.signal);
    let response;
    try {
      response = await this.doFetch(endpoint, url, {
        method: "POST",
        headers,
        body: wireBody,
        signal: AbortSignal.any(requestSignals)
      });
    } finally {
      clearTimeout(headerTimer);
    }
    const requestId = pickRequestId(response.headers);
    options.onHeaders?.({
      status: response.status,
      requestId,
      contentType: response.headers.get("content-type")
    });
    const frames = iterateFrames(response, {
      streamAbort,
      callerSignal: options.signal,
      firstContentTimeoutMs,
      idleTimeoutMs
    });
    return { response, requestId, frames };
  }
  async refreshSerialized(now, force) {
    const updated = await this.store.update(this.siteId, async (current) => {
      if (current === void 0) {
        throw new QwenError(
          QwenErrorCode.CREDENTIALS_MISSING,
          `\u672A\u627E\u5230 ${siteOf(this.siteId).label} \u767B\u5F55\u51ED\u636E\u3002`
        );
      }
      if (!force && !isTokenExpired(current, 6e4, now)) {
        return void 0;
      }
      if (!current.refreshToken) {
        throw new QwenError(
          QwenErrorCode.TOKEN_EXPIRED_NO_REFRESH,
          "\u767B\u5F55\u5DF2\u8FC7\u671F\u4E14\u51ED\u636E\u4E2D\u7F3A\u5C11 refresh token\u3002"
        );
      }
      const endpoint = resolveGatewayEndpoint(current, this.siteId);
      const refreshed = await this.requestRefresh(endpoint, current.refreshToken);
      return {
        ...current,
        token: refreshed.token,
        refreshToken: refreshed.refreshToken ?? current.refreshToken,
        expiresAt: refreshed.expiresAt ?? current.expiresAt
      };
    });
    if (updated === void 0) {
      throw new QwenError(
        QwenErrorCode.CREDENTIALS_MISSING,
        `\u672A\u627E\u5230 ${siteOf(this.siteId).label} \u767B\u5F55\u51ED\u636E\u3002`
      );
    }
    return updated;
  }
  async requestRefresh(endpoint, refreshToken) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 15e3);
    let response;
    try {
      response = await this.doFetch(endpoint, `${endpoint}${REFRESH_PATH}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
        signal: ac.signal
      });
    } catch (error) {
      if (error instanceof QwenError) throw error;
      throw new QwenError(
        QwenErrorCode.REFRESH_NETWORK,
        `Token \u7EED\u671F\u7F51\u7EDC\u5931\u8D25\uFF1A${redactSecrets(error)}`,
        { cause: error, retryable: true }
      );
    } finally {
      clearTimeout(timer);
    }
    const text = await response.text().catch(() => "");
    if (!response.ok) {
      const rejected = response.status === 400 || response.status === 401 || response.status === 403;
      throw new QwenError(
        rejected ? QwenErrorCode.REFRESH_REJECTED : QwenErrorCode.REFRESH_NETWORK,
        `Token \u7EED\u671F\u5931\u8D25\uFF08HTTP ${response.status}\uFF09\uFF1A${redactSecrets(text, 200)}`,
        { status: response.status, retryable: !rejected }
      );
    }
    let json;
    try {
      json = JSON.parse(text);
    } catch (error) {
      throw new QwenError(QwenErrorCode.REFRESH_REJECTED, "Token \u7EED\u671F\u54CD\u5E94\u4E0D\u662F\u5408\u6CD5 JSON\u3002", { cause: error });
    }
    const rec = isRecord3(json) ? json : {};
    const token = asString(rec.device_token) ?? asString(rec.deviceToken) ?? asString(rec.token);
    if (token === null) {
      throw new QwenError(QwenErrorCode.REFRESH_REJECTED, "Token \u7EED\u671F\u54CD\u5E94\u672A\u5305\u542B device_token\u3002");
    }
    const nextRefresh = asString(rec.refresh_token) ?? asString(rec.refreshToken);
    const expiresRaw = rec.expires_at ?? rec.expiresAt;
    const expiresAt = normalizeDateIso(expiresRaw);
    return { token, refreshToken: nextRefresh, expiresAt };
  }
  async restGet(endpoint, pathname, token, signal) {
    const site = siteOf(this.siteId);
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 2e4);
    const signals = signal ? AbortSignal.any([signal, ac.signal]) : ac.signal;
    let response;
    try {
      response = await this.doFetch(endpoint, `${endpoint}${pathname}`, {
        method: "GET",
        headers: {
          authorization: `Bearer ${token}`,
          "user-agent": `qoderwork/${site.appVersion}`,
          "x-qwenwork-version": site.appVersion,
          "x-qwenwork-release-version": site.appReleaseVersion,
          "x-qwenwork-build": site.appBuild,
          "x-qwenwork-platform": process.platform,
          "x-qwenwork-arch": process.arch,
          "x-qwenwork-channel": "stable",
          accept: "application/json"
        },
        signal: signals
      });
    } catch (error) {
      if (error instanceof QwenError) throw error;
      throw new QwenError(
        QwenErrorCode.API_ERROR,
        `\u8BF7\u6C42 ${pathname} \u5931\u8D25\uFF08\u7F51\u7EDC\u9519\u8BEF\uFF09\uFF1A${redactSecrets(error)}`,
        { cause: error, retryable: true }
      );
    } finally {
      clearTimeout(timer);
    }
    const text = await response.text().catch(() => "");
    if (response.status === 401 || response.status === 403) {
      throw new QwenError(
        QwenErrorCode.API_UNAUTHORIZED,
        `\u8BF7\u6C42 ${pathname} \u9274\u6743\u5931\u8D25\uFF08HTTP ${response.status}\uFF09\uFF1A${redactSecrets(text, 200)}`,
        { status: response.status, retryable: false }
      );
    }
    if (!response.ok) {
      throw new QwenError(
        QwenErrorCode.API_ERROR,
        `\u8BF7\u6C42 ${pathname} \u5931\u8D25\uFF08HTTP ${response.status}\uFF09\uFF1A${redactSecrets(text, 200)}`,
        { status: response.status, retryable: response.status >= 500 || response.status === 429 }
      );
    }
    try {
      return JSON.parse(text);
    } catch (error) {
      throw new QwenError(QwenErrorCode.API_ERROR, `\u54CD\u5E94 ${pathname} \u4E0D\u662F\u5408\u6CD5 JSON\u3002`, { cause: error });
    }
  }
  async doFetch(endpoint, url, init) {
    const tls = this.getTlsOptions();
    const cacheKey = `${endpoint}|${tls.caCertPath ?? ""}|${tls.insecureTls === true ? "1" : "0"}`;
    if (this.transportCache === null || this.transportCache.key !== cacheKey) {
      this.transportCache?.transport.dispose();
      this.transportCache = {
        key: cacheKey,
        transport: createGatewayTransport(endpoint, tls, this.baseFetch)
      };
    }
    try {
      return await this.transportCache.transport.fetch(url, init);
    } catch (error) {
      if (isVpcEndpoint(endpoint) && isTlsCertError(error)) {
        throw new QwenError(
          QwenErrorCode.TLS_CERTIFICATE,
          `VPC \u7F51\u5173 ${endpoint} \u8BC1\u4E66\u6821\u9A8C\u5931\u8D25\uFF1A${redactSecrets(error)}`,
          { cause: error, retryable: false }
        );
      }
      throw error;
    }
  }
  resolveCosyVersion() {
    const override = this.cosyVersionOverride?.();
    if (typeof override === "string" && override.trim() !== "") return override.trim();
    return siteOf(this.siteId).cosyVersion;
  }
};
async function* iterateFrames(response, opts) {
  if (!response.body) return;
  const parser = new SseParser();
  const reader = response.body.getReader();
  let timer;
  let timedOutReason = null;
  const arm = (ms, reason) => {
    if (timer !== void 0) clearTimeout(timer);
    timer = setTimeout(() => {
      timedOutReason = reason;
      try {
        opts.streamAbort.abort(new DOMException(reason, "TimeoutError"));
      } catch {
      }
      void reader.cancel(reason).catch(() => void 0);
    }, ms);
  };
  arm(opts.firstContentTimeoutMs, `first content timeout after ${opts.firstContentTimeoutMs}ms`);
  try {
    while (true) {
      if (opts.callerSignal?.aborted) break;
      const { value, done } = await reader.read();
      if (timedOutReason !== null) {
        throw new DOMException(timedOutReason, "TimeoutError");
      }
      if (done) break;
      arm(opts.idleTimeoutMs, `stream idle timeout after ${opts.idleTimeoutMs}ms`);
      for (const payload of parser.push(value)) {
        yield parseQwenWorkFrame(payload);
      }
    }
    if (!opts.callerSignal?.aborted && !parser.done) {
      for (const payload of parser.flush()) {
        yield parseQwenWorkFrame(payload);
      }
    }
  } finally {
    if (timer !== void 0) clearTimeout(timer);
    reader.releaseLock();
  }
}
var CATALOG_SCENES = ["qwork", "app", "chat"];
function parseCatalogPayload(payload) {
  if (!isRecord3(payload)) return [];
  for (const scene of CATALOG_SCENES) {
    const list = payload[scene];
    if (!Array.isArray(list)) continue;
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of list) {
      const entry = toCatalogEntry(item);
      if (entry === null || seen.has(entry.id)) continue;
      seen.add(entry.id);
      out.push(entry);
    }
    if (out.length > 0) return out;
  }
  return [];
}
function toCatalogEntry(item) {
  if (!isRecord3(item)) return null;
  const id = typeof item.key === "string" ? item.key.trim() : "";
  if (id === "" || item.enable === false) return null;
  const fromConfig = defaultContextConfigWindow(item.context_config);
  const fromField = positiveNumber(item.max_input_tokens);
  const contextWindow = fromConfig ?? fromField ?? MAX_INPUT_TOKENS;
  const upstreamMaxOutput = positiveNumber(item.max_output_tokens) ?? positiveNumber(item.max_tokens);
  const shortName = asString(item.display_name) ?? id;
  const description = asString(item.description) ?? void 0;
  const billingRate = nonNegativeNumber(item.price_factor) ?? 1;
  return {
    id,
    shortName,
    ...description === void 0 ? {} : { description },
    billingRate,
    supportsImages: item.is_vl === true,
    isReasoning: item.is_reasoning !== false,
    contextWindow,
    ...upstreamMaxOutput !== void 0 ? { maxTokens: upstreamMaxOutput } : {},
    ...item.is_default === true ? { isDefault: true } : {},
    ...item.is_new === true ? { isNew: true } : {}
  };
}
function defaultContextConfigWindow(config) {
  if (!isRecord3(config)) return void 0;
  let defaultTokens;
  let max;
  for (const value of Object.values(config)) {
    if (!isRecord3(value)) continue;
    const tokens = positiveNumber(value.token_count);
    if (tokens === void 0) continue;
    if (value.is_default === true) {
      defaultTokens = tokens;
    }
    if (max === void 0 || tokens > max) {
      max = tokens;
    }
  }
  return defaultTokens ?? max;
}
function extractAccountContext(payload) {
  if (!isRecord3(payload)) return null;
  const root = isRecord3(payload.data) ? payload.data : payload;
  const user = isRecord3(root.user) ? root.user : {};
  const plan = isRecord3(root.plan) ? root.plan : {};
  const quota = isRecord3(root.quota) ? root.quota : {};
  const remaining = firstFiniteNumber(quota.remaining, quota.remaining_credits, quota.left);
  const total = firstFiniteNumber(quota.total, quota.total_credits, quota.limit);
  const used = firstFiniteNumber(quota.used, quota.used_credits) ?? (total !== null && remaining !== null ? Math.max(0, total - remaining) : null);
  return {
    degraded: false,
    user: {
      id: asString(user.id) ?? asString(user.uid),
      name: asString(user.name) ?? asString(user.nickname) ?? asString(user.display_name),
      username: asString(user.username) ?? asString(user.account),
      email: asString(user.email)
    },
    plan: {
      pid: asString(plan.pid) ?? asString(plan.plan_tier) ?? asString(plan.tier),
      name: asString(plan.name) ?? asString(plan.plan_tier_name) ?? asString(plan.tier_name),
      isPersonalVersion: typeof plan.is_personal_version === "boolean" ? plan.is_personal_version : typeof plan.isPersonalVersion === "boolean" ? plan.isPersonalVersion : null,
      nextDueDate: normalizeDateIso(plan.next_deduct_date ?? plan.next_due_date)
    },
    quota: {
      remaining,
      total,
      used,
      unit: asString(quota.unit) ?? "credits",
      usedPercentage: firstFiniteNumber(quota.used_percentage, quota.total_usage_percentage) ?? (total !== null && total > 0 ? Math.round((used ?? 0) / total * 100) : null)
    }
  };
}
function extractLastUserText(messages) {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    const m = messages[i];
    if (!m || m.role !== "user") continue;
    if (typeof m.content === "string") return m.content;
    if (Array.isArray(m.content)) {
      return m.content.filter((p) => p.type === "text").map((p) => p.text).join("");
    }
  }
  return "";
}
function pickRequestId(headers) {
  for (const name of ["x-request-id", "x-acs-request-id", "request-id", "x-trace-id"]) {
    const v = headers.get(name);
    if (v !== null && v.trim() !== "") return v.trim();
  }
  return void 0;
}
function positiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : void 0;
}
function nonNegativeNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : void 0;
}
function firstFiniteNumber(...values) {
  for (const v of values) {
    if (typeof v === "number" && Number.isFinite(v)) return v;
  }
  return null;
}
function asString(value) {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}
function normalizeDateIso(value) {
  if (typeof value === "string" && value.startsWith("0001-01-01")) return null;
  if (typeof value === "number" && Number.isFinite(value)) {
    const d = new Date(value > 1e12 ? value : value * 1e3);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }
  if (typeof value === "string" && value.trim() !== "") {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }
  return null;
}
function isRecord3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
export {
  CATALOG_PATH,
  COSY_RSA_PUBLIC_KEY,
  DEFAULT_FIRST_CONTENT_TIMEOUT_MS,
  DEFAULT_HEADER_TIMEOUT_MS,
  DEFAULT_IDLE_TIMEOUT_MS,
  DEFAULT_MAX_OUTPUT_TOKENS,
  FileCredentialStore,
  GatewayClient,
  HARD_MAX_OUTPUT_TOKENS,
  INFER_PATH,
  LOGIN_POLL_INTERVAL_MS,
  LOGIN_START_PATH,
  LOGIN_STATUS_PATH,
  LOGIN_WAIT_TIMEOUT_MS,
  LOGOUT_PATH,
  MAX_INPUT_TOKENS,
  MAX_OUTPUT_TOKENS,
  MAX_SSE_BUFFER_BYTES,
  MODELS_TOGGLE_PATH,
  PLUGIN_CORDIS_NAME,
  PLUGIN_PACKAGE_NAME,
  PLUGIN_SETTINGS_NS,
  QwenError,
  QwenErrorCode,
  REFRESH_PATH,
  REST_ENDPOINTS,
  ROUTE_PREFIX,
  SETTINGS_PATH,
  SITES,
  SITE_CN,
  SITE_IDS,
  SITE_INTL,
  STATUS_PATH,
  STATUS_POLL_INTERVAL_MS,
  SseParser,
  ToolCallIndexNormalizer,
  VPC_MARKER,
  allProviderIds,
  buildAuthUrl,
  buildCosyHeaders,
  buildInferBody,
  classifyUpstreamFailure,
  createGatewayTransport,
  createPkce,
  credentialFromPollPayload,
  decodeBody,
  decodeJwtPayload,
  defaultCredentialPath,
  defaultMachineIdPath,
  describeModel,
  encodeBody,
  extractAccountContext,
  extractData,
  formatBillingRate,
  formatModelDisplayName,
  getOrCreateMachineId,
  isKnownSite,
  isQwenError,
  isTlsCertError,
  isTokenExpired,
  isVpcEndpoint,
  looksEncoded,
  normalizeCredential,
  normalizeModelKey,
  normalizeSiteId,
  parseCatalogPayload,
  parseQwenWorkFrame,
  parseSiteId,
  parseUpstreamFailureText,
  parseUsage,
  pathForSite,
  pollDeviceToken,
  redactSecrets,
  resolveGatewayEndpoint,
  resolveSiteCredentialPath,
  signedPath,
  siteFromRequestUrl,
  siteIdOfProvider,
  siteOf,
  startDeviceLogin
};
//# sourceMappingURL=index.js.map
