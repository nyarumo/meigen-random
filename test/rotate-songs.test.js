const assert = require("assert");
const fs = require("fs");
const path = require("path");
const {
  FIRST_ROTATION_YM,
  TARGET_TOTAL,
  KIND_TARGETS,
  KIND_REPLACE,
  KINDS,
  parseYearMonth,
  monthsSinceFirst,
  assertPoolIntegrity,
  countByKind,
  rotateSongs,
  overlapStats,
  bumpServiceWorkerCache,
  validateSongSchema,
  renderSongsFile
} = require("../scripts/rotate-songs.js");
const { SONGS_POOL } = require("../js/songs-pool.js");
const { SONGS } = require("../js/songs.js");

const root = path.join(__dirname, "..");

assert.strictEqual(FIRST_ROTATION_YM, "2027-01");
assert.strictEqual(monthsSinceFirst("2027-01"), 0);
assert.strictEqual(monthsSinceFirst("2027-02"), 1);
assert.strictEqual(monthsSinceFirst("2026-12"), -1);
parseYearMonth("2027-01");
assert.throws(function () {
  parseYearMonth("2027-13");
});

const poolCounts = assertPoolIntegrity(SONGS_POOL);
console.log(
  "pool — " +
    poolCounts.shi +
    " shi, " +
    poolCounts.waka +
    " waka, " +
    poolCounts.haiku +
    " haiku, " +
    poolCounts.kanshi +
    " kanshi, " +
    poolCounts.sekai +
    " sekai (total " +
    SONGS_POOL.length +
    ")"
);

KINDS.forEach(function (kind) {
  assert.ok(
    poolCounts[kind] >= KIND_TARGETS[kind] * 2,
    kind + " pool too small for multi-month rotation"
  );
});

SONGS.forEach(function (item) {
  assert.ok(
    SONGS_POOL.some(function (p) {
      return p.id === item.id;
    }),
    "active song missing from pool: " + item.id
  );
});

const replaceTotal = KINDS.reduce(function (sum, kind) {
  return sum + KIND_REPLACE[kind];
}, 0);
assert.strictEqual(replaceTotal, 34);
assert.strictEqual(TARGET_TOTAL, 67);

function assertActiveSet(songs, label) {
  assert.strictEqual(songs.length, TARGET_TOTAL, label + " size");
  const ids = new Set();
  const texts = new Set();
  const langs = new Set();
  songs.forEach(function (item) {
    validateSongSchema(item, label);
    assert.ok(!ids.has(item.id), label + " dup id " + item.id);
    ids.add(item.id);
    assert.ok(!texts.has(item.text), label + " dup text " + item.id);
    texts.add(item.text);
    if (item.kind === "sekai") {
      assert.ok(!langs.has(item.lang), label + " dup lang " + item.lang);
      langs.add(item.lang);
    }
  });
  const counts = countByKind(songs);
  KINDS.forEach(function (kind) {
    assert.strictEqual(counts[kind], KIND_TARGETS[kind], label + " " + kind);
  });
}

assertActiveSet(SONGS, "current songs.js");

let previous = SONGS;
const months = [
  "2027-01",
  "2027-02",
  "2027-03",
  "2027-04",
  "2027-05",
  "2027-06"
];
const snapshots = [];
months.forEach(function (ym) {
  const next = rotateSongs(SONGS_POOL, previous, ym);
  assertActiveSet(next, ym);
  const stats = overlapStats(previous, next);
  assert.ok(
    stats.replaced >= 30 && stats.replaced <= 40,
    ym + " replaced " + stats.replaced + " (want ~34)"
  );
  assert.ok(
    stats.kept >= 27 && stats.kept <= 37,
    ym + " kept " + stats.kept + " (want ~33)"
  );
  // Deterministic: same inputs => same ids
  const again = rotateSongs(SONGS_POOL, previous, ym);
  assert.deepStrictEqual(
    again.map(function (item) {
      return item.id;
    }),
    next.map(function (item) {
      return item.id;
    })
  );
  snapshots.push({
    ym: ym,
    ids: next.map(function (item) {
      return item.id;
    }),
    stats: stats
  });
  previous = next;
});

assert.notDeepStrictEqual(snapshots[0].ids, snapshots[1].ids);
assert.strictEqual(snapshots[0].stats.replaced, 34);

 // Kind balance stays within 0 of target (exact).
snapshots.forEach(function (snap) {
  const set = new Set(snap.ids);
  assert.strictEqual(set.size, TARGET_TOTAL);
});

const rendered = renderSongsFile(SONGS.slice(0, 3).concat(SONGS.slice(3)));
assert.ok(rendered.indexOf("var SONGS = [") !== -1);
assert.ok(rendered.indexOf("module.exports") !== -1);

const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const bumped = bumpServiceWorkerCache(sw);
assert.ok(/meigen-shell-v\d+/.test(bumped.source));
assert.notStrictEqual(bumped.source, sw);
assert.ok(bumped.version >= 8);

const workflow = fs.readFileSync(
  path.join(root, ".github/workflows/rotate-songs.yml"),
  "utf8"
);
assert.ok(workflow.indexOf("0 16 * * *") !== -1);
assert.ok(workflow.indexOf("workflow_dispatch") !== -1);
assert.ok(workflow.indexOf("rotate-songs.js") !== -1);
assert.ok(workflow.indexOf("contents: write") !== -1);

 // Rough horizon: with >=2x pool and half replacement, a full return of the
 // initial active set should take several months. Measure first repeat of the
 // exact 2027-01 id set.
let firstExactRepeat = null;
previous = SONGS;
const startIds = snapshots[0].ids.join(",");
for (let i = 0; i < 24; i++) {
  const y = 2027 + Math.floor(i / 12);
  const m = (i % 12) + 1;
  const ym = y + "-" + String(m).padStart(2, "0");
  const next = rotateSongs(SONGS_POOL, previous, ym);
  const key = next
    .map(function (item) {
      return item.id;
    })
    .join(",");
  if (i > 0 && key === startIds) {
    firstExactRepeat = i;
    break;
  }
  previous = next;
}
assert.ok(
  firstExactRepeat === null || firstExactRepeat >= 4,
  "exact active set should not repeat within 4 months (got " + firstExactRepeat + ")"
);

console.log(
  "ok — rotation keeps kind balance, replaces ~half, pool supports multi-month use" +
    (firstExactRepeat == null
      ? " (no exact set repeat within 24 months)"
      : " (exact set repeats at month index " + firstExactRepeat + ")")
);
