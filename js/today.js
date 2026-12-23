var STORAGE_KEY = "meigen-today-v1";
var KIND_KEY = "meigen-kind-v1";
var HISTORY_KEY = "meigen-seen-v1";
var memoryBag = {};
var memoryStorageApi = {
  getItem: function (key) {
    return Object.prototype.hasOwnProperty.call(memoryBag, key) ? memoryBag[key] : null;
  },
  setItem: function (key, value) {
    memoryBag[key] = String(value);
  }
};

function getJstDateIso(now) {
  var date = now || new Date();
  var parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  var y = "";
  var m = "";
  var d = "";
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].type === "year") y = parts[i].value;
    if (parts[i].type === "month") m = parts[i].value;
    if (parts[i].type === "day") d = parts[i].value;
  }
  return y + "-" + m + "-" + d;
}

function formatJstDateJa(iso) {
  var bits = iso.split("-");
  var y = Number(bits[0]);
  var m = Number(bits[1]);
  var d = Number(bits[2]);
  var weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  var weekday = weekdays[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return y + "年" + m + "月" + d + "日（" + weekday + "）";
}

function dayNumber(iso) {
  var bits = iso.split("-");
  var y = Number(bits[0]);
  var m = Number(bits[1]);
  var d = Number(bits[2]);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

function defaultQuoteIndex(iso, length) {
  var n = dayNumber(iso) % length;
  return n < 0 ? n + length : n;
}

function readStoredOverride(storage) {
  try {
    var raw;
    if (storage && typeof storage.getItem === "function") {
      raw = storage.getItem(STORAGE_KEY);
    } else if (typeof localStorage !== "undefined") {
      raw = localStorage.getItem(STORAGE_KEY);
    }
    if (!raw) return null;
    var data = JSON.parse(raw);
    if (!data || typeof data.date !== "string" || typeof data.id !== "string") {
      return null;
    }
    var source = data.source;
    if (source !== "stock" && source !== "net" && source !== "both") {
      source = "stock";
    }
    return { date: data.date, id: data.id, source: source };
  } catch (e) {
    return null;
  }
}

function writeStoredOverride(iso, id, storage, source) {
  if (source !== "stock" && source !== "net" && source !== "both") {
    source = "stock";
  }
  var payload = JSON.stringify({ date: iso, id: id, source: source });
  try {
    if (storage && typeof storage.setItem === "function") {
      storage.setItem(STORAGE_KEY, payload);
      return;
    }
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, payload);
    }
  } catch (e) {
    // Private mode or missing storage: today's redraw still works in memory via caller state.
  }
}

function readKindPicks(storage) {
  try {
    var raw;
    if (storage && typeof storage.getItem === "function") {
      raw = storage.getItem(KIND_KEY);
    } else if (typeof localStorage !== "undefined") {
      raw = localStorage.getItem(KIND_KEY);
    }
    if (!raw) return {};
    var data = JSON.parse(raw);
    if (!data || typeof data !== "object") return {};
    return data;
  } catch (e) {
    return {};
  }
}

function writeKindPick(iso, kind, id, storage, source) {
  if (kind === "quote") {
    writeStoredOverride(iso, id, storage, source);
    return;
  }
  if (
    kind !== "yojijukugo" &&
    kind !== "koji" &&
    kind !== "kotowaza" &&
    kind !== "kanyouku" &&
    kind !== "expression" &&
    kind !== "song" &&
    kind !== "all"
  ) {
    return;
  }
  if (source !== "stock" && source !== "net" && source !== "both") source = "stock";
  var all = readKindPicks(storage);
  all[kind + ":" + source] = { date: iso, id: id };
  var payload = JSON.stringify(all);
  try {
    if (storage && typeof storage.setItem === "function") {
      storage.setItem(KIND_KEY, payload);
      return;
    }
    if (typeof localStorage !== "undefined") localStorage.setItem(KIND_KEY, payload);
  } catch (e) {}
}

function kindPickOverride(kind, source, storage) {
  if (source !== "stock" && source !== "net" && source !== "both") source = "stock";
  var rec = readKindPicks(storage)[kind + ":" + source];
  if (!rec || typeof rec.date !== "string" || typeof rec.id !== "string") return null;
  return { date: rec.date, id: rec.id, source: source };
}

function quoteById(quotes, id) {
  for (var i = 0; i < quotes.length; i++) {
    if (quotes[i].id === id) return quotes[i];
  }
  return null;
}

function resolveHistoryStorage(storage) {
  if (storage && typeof storage.getItem === "function") return storage;
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.getItem(HISTORY_KEY);
      return localStorage;
    }
  } catch (e) {}
  return memoryStorageApi;
}

function emptyHistory() {
  return { ids: [], lastId: null };
}

function normalizeHistory(data) {
  var history = emptyHistory();
  if (!data || typeof data !== "object") return history;
  if (Array.isArray(data.ids)) {
    var seen = {};
    for (var i = 0; i < data.ids.length; i++) {
      var id = data.ids[i];
      if (typeof id !== "string" || !id || seen[id]) continue;
      seen[id] = true;
      history.ids.push(id);
    }
  }
  if (typeof data.lastId === "string" && data.lastId) history.lastId = data.lastId;
  return history;
}

function readRawHistory(store) {
  try {
    return { ok: true, raw: store.getItem(HISTORY_KEY) };
  } catch (e) {
    return { ok: false, raw: null };
  }
}

function parseHistoryRaw(raw) {
  if (!raw) return emptyHistory();
  try {
    return normalizeHistory(JSON.parse(raw));
  } catch (e) {
    return emptyHistory();
  }
}

function readSeenHistory(storage) {
  if (storage && typeof storage.getItem === "function") {
    var given = readRawHistory(storage);
    if (given.ok) return parseHistoryRaw(given.raw);
    return parseHistoryRaw(readRawHistory(memoryStorageApi).raw);
  }
  var store = resolveHistoryStorage(null);
  var primary = readRawHistory(store);
  if (primary.ok && primary.raw) return parseHistoryRaw(primary.raw);
  if (!primary.ok) return parseHistoryRaw(readRawHistory(memoryStorageApi).raw);
  return parseHistoryRaw(readRawHistory(memoryStorageApi).raw);
}

function writeSeenHistory(history, storage) {
  var payload = JSON.stringify(normalizeHistory(history));
  if (storage && typeof storage.setItem === "function") {
    try {
      storage.setItem(HISTORY_KEY, payload);
      return;
    } catch (e) {
      try {
        memoryStorageApi.setItem(HISTORY_KEY, payload);
      } catch (e2) {}
      return;
    }
  }
  var store = resolveHistoryStorage(null);
  try {
    store.setItem(HISTORY_KEY, payload);
  } catch (e3) {
    try {
      memoryStorageApi.setItem(HISTORY_KEY, payload);
    } catch (e4) {}
  }
}

function seenIdMap(history) {
  var map = {};
  var ids = (history && history.ids) || [];
  for (var i = 0; i < ids.length; i++) map[ids[i]] = true;
  return map;
}

function poolIdMap(items) {
  var map = {};
  for (var i = 0; i < items.length; i++) {
    if (items[i] && items[i].id) map[items[i].id] = true;
  }
  return map;
}

function unseenFromPool(items, seenMap) {
  var out = [];
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    if (!item || !item.id || seenMap[item.id]) continue;
    out.push(item);
  }
  return out;
}

function markSeen(id, storage) {
  if (!id) return readSeenHistory(storage);
  var history = readSeenHistory(storage);
  if (history.ids.indexOf(id) === -1) history.ids.push(id);
  history.lastId = id;
  writeSeenHistory(history, storage);
  return history;
}

function resetSeenForPool(items, storage) {
  var history = readSeenHistory(storage);
  var poolIds = poolIdMap(items || []);
  var kept = [];
  for (var i = 0; i < history.ids.length; i++) {
    if (!poolIds[history.ids[i]]) kept.push(history.ids[i]);
  }
  history.ids = kept;
  writeSeenHistory(history, storage);
  return history;
}

function pickFromCandidates(candidates, excludeId, rand) {
  var roll = rand || Math.random;
  if (!candidates || candidates.length === 0) return null;
  var others = [];
  for (var i = 0; i < candidates.length; i++) {
    if (candidates[i].id !== excludeId) others.push(candidates[i]);
  }
  var pool = others.length ? others : candidates;
  return pool[Math.floor(roll() * pool.length)];
}

function pickUnseen(items, excludeId, rand, storage) {
  if (!items || items.length === 0) return null;
  var history = readSeenHistory(storage);
  var seenMap = seenIdMap(history);
  var candidates = unseenFromPool(items, seenMap);
  if (!candidates.length) {
    history = resetSeenForPool(items, storage);
    candidates = items.slice();
  }
  var lastId = excludeId || history.lastId;
  return pickFromCandidates(candidates, lastId, rand);
}

function quoteForToday(quotes, iso, override, source, rand, storage) {
  source = source || "stock";
  if (!quotes || quotes.length === 0) return null;
  if (override && override.date === iso) {
    var overrideSource = override.source || "stock";
    if (overrideSource === source) {
      var found = quoteById(quotes, override.id);
      if (found) return found;
    }
  }
  var excludeId = override && override.id;
  return pickUnseen(quotes, excludeId, rand, storage);
}

function pickReplacement(quotes, currentId, rand) {
  var roll = rand || Math.random;
  if (!quotes || quotes.length === 0) return null;
  var others = [];
  for (var i = 0; i < quotes.length; i++) {
    if (quotes[i].id !== currentId) others.push(quotes[i]);
  }
  if (others.length === 0) return quotes[0];
  return others[Math.floor(roll() * others.length)];
}

function xWeightedLength(text) {
  var n = 0;
  var s = String(text || "");
  for (var i = 0; i < s.length; i++) {
    n += s.charCodeAt(i) <= 0x7f ? 1 : 2;
  }
  return n;
}

function composeWordPost(item) {
  var head = String((item && item.text) || "") + "（" + String((item && item.reading) || "") + "）";
  var meaning = String((item && item.meaning) || "");
  var origin = item && item.origin ? "由来：" + item.origin : "";
  function pack(body, note) {
    return head + "\n" + body + (note ? "\n" + note : "");
  }
  if (xWeightedLength(pack(meaning, origin)) <= 280) return pack(meaning, origin);
  if (xWeightedLength(pack(meaning, "")) <= 280) return pack(meaning, "");
  var trimmed = meaning;
  while (trimmed.length && xWeightedLength(pack(trimmed + "…", "")) > 280) {
    trimmed = trimmed.slice(0, -1);
  }
  return pack(trimmed + "…", "");
}

function isSongPost(quote) {
  var kind = quote && quote.kind;
  return (
    kind === "shi" ||
    kind === "waka" ||
    kind === "haiku" ||
    kind === "kanshi" ||
    kind === "sekai"
  );
}

function composeSongPost(item) {
  var text = String((item && item.text) || "").replace(/\r\n/g, "\n").trim();
  var yomi = String((item && item.yomikudashi) || "").replace(/\r\n/g, "\n").trim();
  var translation = String((item && item.translation) || "").replace(/\r\n/g, "\n").trim();
  var gloss = yomi || (translation ? "訳\n" + translation : "");
  var speaker = (item && item.speaker) || "";
  var source = (item && item.source) || "";
  var credit = speaker;
  if (source) credit = credit ? credit + " " + source : source;
  var suffix = credit ? "\n—— " + credit : "";
  function pack(body) {
    return body + suffix;
  }
  var withYomi = gloss ? text + "\n" + gloss : text;
  if (xWeightedLength(pack(withYomi)) <= 280) return pack(withYomi);
  if (xWeightedLength(pack(text)) <= 280) return pack(text);
  var trimmed = text;
  while (trimmed.length && xWeightedLength(pack(trimmed.replace(/\s+$/g, "") + "…")) > 280) {
    trimmed = trimmed.slice(0, -1);
  }
  return pack(trimmed.replace(/\s+$/g, "") + "…");
}

function isExpressionPost(quote) {
  var kind = quote && quote.kind;
  return (
    (kind === "yojijukugo" ||
      kind === "koji" ||
      kind === "kotowaza" ||
      kind === "kanyouku") &&
    quote.reading &&
    quote.meaning
  );
}

function composeXPost(quote) {
  if (isSongPost(quote)) {
    return composeSongPost(quote);
  }
  if (isExpressionPost(quote)) {
    return composeWordPost(quote);
  }
  var speaker = (quote && quote.speaker) || "";
  var text = (quote && quote.text) || "";
  var suffix = "\n—— " + speaker;
  function pack(body) {
    return "「" + body + "」" + suffix;
  }
  if (xWeightedLength(pack(text)) <= 280) return pack(text);
  var trimmed = text;
  while (trimmed.length && xWeightedLength(pack(trimmed + "…")) > 280) {
    trimmed = trimmed.slice(0, -1);
  }
  return pack(trimmed + "…");
}

function xIntentUrl(quote) {
  return (
    "https://x.com/intent/tweet?text=" + encodeURIComponent(composeXPost(quote))
  );
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    STORAGE_KEY: STORAGE_KEY,
    HISTORY_KEY: HISTORY_KEY,
    getJstDateIso: getJstDateIso,
    formatJstDateJa: formatJstDateJa,
    dayNumber: dayNumber,
    defaultQuoteIndex: defaultQuoteIndex,
    readStoredOverride: readStoredOverride,
    writeStoredOverride: writeStoredOverride,
    readKindPicks: readKindPicks,
    writeKindPick: writeKindPick,
    kindPickOverride: kindPickOverride,
    quoteById: quoteById,
    quoteForToday: quoteForToday,
    pickReplacement: pickReplacement,
    readSeenHistory: readSeenHistory,
    writeSeenHistory: writeSeenHistory,
    markSeen: markSeen,
    resetSeenForPool: resetSeenForPool,
    pickUnseen: pickUnseen,
    composeXPost: composeXPost,
    xIntentUrl: xIntentUrl
  };
}
