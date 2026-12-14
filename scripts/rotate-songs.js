#!/usr/bin/env node
"use strict";

/**
 * 歌カテゴリの月次ローテーション。
 * - アクティブ集合は常に 67 首（kind 内訳固定）
 * - 毎月およそ半分（34 首）を入れ替え、残りを据え置き
 * - 月（JST の YYYY-MM）と直前のアクティブ集合から決定的に選ぶ
 * - 初回スケジュール: 2027-01-01 01:00 JST（UTC では前日 16:00）
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const POOL_PATH = path.join(ROOT, "js", "songs-pool.js");
const SONGS_PATH = path.join(ROOT, "js", "songs.js");
const SW_PATH = path.join(ROOT, "sw.js");

const FIRST_ROTATION_YM = "2027-01";
const TARGET_TOTAL = 67;
const KIND_TARGETS = {
  waka: 16,
  haiku: 14,
  sekai: 13,
  shi: 12,
  kanshi: 12
};
const KIND_REPLACE = {
  waka: 8,
  haiku: 7,
  sekai: 7,
  shi: 6,
  kanshi: 6
};
const KINDS = Object.keys(KIND_TARGETS);

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleCopy(arr, rng) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function parseYearMonth(ym) {
  const m = /^(\d{4})-(\d{2})$/.exec(String(ym || ""));
  if (!m) throw new Error("year_month must be YYYY-MM, got: " + ym);
  const year = Number(m[1]);
  const month = Number(m[2]);
  if (month < 1 || month > 12) throw new Error("invalid month: " + ym);
  return { year: year, month: month, ym: m[1] + "-" + m[2] };
}

function jstNowParts(date) {
  const d = date || new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hour12: false
  }).formatToParts(d);
  const get = function (type) {
    return parts.find(function (p) {
      return p.type === type;
    }).value;
  };
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour: Number(get("hour"))
  };
}

function currentJstYearMonth(date) {
  const p = jstNowParts(date);
  return p.year + "-" + String(p.month).padStart(2, "0");
}

function isJstFirstDay(date) {
  return jstNowParts(date).day === 1;
}

function monthsSinceFirst(ym) {
  const a = parseYearMonth(FIRST_ROTATION_YM);
  const b = parseYearMonth(ym);
  return (b.year - a.year) * 12 + (b.month - a.month);
}

function loadPool() {
  const { SONGS_POOL } = require(POOL_PATH);
  if (!Array.isArray(SONGS_POOL) || SONGS_POOL.length < TARGET_TOTAL) {
    throw new Error("SONGS_POOL is missing or too small");
  }
  return SONGS_POOL;
}

function loadActiveSongs() {
  delete require.cache[require.resolve(SONGS_PATH)];
  const { SONGS } = require(SONGS_PATH);
  return SONGS;
}

function validateSongSchema(item, label) {
  const prefix = label || item.id || "?";
  if (!item || typeof item !== "object") throw new Error("invalid item " + prefix);
  if (!item.id || !/^[a-z0-9-]+$/.test(item.id)) throw new Error("bad id " + prefix);
  if (KINDS.indexOf(item.kind) === -1) throw new Error("bad kind " + prefix);
  if (!item.text || item.text.length < 8) throw new Error("bad text " + prefix);
  if (!item.speaker) throw new Error("bad speaker " + prefix);
  if (!item.source || item.source.indexOf("『") === -1) throw new Error("bad source " + prefix);
  if (item.kind === "kanshi") {
    if (!item.yomikudashi || item.yomikudashi.length < 8) throw new Error("yomikudashi " + prefix);
    if (/[ぁ-ん]/.test(item.text)) throw new Error("kanshi kana " + prefix);
    if (!/[ぁ-ん]/.test(item.yomikudashi)) throw new Error("yomikudashi ja " + prefix);
    if (item.translation) throw new Error("kanshi translation " + prefix);
  } else if (item.kind === "sekai") {
    if (!item.lang) throw new Error("lang " + prefix);
    if (!item.translation || item.translation.length < 8) throw new Error("translation " + prefix);
    if (!/[ぁ-ん]/.test(item.translation)) throw new Error("translation ja " + prefix);
    if (item.yomikudashi) throw new Error("sekai yomikudashi " + prefix);
  } else {
    if (!/[ぁ-んァ-ン]/.test(item.text)) throw new Error("ja text " + prefix);
    if (item.yomikudashi) throw new Error("extra yomikudashi " + prefix);
    if (item.translation) throw new Error("extra translation " + prefix);
  }
}

function assertPoolIntegrity(pool) {
  const ids = new Set();
  const texts = new Set();
  const byKind = { shi: 0, waka: 0, haiku: 0, kanshi: 0, sekai: 0 };
  pool.forEach(function (item) {
    validateSongSchema(item);
    if (ids.has(item.id)) throw new Error("dup pool id " + item.id);
    ids.add(item.id);
    if (texts.has(item.text)) throw new Error("dup pool text " + item.id);
    texts.add(item.text);
    byKind[item.kind] += 1;
  });
  KINDS.forEach(function (kind) {
    if (byKind[kind] < KIND_TARGETS[kind] * 2) {
      throw new Error(
        "pool " + kind + " needs >= " + KIND_TARGETS[kind] * 2 + ", has " + byKind[kind]
      );
    }
  });
  return byKind;
}

function countByKind(items) {
  const counts = { shi: 0, waka: 0, haiku: 0, kanshi: 0, sekai: 0 };
  items.forEach(function (item) {
    counts[item.kind] += 1;
  });
  return counts;
}

function rotateSongs(pool, previous, yearMonth) {
  parseYearMonth(yearMonth);
  assertPoolIntegrity(pool);
  const prev = Array.isArray(previous) ? previous : [];
  const prevById = new Map(prev.map(function (item) {
    return [item.id, item];
  }));
  const rng = mulberry32(hashString("meigen-songs|" + yearMonth));
  const next = [];

  KINDS.forEach(function (kind) {
    const target = KIND_TARGETS[kind];
    const replaceCount = KIND_REPLACE[kind];
    const keepCount = target - replaceCount;
    const poolKind = pool.filter(function (item) {
      return item.kind === kind;
    });
    const prevKind = prev.filter(function (item) {
      return item.kind === kind && poolKind.some(function (p) {
        return p.id === item.id;
      });
    });

    const kept = shuffleCopy(prevKind, rng).slice(0, Math.min(keepCount, prevKind.length));
    const keptIds = new Set(kept.map(function (item) {
      return item.id;
    }));
    const keptLangs = new Set(
      kept
        .filter(function (item) {
          return item.kind === "sekai";
        })
        .map(function (item) {
          return item.lang;
        })
    );

    let available = poolKind.filter(function (item) {
      if (keptIds.has(item.id)) return false;
      if (kind === "sekai" && keptLangs.has(item.lang)) return false;
      return true;
    });

    // Prefer songs that were not in the previous active set.
    const fresh = available.filter(function (item) {
      return !prevById.has(item.id);
    });
    const recycled = available.filter(function (item) {
      return prevById.has(item.id);
    });
    const ordered = shuffleCopy(fresh, rng).concat(shuffleCopy(recycled, rng));

    const incoming = [];
    ordered.forEach(function (item) {
      if (incoming.length >= replaceCount) return;
      if (kind === "sekai") {
        const usedLangs = new Set(keptLangs);
        incoming.forEach(function (x) {
          usedLangs.add(x.lang);
        });
        if (usedLangs.has(item.lang)) return;
      }
      incoming.push(item);
    });

    // Top up from remaining pool if previous set was short (bootstrap / data fix).
    if (kept.length + incoming.length < target) {
      const have = new Set(
        kept.concat(incoming).map(function (item) {
          return item.id;
        })
      );
      const usedLangs = new Set(
        kept.concat(incoming)
          .filter(function (item) {
            return item.kind === "sekai";
          })
          .map(function (item) {
            return item.lang;
          })
      );
      shuffleCopy(poolKind, rng).forEach(function (item) {
        if (kept.length + incoming.length >= target) return;
        if (have.has(item.id)) return;
        if (kind === "sekai" && usedLangs.has(item.lang)) return;
        incoming.push(item);
        have.add(item.id);
        if (kind === "sekai") usedLangs.add(item.lang);
      });
    }

    let selected = kept.concat(incoming);
    if (selected.length > target) selected = selected.slice(0, target);
    if (selected.length !== target) {
      throw new Error(
        "could not fill kind " + kind + ": got " + selected.length + " need " + target
      );
    }
    if (kind === "sekai") {
      const langs = selected.map(function (item) {
        return item.lang;
      });
      if (new Set(langs).size !== langs.length) {
        throw new Error("sekai languages not unique for " + yearMonth);
      }
    }
    next.push.apply(next, selected);
  });

  next.sort(function (a, b) {
    const ka = KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind);
    if (ka !== 0) return ka;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

  if (next.length !== TARGET_TOTAL) {
    throw new Error("active size " + next.length);
  }
  const counts = countByKind(next);
  KINDS.forEach(function (kind) {
    if (counts[kind] !== KIND_TARGETS[kind]) {
      throw new Error("count " + kind + "=" + counts[kind]);
    }
  });
  return next;
}

function overlapStats(previous, next) {
  const prevIds = new Set(
    (previous || []).map(function (item) {
      return item.id;
    })
  );
  let kept = 0;
  next.forEach(function (item) {
    if (prevIds.has(item.id)) kept += 1;
  });
  return {
    kept: kept,
    replaced: next.length - kept,
    total: next.length
  };
}

function formatSongLiteral(item) {
  const lines = ["  {"];
  lines.push('    id: "' + item.id + '",');
  lines.push('    kind: "' + item.kind + '",');
  if (item.kind === "sekai") {
    lines.push('    lang: ' + JSON.stringify(item.lang) + ",");
  }
  lines.push("    text: " + JSON.stringify(item.text) + ",");
  if (item.kind === "kanshi") {
    lines.push("    yomikudashi: " + JSON.stringify(item.yomikudashi) + ",");
  }
  if (item.kind === "sekai") {
    lines.push("    translation: " + JSON.stringify(item.translation) + ",");
  }
  lines.push("    speaker: " + JSON.stringify(item.speaker) + ",");
  lines.push("    source: " + JSON.stringify(item.source));
  lines.push("  }");
  return lines.join("\n");
}

function renderSongsFile(songs) {
  const header = [
    "// 歌。詩・和歌・俳句・漢詩・世界の詩。作者は没後長く、本文はパブリックドメインのもの。",
    "// kind は shi / waka / haiku / kanshi / sekai。",
    "// 漢詩は text が原文、yomikudashi が書き下し。",
    "// 世界の詩は text が原文、translation が訳（このファイルのための訳）、lang が表示用の言語。",
    "// ネット側の語彙はないので、出し方はストック固定（app.js が source を stock として覚える）。",
    "// このファイルは scripts/rotate-songs.js が月次で更新する（プールは js/songs-pool.js）。",
    "var SONGS = ["
  ].join("\n");
  const body = songs.map(formatSongLiteral).join(",\n");
  const footer = [
    "];",
    "",
    'if (typeof module !== "undefined" && module.exports) {',
    "  module.exports = { SONGS: SONGS };",
    "}",
    ""
  ].join("\n");
  return header + "\n" + body + "\n" + footer;
}

function bumpServiceWorkerCache(swSource) {
  const m = /var CACHE = "meigen-shell-v(\d+)";/.exec(swSource);
  if (!m) throw new Error("CACHE declaration not found in sw.js");
  const next = Number(m[1]) + 1;
  return {
    source: swSource.replace(
      /var CACHE = "meigen-shell-v\d+";/,
      'var CACHE = "meigen-shell-v' + next + '";'
    ),
    version: next
  };
}

function writeActiveSet(songs, options) {
  const opts = options || {};
  fs.writeFileSync(SONGS_PATH, renderSongsFile(songs), "utf8");
  let version = null;
  if (opts.bumpSw !== false) {
    const sw = fs.readFileSync(SW_PATH, "utf8");
    const bumped = bumpServiceWorkerCache(sw);
    fs.writeFileSync(SW_PATH, bumped.source, "utf8");
    version = bumped.version;
  }
  return { songsPath: SONGS_PATH, swVersion: version };
}

function parseArgs(argv) {
  const out = {
    yearMonth: null,
    dryRun: false,
    force: false,
    requireFirst: false,
    write: true
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") out.dryRun = true;
    else if (a === "--force") out.force = true;
    else if (a === "--require-jst-first") out.requireFirst = true;
    else if (a === "--no-write") out.write = false;
    else if (a === "--month") {
      out.yearMonth = argv[++i];
    } else if (a.startsWith("--month=")) {
      out.yearMonth = a.slice("--month=".length);
    } else if (a === "--help" || a === "-h") {
      out.help = true;
    } else {
      throw new Error("unknown arg: " + a);
    }
  }
  return out;
}

function main(argv) {
  const args = parseArgs(argv || process.argv);
  if (args.help) {
    console.log(
      [
        "Usage: node scripts/rotate-songs.js [--month YYYY-MM] [--dry-run] [--force] [--require-jst-first]",
        "  --month            target month in JST (default: current JST month)",
        "  --dry-run          print plan only",
        "  --require-jst-first exit 0 without writing unless today is the 1st in JST",
        "  --force            rotate even before " + FIRST_ROTATION_YM
      ].join("\n")
    );
    return { skipped: true, reason: "help" };
  }

  if (args.requireFirst && !isJstFirstDay()) {
    const p = jstNowParts();
    console.log(
      "skip: JST today is " +
        p.year +
        "-" +
        String(p.month).padStart(2, "0") +
        "-" +
        String(p.day).padStart(2, "0") +
        " (rotation runs on the 1st)"
    );
    return { skipped: true, reason: "not-first" };
  }

  const yearMonth = args.yearMonth || currentJstYearMonth();
  parseYearMonth(yearMonth);
  if (!args.force && monthsSinceFirst(yearMonth) < 0) {
    console.log(
      "skip: first scheduled rotation is " +
        FIRST_ROTATION_YM +
        " JST; pass --force to run anyway for " +
        yearMonth
    );
    return { skipped: true, reason: "before-first", yearMonth: yearMonth };
  }

  delete require.cache[require.resolve(POOL_PATH)];
  const pool = loadPool();
  const previous = loadActiveSongs();
  const next = rotateSongs(pool, previous, yearMonth);
  const stats = overlapStats(previous, next);
  const counts = countByKind(next);

  console.log(
    JSON.stringify(
      {
        yearMonth: yearMonth,
        monthIndex: monthsSinceFirst(yearMonth),
        kept: stats.kept,
        replaced: stats.replaced,
        counts: counts,
        firstRotation: FIRST_ROTATION_YM
      },
      null,
      2
    )
  );

  if (args.dryRun || !args.write) {
    return { skipped: false, dryRun: true, next: next, stats: stats, counts: counts, yearMonth: yearMonth };
  }

  const written = writeActiveSet(next, { bumpSw: true });
  console.log("wrote " + written.songsPath + " and bumped sw cache to v" + written.swVersion);
  return {
    skipped: false,
    dryRun: false,
    next: next,
    stats: stats,
    counts: counts,
    yearMonth: yearMonth,
    swVersion: written.swVersion
  };
}

module.exports = {
  FIRST_ROTATION_YM: FIRST_ROTATION_YM,
  TARGET_TOTAL: TARGET_TOTAL,
  KIND_TARGETS: KIND_TARGETS,
  KIND_REPLACE: KIND_REPLACE,
  KINDS: KINDS,
  hashString: hashString,
  mulberry32: mulberry32,
  parseYearMonth: parseYearMonth,
  currentJstYearMonth: currentJstYearMonth,
  isJstFirstDay: isJstFirstDay,
  monthsSinceFirst: monthsSinceFirst,
  jstNowParts: jstNowParts,
  validateSongSchema: validateSongSchema,
  assertPoolIntegrity: assertPoolIntegrity,
  countByKind: countByKind,
  rotateSongs: rotateSongs,
  overlapStats: overlapStats,
  renderSongsFile: renderSongsFile,
  bumpServiceWorkerCache: bumpServiceWorkerCache,
  writeActiveSet: writeActiveSet,
  main: main
};

if (require.main === module) {
  try {
    main(process.argv);
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    process.exit(1);
  }
}
