const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { QUOTES } = require("../js/quotes.js");
const { YOJIJUKUGO } = require("../js/yojijukugo.js");
const { KOJISEIGO } = require("../js/kojiseigo.js");
const { KOTOWAZA } = require("../js/kotowaza.js");
const { KANYOUKU } = require("../js/kanyouku.js");
const { SONGS } = require("../js/songs.js");
const {
  writeKindPick,
  kindPickOverride,
  composeXPost,
  xIntentUrl
} = require("../js/today.js");
const { poolForKind } = require("../js/words-net.js");

const KINDS = ["shi", "waka", "haiku", "kanshi", "sekai"];
const root = path.join(__dirname, "..");

function memoryStorage() {
  const data = {};
  return {
    getItem: function (key) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem: function (key, value) {
      data[key] = String(value);
    }
  };
}

function xWeightedOk(s) {
  var n = 0;
  for (var i = 0; i < s.length; i++) n += s.charCodeAt(i) <= 0x7f ? 1 : 2;
  return n <= 280;
}

const counts = { shi: 0, waka: 0, haiku: 0, kanshi: 0, sekai: 0 };
const ids = {};
const texts = {};
SONGS.forEach(function (item) {
  assert.ok(KINDS.indexOf(item.kind) !== -1, "kind " + item.id);
  counts[item.kind] += 1;
  assert.ok(item.id && /^[a-z0-9-]+$/.test(item.id), "ascii id " + item.id);
  assert.ok(!ids[item.id], "dup id " + item.id);
  ids[item.id] = true;
  assert.ok(item.text && item.text.length >= 8, "text " + item.id);
  assert.ok(!texts[item.text], "dup text " + item.id);
  texts[item.text] = true;
  assert.ok(item.speaker, "speaker " + item.id);
  assert.ok(item.source && item.source.indexOf("『") !== -1, "source " + item.id);
  if (item.kind === "kanshi") {
    assert.ok(item.yomikudashi && item.yomikudashi.length >= 8, "yomikudashi " + item.id);
    assert.ok(!/[ぁ-ん]/.test(item.text), "original has no kana " + item.id);
    assert.ok(/[ぁ-ん]/.test(item.yomikudashi), "yomikudashi is Japanese " + item.id);
    assert.ok(!item.translation, "translation is for world poems " + item.id);
  } else if (item.kind === "sekai") {
    assert.ok(item.lang, "lang " + item.id);
    assert.ok(item.translation && item.translation.length >= 8, "translation " + item.id);
    assert.ok(/[ぁ-ん]/.test(item.translation), "translation is Japanese " + item.id);
    assert.ok(!item.yomikudashi, "sekai uses translation " + item.id);
  } else {
    assert.ok(/[ぁ-んァ-ン]/.test(item.text), "japanese text " + item.id);
    assert.ok(!item.yomikudashi, "yomikudashi only on kanshi " + item.id);
    assert.ok(!item.translation, "translation only on sekai " + item.id);
  }
});

KINDS.forEach(function (kind) {
  assert.ok(counts[kind] >= 10, kind + " has " + counts[kind]);
});
assert.strictEqual(new Set(Object.keys(ids)).size, SONGS.length);

const quoteIds = {};
QUOTES.forEach(function (q) {
  quoteIds[q.id] = true;
});
YOJIJUKUGO.concat(KOJISEIGO, KOTOWAZA, KANYOUKU).forEach(function (item) {
  quoteIds[item.id] = true;
});
SONGS.forEach(function (item) {
  assert.ok(!quoteIds[item.id], "id collides " + item.id);
});

const stock = {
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
assert.strictEqual(poolForKind("song", "stock", stock, emptyNet).length, SONGS.length);
assert.strictEqual(poolForKind("song", "net", stock, emptyNet).length, SONGS.length);
assert.strictEqual(poolForKind("song", "both", stock, emptyNet).length, SONGS.length);
assert.ok(
  poolForKind("song", "net", stock, emptyNet).every(function (item) {
    return KINDS.indexOf(item.kind) !== -1;
  })
);
assert.strictEqual(
  poolForKind("all", "stock", stock, emptyNet).length,
  QUOTES.length +
    YOJIJUKUGO.length +
    KOJISEIGO.length +
    KOTOWAZA.length +
    KANYOUKU.length +
    SONGS.length
);
assert.strictEqual(
  poolForKind("all", "net", stock, emptyNet).length,
  0
);
assert.ok(
  poolForKind("all", "both", stock, emptyNet).some(function (item) {
    return item.kind === "haiku";
  })
);
assert.ok(
  poolForKind("expression", "stock", stock, emptyNet).every(function (item) {
    return KINDS.indexOf(item.kind) === -1;
  })
);

const haiku = SONGS.filter(function (item) {
  return item.kind === "haiku";
})[0];
const haikuPost = composeXPost(haiku);
assert.ok(haikuPost.indexOf(haiku.text) !== -1);
assert.ok(haikuPost.indexOf(haiku.speaker) !== -1);
assert.ok(haikuPost.indexOf("「") === -1);
assert.ok(xWeightedOk(haikuPost));
assert.ok(xIntentUrl(haiku).indexOf("https://x.com/intent/tweet?text=") === 0);

const kanshi = SONGS.filter(function (item) {
  return item.id === "song-kanshi-libai-jingye";
})[0];
const kanshiPost = composeXPost(kanshi);
assert.ok(kanshiPost.indexOf("床前看月光") !== -1);
assert.ok(kanshiPost.indexOf("床前月光を看る") !== -1);
assert.ok(kanshiPost.indexOf("李白") !== -1);
assert.ok(xWeightedOk(kanshiPost));

const longPoem = SONGS.filter(function (item) {
  return item.id === "song-shi-kenji-ame";
})[0];
const longPost = composeXPost(longPoem);
assert.ok(longPost.indexOf("雨ニモマケズ") === 0);
assert.ok(xWeightedOk(longPost));
assert.ok(longPost.indexOf("宮沢賢治") !== -1);

const world = SONGS.filter(function (item) {
  return item.id === "song-sekai-goethe-nachtlied";
})[0];
const worldPost = composeXPost(world);
assert.ok(worldPost.indexOf("Ueber allen Gipfeln") !== -1);
assert.ok(worldPost.indexOf("ゲーテ") !== -1);
assert.ok(worldPost.indexOf("「") === -1);
assert.ok(xWeightedOk(worldPost));
SONGS.filter(function (item) {
  return item.kind === "sekai";
}).forEach(function (item) {
  var post = composeXPost(item);
  assert.ok(xWeightedOk(post), "x length " + item.id);
  assert.ok(post.indexOf(item.speaker) !== -1, "x speaker " + item.id);
  assert.ok(post.indexOf(item.text.slice(0, 12)) !== -1, "x opening " + item.id);
});

const storage = memoryStorage();
writeKindPick("2026-12-10", "song", haiku.id, storage, "stock");
assert.strictEqual(kindPickOverride("song", "stock", storage).id, haiku.id);
assert.strictEqual(kindPickOverride("song", "both", storage), null);

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
assert.ok(html.indexOf('data-kind="song"') !== -1);
assert.ok(html.indexOf(">歌<") !== -1);
assert.ok(html.indexOf("名言・格言") !== -1);
assert.ok(html.indexOf("慣用表現") !== -1);
assert.ok(html.indexOf("両方") !== -1);
assert.ok(html.indexOf("Xに投稿") !== -1);
assert.ok(html.indexOf("js/songs.js") !== -1);
assert.ok(app.indexOf("今日の歌") !== -1);
assert.ok(app.indexOf("別の歌") !== -1);
assert.ok(app.indexOf("別の名言") !== -1);
assert.ok(app.indexOf("別の慣用表現") !== -1);
assert.ok(app.indexOf("今日の名言・格言") !== -1);
assert.ok(app.indexOf("今日の慣用表現") !== -1);
assert.ok(app.indexOf("世界の詩") !== -1);
assert.ok(app.indexOf("is-translation") !== -1);
assert.ok(/meigen-shell-v\d+/.test(sw), "service worker cache name");
assert.ok(sw.indexOf("./js/songs.js") !== -1);

console.log(
  "ok — " +
    counts.shi +
    " shi, " +
    counts.waka +
    " waka, " +
    counts.haiku +
    " haiku, " +
    counts.kanshi +
    " kanshi, " +
    counts.sekai +
    " sekai"
);
