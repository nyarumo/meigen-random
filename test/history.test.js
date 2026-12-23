const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { QUOTES } = require("../js/quotes.js");
const { YOJIJUKUGO } = require("../js/yojijukugo.js");
const { KOJISEIGO } = require("../js/kojiseigo.js");
const { KOTOWAZA } = require("../js/kotowaza.js");
const { KANYOUKU } = require("../js/kanyouku.js");
const { SONGS } = require("../js/songs.js");
const { poolForKind } = require("../js/words-net.js");
const {
  HISTORY_KEY,
  readSeenHistory,
  markSeen,
  pickUnseen,
  quoteForToday,
  writeStoredOverride,
  readStoredOverride
} = require("../js/today.js");

const root = path.join(__dirname, "..");

function memoryStorage(initial) {
  const data = Object.assign({}, initial);
  return {
    getItem: function (key) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem: function (key, value) {
      data[key] = String(value);
    },
    _data: data
  };
}

function brokenStorage() {
  return {
    getItem: function () {
      throw new Error("storage-denied");
    },
    setItem: function () {
      throw new Error("storage-denied");
    }
  };
}

function take(pool, storage, rand) {
  const history = readSeenHistory(storage);
  const item = pickUnseen(pool, history.lastId, rand, storage);
  assert.ok(item && item.id, "pick returns an item");
  markSeen(item.id, storage);
  return item;
}

function cycleUnique(pool, storage, label) {
  const seen = [];
  const ids = {};
  for (let i = 0; i < pool.length; i++) {
    const item = take(pool, storage, function () {
      return 0;
    });
    assert.ok(!ids[item.id], label + " repeated before full cycle: " + item.id);
    ids[item.id] = true;
    seen.push(item.id);
  }
  assert.strictEqual(seen.length, pool.length, label + " showed every candidate");
  pool.forEach(function (item) {
    assert.ok(ids[item.id], label + " missed " + item.id);
  });
  return seen;
}

const quotePool = QUOTES.slice(0, 8);
const expressionPool = YOJIJUKUGO.slice(0, 3)
  .concat(KOJISEIGO.slice(0, 3))
  .concat(KOTOWAZA.slice(0, 3))
  .concat(KANYOUKU.slice(0, 3));
const songPool = SONGS.slice(0, 8);
const stockLists = {
  quote: QUOTES,
  yojijukugo: YOJIJUKUGO,
  koji: KOJISEIGO,
  kotowaza: KOTOWAZA,
  kanyouku: KANYOUKU,
  song: SONGS
};
const emptyNet = {
  quote: [],
  yojijukugo: [],
  koji: [],
  kotowaza: [],
  kanyouku: []
};
const netQuotes = QUOTES.slice(0, 5).map(function (item, index) {
  return {
    id: "net-quote-" + index,
    text: item.text,
    speaker: item.speaker,
    source: item.source,
    kind: "quote"
  };
});
const bothQuotePool = poolForKind("quote", "both", stockLists, {
  quote: netQuotes,
  yojijukugo: [],
  koji: [],
  kotowaza: [],
  kanyouku: []
});
const allStockPool = poolForKind("all", "stock", stockLists, emptyNet);

assert.ok(bothQuotePool.length > QUOTES.length, "both pool includes net quotes");
assert.ok(allStockPool.length > QUOTES.length, "all pool mixes categories");

const quoteStorage = memoryStorage();
cycleUnique(quotePool, quoteStorage, "名言・格言");

const expressionStorage = memoryStorage();
cycleUnique(expressionPool, expressionStorage, "慣用表現");

const songStorage = memoryStorage();
cycleUnique(songPool, songStorage, "歌");

const allStorage = memoryStorage();
const allSample = allStockPool.slice(0, 12);
cycleUnique(allSample, allStorage, "すべて");

const netStorage = memoryStorage();
cycleUnique(netQuotes, netStorage, "ネット");

const bothStorage = memoryStorage();
cycleUnique(bothQuotePool.slice(0, 10), bothStorage, "両方");

const persistStorage = memoryStorage();
const firstRound = [];
for (let i = 0; i < 4; i++) {
  firstRound.push(
    take(quotePool, persistStorage, function () {
      return 0.2;
    }).id
  );
}
const reloaded = memoryStorage(persistStorage._data);
assert.deepStrictEqual(
  readSeenHistory(reloaded).ids,
  firstRound,
  "reload keeps previously shown ids"
);
const afterReload = take(quotePool, reloaded, function () {
  return 0;
});
assert.ok(
  firstRound.indexOf(afterReload.id) === -1,
  "after reload the next pick is still unseen"
);

const resetStorage = memoryStorage();
const shown = cycleUnique(quotePool, resetStorage, "reset pool");
const lastId = shown[shown.length - 1];
const afterReset = take(quotePool, resetStorage, function () {
  return 0;
});
assert.notStrictEqual(
  afterReset.id,
  lastId,
  "full cycle reset does not immediately repeat the last item"
);
assert.ok(
  quotePool.some(function (item) {
    return item.id === afterReset.id;
  }),
  "reset still returns a pool item"
);
const historyAfterReset = readSeenHistory(resetStorage);
assert.deepStrictEqual(
  historyAfterReset.ids,
  [afterReset.id],
  "reset starts a new cycle with only the newly shown item"
);

const dayStorage = memoryStorage();
const dayA = quoteForToday(quotePool, "2026-09-14", null, "stock", function () {
  return 0;
}, dayStorage);
markSeen(dayA.id, dayStorage);
writeStoredOverride("2026-09-14", dayA.id, dayStorage, "stock");
const sameDay = quoteForToday(
  quotePool,
  "2026-09-14",
  readStoredOverride(dayStorage),
  "stock",
  function () {
    return 0.9;
  },
  dayStorage
);
assert.strictEqual(sameDay.id, dayA.id, "same day reload keeps today's item");

const laterIds = [dayA.id];
for (let i = 0; i < 3; i++) {
  laterIds.push(
    take(quotePool, dayStorage, function () {
      return 0.4;
    }).id
  );
}
const nextDay = quoteForToday(
  quotePool,
  "2026-09-15",
  readStoredOverride(dayStorage),
  "stock",
  function () {
    return 0;
  },
  dayStorage
);
assert.ok(
  laterIds.indexOf(nextDay.id) === -1,
  "opening on a later day prefers an unseen item"
);

const fallback = brokenStorage();
const fallbackFirst = take(quotePool, fallback, function () {
  return 0;
});
const fallbackSecond = take(quotePool, fallback, function () {
  return 0;
});
assert.notStrictEqual(
  fallbackFirst.id,
  fallbackSecond.id,
  "memory fallback still avoids repeats when storage throws"
);

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
assert.ok(html.indexOf(">すべて<") !== -1);
assert.ok(html.indexOf("名言・格言") !== -1);
assert.ok(html.indexOf("慣用表現") !== -1);
assert.ok(html.indexOf(">歌<") !== -1);
assert.ok(html.indexOf("ストック") !== -1);
assert.ok(html.indexOf("ネット") !== -1);
assert.ok(html.indexOf("両方") !== -1);
assert.ok(html.indexOf("Xに投稿") !== -1);
assert.ok(app.indexOf("別のもの") !== -1);
assert.ok(app.indexOf("別の名言") !== -1);
assert.ok(app.indexOf("別の慣用表現") !== -1);
assert.ok(app.indexOf("別の歌") !== -1);
assert.ok(app.indexOf("pickUnseen") !== -1);
assert.ok(app.indexOf("markSeen") !== -1);
assert.ok(sw.indexOf('meigen-shell-v9') !== -1);
assert.ok(HISTORY_KEY);

console.log("ok — unseen history");
