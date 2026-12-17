var SOURCE_KEY = "meigen-source-v1";
var NET_CACHE_KEY = "meigen-net-cache-v5";
var NET_CACHE_MS = 7 * 24 * 60 * 60 * 1000;
var NET_API =
  "https://ja.wikiquote.org/w/api.php?action=query&prop=revisions&rvslots=main&rvprop=content&format=json&origin=*&redirects=1";

var NET_PAGES = [
  "夏目漱石",
  "福澤諭吉",
  "宮沢賢治",
  "芥川龍之介",
  "松尾芭蕉",
  "鴨長明",
  "吉田兼好",
  "清少納言",
  "道元",
  "親鸞",
  "聖徳太子",
  "宮本武蔵",
  "坂本龍馬",
  "吉田松陰",
  "新渡戸稲造",
  "岡倉覚三",
  "与謝野晶子",
  "松下幸之助",
  "本田宗一郎",
  "渋沢栄一",
  "正岡子規",
  "太宰治",
  "中島敦",
  "石川啄木",
  "寺田寅彦",
  "貝原益軒",
  "二宮尊徳",
  "上杉鷹山",
  "安岡正篤",
  "柳生宗矩",
  "アルベルト・アインシュタイン",
  "孔子",
  "老子",
  "孟子",
  "荘子",
  "孫子",
  "ソクラテス",
  "アリストテレス",
  "プラトン",
  "ルキウス・アンナエウス・セネカ",
  "エピクテトス",
  "ホラティウス",
  "フランシス・ベーコン (哲学者)",
  "ミシェル・ド・モンテーニュ",
  "ラ・ロシュフコー",
  "ウィリアム・シェイクスピア",
  "ヨハン・ヴォルフガング・フォン・ゲーテ",
  "マハトマ・ガンジー",
  "ネルソン・マンデラ",
  "エイブラハム・リンカーン",
  "ウィンストン・チャーチル",
  "スティーブ・ジョブズ",
  "アイザック・ニュートン",
  "イマヌエル・カント",
  "オスカー・ワイルド",
  "マーク・トウェイン",
  "フリードリヒ・ニーチェ",
  "ブレーズ・パスカル",
  "ルネ・デカルト",
  "レフ・トルストイ",
  "ナポレオン・ボナパルト",
  "カール・マルクス",
  "フランツ・カフカ",
  "釈迦",
  "ヘレン・ケラー",
  "ベンジャミン・フランクリン",
  "フランクリン・デラノ・ルーズベルト",
  "アーネスト・ヘミングウェイ",
  "レオナルド・ダ・ヴィンチ",
  "マーティン・ルーサー・キング・ジュニア"
];

var SKIP_HEADING =
  /不確か|誤って|帰属|ではない|Attributed|Quotes about|外部リンク|脚注|関連項目|参考文献/;

function stripWiki(text) {
  var s = String(text || "");
  s = s.replace(/<ref\b[^>]*>[\s\S]*?<\/ref>/gi, "");
  s = s.replace(/<br\s*\/?>/gi, "");
  s = s.replace(/'''([^']+)'''/g, "$1");
  s = s.replace(/''([^']+)''/g, "$1");
  s = s.replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1");
  s = s.replace(/\{\{[^}]+\}\}/g, "");
  s = s.replace(/<[^>]+>/g, "");
  s = s.replace(/'{2,}/g, "");
  s = s.replace(/\[https?:\/\/[^\s\]]+[^\]]*\]/g, "");
  s = s.replace(/([\u3400-\u9fff]{1,4})\|([\u3400-\u9fff]{1,4})/g, "$1");
  return s.replace(/\s+/g, " ").trim();
}

function cjkCount(text) {
  var m = String(text).match(/[\u3040-\u30ff\u3400-\u9fff]/g);
  return m ? m.length : 0;
}

function isUsableNetQuote(text) {
  if (!text || text.length < 8 || text.length > 140) return false;
  if (/https?:\/\//i.test(text) || /wikipedia/i.test(text)) return false;
  if (/^出典[:：]/.test(text) || /ISBN/i.test(text)) return false;
  if (/掲載|出版社|大学出版|自筆原稿/.test(text)) return false;
  if (/より[。．です]*$/.test(text) || /において$/.test(text)) return false;
  if (/^『/.test(text) || /p\.\s*\d+/.test(text)) return false;
  if (/(冒頭|所収|補遺|辞世)/.test(text) && text.length < 50) return false;
  if (/をんで/.test(text)) return false;
  if (/[…\.]{2,}$/.test(text) && text.length < 24) return false;
  if (/同種の[諺格言]|類句|異訳|^[日英独仏中][：:]/.test(text)) return false;
  if (/^(これは|この言葉|次の|上記の)/.test(text)) return false;
  if (/といわれる[。．]?$|ともいわれる[。．]?$/.test(text) && text.length < 40) {
    return false;
  }
  var cjk = cjkCount(text);
  if (cjk < 4) return false;
  if (cjk / text.length < 0.2) return false;
  return true;
}

function kanaCount(text) {
  var m = String(text).match(/[\u3040-\u30ff]/g);
  return m ? m.length : 0;
}

function stripTrailingCitation(text) {
  var s = String(text || "").trim();
  var prev;
  var n;
  for (n = 0; n < 4; n++) {
    prev = s;
    s = s.replace(/\s*[（(][^（）()]{1,80}[）)]\s*$/, "").trim();
    s = s.replace(/\s*[-‐–—―]+\s*[^。！？!?．]{1,36}\s*$/, "").trim();
    s = s.replace(/[、，]+\s*$/, "").trim();
    if (s === prev) break;
  }
  return s;
}

function isMostlyLatinOrDigits(text) {
  var compact = String(text).replace(/\s/g, "");
  if (!compact) return true;
  var latin = (compact.match(/[A-Za-z0-9]/g) || []).length;
  if (cjkCount(text) < 4) return true;
  if (latin >= 8 && latin / compact.length >= 0.45) return true;
  return false;
}

function isBibliographicLine(text) {
  var s = String(text || "").trim();
  if (
    /旧蔵|文庫|所収|出典|ISBN|写本|底本|校本|諸本|伝本|刊記|奥書|巻頭|頭注|巻本|本系|系本/.test(
      s
    )
  ) {
    return true;
  }
  if (/版による|文庫版/.test(s)) return true;
  if (/による。?\s*$/.test(s) && s.length < 40) return true;
  if (/[本版](系)?[:：]/.test(s)) return true;
  var core = stripTrailingCitation(s);
  if (/[0-9０-９]+段\s*$/.test(s) && core === s) return true;
  if (/^.{0,18}段\s*$/.test(s) && kanaCount(s) < 3) return true;
  if (/の冒頭/.test(s) && s.length < 40) return true;
  if (/[0-9０-９]+\s*頁|p\.\s*\d+/i.test(s)) return true;
  if (/刊/.test(s) && /[0-9０-９]{3,4}\s*年|月刊|刊行|初刊|復刊/.test(s) && s.length < 80) {
    return true;
  }
  if (/^(初版|再版|改版|定本|流布本|古活字|刊本)/.test(s)) return true;
  return false;
}

function isColonLabel(text) {
  var match = /^([^。！？「『“\n]{1,30})[:：]/.exec(String(text || "").trim());
  if (!match) return false;
  var label = match[1].trim();
  return !!label && label.length <= 24;
}

function isTitleOnly(text) {
  var s = String(text || "").trim();
  if (/^『[^』]{1,40}』[。．.]?\s*$/.test(s)) return true;
  if (/^「[^」]{1,18}」[。．.]?\s*$/.test(s) && !/[、。！？]/.test(s)) return true;
  if (/^[「『][^」』]{1,40}[」』]\s*[（(]?[12][0-9]{3}\s*年/.test(s)) return true;
  if (/^[「『][^」』]{1,40}[」』]\s*[0-9０-９]{3,4}\s*年/.test(s)) return true;
  return false;
}

function hasSentenceEnding(text) {
  return /[。！？!?．]/.test(text);
}

function hasMeaningfulPredicate(text) {
  var s = stripTrailingCitation(text)
    .replace(/[」』”"。）)】\]]+$/g, "")
    .trim();
  if (
    /(です|ます|でした|ました|である|だ|ない|ません|ぬ|ず|べし|べからず|なかれ|けり|かな|哉|なり|たり|候ふ?|候う|さうらふ|そうろう|たし|たい|まい|だろう|でしょう|であろう|のだ|のである|如し|ごとし|なさい|ください|給へ|給え|たまへ|たまえ|けむ|らむ|まじ|せる|させる|ている|てる|にて|なす|なる|するな|なりけり|ける|まし|ませ|なん|らん|べらん|はん|さよ)$/.test(
      s
    )
  ) {
    return true;
  }
  if (s.length >= 12 && kanaCount(s) >= 4 && /[よぞわね]$/.test(s)) return true;
  if (
    /[いきぎしじちぢにびひみりうえ]る$|[きぎしちひびみりえとどさざな]す$|[あかがさたなはまやらわ]む$|ん$/.test(
      s
    )
  ) {
    return true;
  }
  return false;
}

function isLinkOrCitation(text) {
  var s = String(text || "");
  if (/https?:\/\/|wikipedia|ISBN/i.test(s)) return true;
  if (/^出典[:：]/.test(s)) return true;
  if (
    /による/.test(s) &&
    /より/.test(s) &&
    s.length < 90 &&
    !hasSentenceEnding(stripTrailingCitation(s))
  ) {
    return true;
  }
  if (
    /^[0-9０-９]{3,4}\s*年/.test(s) &&
    /演説|インタビュー|声明|談話|記事|出版/.test(s) &&
    s.length < 48
  ) {
    return true;
  }
  if (/[（(]\s*[12][0-9]{3}\s*年/.test(s) && s.length < 46 && !hasSentenceEnding(s)) {
    return true;
  }
  if (
    /第[0-9０-９一二三四五六七八九十]+章\s*$/.test(s) &&
    s.length < 48 &&
    !hasSentenceEnding(stripTrailingCitation(s))
  ) {
    return true;
  }
  var titles = s.match(/『[^』]+』/g) || [];
  if (titles.length === 1 && !hasSentenceEnding(s)) {
    var lead = s.replace(titles[0], "").replace(/[。．.\s]/g, "").trim();
    if (lead && !hasMeaningfulPredicate(lead) && !/[、。！？]/.test(lead) && lead.length < 40) {
      return true;
    }
  }
  return false;
}

function isSectionHeading(text) {
  var s = String(text || "").trim();
  if (/^(その他|現代語訳|注|解説|概要|参考文献|外部リンク|関連|目次)$/.test(s)) return true;
  if (/(ほど|について|に至る道|道のほど)$/.test(s) && !hasSentenceEnding(s)) return true;
  return false;
}

function isMostlyEnumeration(text) {
  var core = stripTrailingCitation(text);
  if (hasSentenceEnding(core) || hasMeaningfulPredicate(core)) return false;
  var commas = (core.match(/、/g) || []).length;
  if (/[:：]/.test(text) && commas >= 2) return true;
  if (commas >= 3 && kanaCount(core) < 8) return true;
  if (commas >= 6) return true;
  return false;
}

function isWrappedQuote(text) {
  if (isTitleOnly(text)) return false;
  var match = String(text).match(/[「『“"]([^」』”"]{12,})[」』”"]/);
  if (!match) return false;
  if (isBibliographicLine(match[1])) return false;
  return true;
}

function endsUnfinished(text) {
  var s = String(text || "").trim();
  if (/[てで]\s*[、，]\s*$/.test(s)) return true;
  if (/に\s*[、，]\s*$/.test(s) && !hasMeaningfulPredicate(s.replace(/[、，]+\s*$/, ""))) {
    return true;
  }
  return false;
}

function isLiteraryLine(text) {
  if (endsUnfinished(text)) return false;
  var s = stripTrailingCitation(text);
  if (s.length < 8 || s.length > 120) return false;
  if (/[A-Za-z0-9]/.test(s)) return false;
  if (/[:：]/.test(s)) return false;
  if (cjkCount(s) / s.length < 0.78) return false;
  if (isBibliographicLine(s) || isColonLabel(s)) return false;
  if (/(ほど|について|に至る)$/.test(s)) return false;
  if (/[^に]て$/.test(s) && s.length < 24) return false;
  var kana = kanaCount(s);
  if (kana === 0) {
    if (s.length > 24) return false;
    if (/[本版巻段蔵庫頁刊]/.test(s)) return false;
    return true;
  }
  if (kana < 2) return false;
  return true;
}

function isRealQuote(text) {
  var s = String(text || "").replace(/\s+/g, " ").trim();
  if (!s || s.length < 8 || s.length > 140) return false;
  if (isMostlyLatinOrDigits(s)) return false;
  if (isBibliographicLine(s)) return false;
  if (isColonLabel(s)) return false;
  if (isTitleOnly(s)) return false;
  if (isLinkOrCitation(s)) return false;
  if (isSectionHeading(s)) return false;
  if (isMostlyEnumeration(s)) return false;
  if (endsUnfinished(s)) return false;
  var core = stripTrailingCitation(s);
  if (!core || core.length < 6) return false;
  if (isWrappedQuote(s)) return true;
  if (hasSentenceEnding(core)) return true;
  if (hasMeaningfulPredicate(core)) return true;
  if (isLiteraryLine(core)) return true;
  return false;
}

function formatNetSource(source) {
  if (!source) return "ウィキクォート";
  var book = source.match(/『[^』]+』/);
  if (source.length > 70) {
    return book ? "ウィキクォート / " + book[0] : "ウィキクォート";
  }
  return "ウィキクォート / " + source;
}

function netQuoteId(speaker, text) {
  var s = speaker + "\n" + text;
  var h = 5381;
  for (var i = 0; i < s.length; i++) {
    h = (h << 5) + h + s.charCodeAt(i);
    h |= 0;
  }
  return "net-" + (h >>> 0).toString(16);
}

function finishQuote(speaker, text, source, quotes) {
  var body = String(text || "");
  var note = String(source || "");
  var dashed = body.split(/\s*--\s*/);
  if (dashed.length > 1) {
    body = dashed[0];
    if (!note) note = dashed.slice(1).join(" ");
  }
  var wikiSrc = body.split(/\s*Wikisource/i);
  if (wikiSrc.length > 1) {
    body = wikiSrc[0].trim();
    if (!note) note = "Wikisource" + wikiSrc.slice(1).join(" ");
  }
  body = body.replace(/[。．]\s*$/, "。").trim();
  if (!isRealQuote(body) || !isUsableNetQuote(body)) return;
  quotes.push({
    id: netQuoteId(speaker, body),
    text: body,
    speaker: speaker,
    source: formatNetSource(note)
  });
}

function parseWikiquotePage(speaker, wikitext) {
  var quotes = [];
  var skip = false;
  var expectNested = false;
  var lines = String(wikitext || "").split(/\r?\n/);
  var i = 0;
  while (i < lines.length) {
    var line = lines[i];
    var heading = /^(=+)\s*(.+?)\s*\1\s*$/.exec(line);
    if (heading) {
      skip = SKIP_HEADING.test(heading[2]);
      expectNested = false;
      i += 1;
      continue;
    }
    if (skip) {
      i += 1;
      continue;
    }
    var def = /^;\s*(.+)$/.exec(line);
    if (def) {
      expectNested = false;
      var defText = stripWiki(def[1]);
      var defSource = "";
      var d = i + 1;
      while (d < lines.length && /^:\s*/.test(lines[d]) && !/^;\s*/.test(lines[d])) {
        if (/^\*\s/.test(lines[d])) break;
        var defPiece = stripWiki(lines[d].replace(/^:\s*/, ""));
        if (defPiece) defSource += (defSource ? " " : "") + defPiece;
        d += 1;
      }
      finishQuote(speaker, defText, defSource, quotes);
      i = d;
      continue;
    }
    var star = /^(\*{1,2})\s*(?!:)(.*)$/.exec(line);
    if (star) {
      var depth = star[1].length;
      var next = lines[i + 1] || "";
      if (depth === 1 && /^\*{2}\s*(?!:)/.test(next)) {
        expectNested = true;
        i += 1;
        continue;
      }
      if (depth === 2 && !expectNested) {
        i += 1;
        continue;
      }
      if (depth === 1) expectNested = false;
      var text = stripWiki(star[2]);
      var source = "";
      var j = i + 1;
      var sourceRe = depth === 1 ? /^\*:/ : /^\*{2}:/;
      while (j < lines.length && sourceRe.test(lines[j])) {
        var piece = stripWiki(lines[j].replace(/^\*+:\s*/, ""));
        if (piece) source += (source ? " " : "") + piece;
        j += 1;
      }
      finishQuote(speaker, text, source, quotes);
      i = j;
      continue;
    }
    if (!/^\*{2}/.test(line)) expectNested = false;
    i += 1;
  }
  return quotes;
}

function parseWikiquoteResponse(data) {
  var out = [];
  var pages = (data && data.query && data.query.pages) || {};
  var keys = Object.keys(pages);
  for (var i = 0; i < keys.length; i++) {
    var page = pages[keys[i]];
    if (!page || page.missing || !page.revisions || !page.revisions[0]) continue;
    var revision = page.revisions[0];
    var content =
      (revision.slots && revision.slots.main && revision.slots.main["*"]) ||
      revision["*"] ||
      "";
    var parsed = parseWikiquotePage(page.title, content);
    for (var q = 0; q < parsed.length; q++) out.push(parsed[q]);
  }
  var seen = {};
  var unique = [];
  for (var n = 0; n < out.length; n++) {
    if (seen[out[n].id]) continue;
    seen[out[n].id] = true;
    unique.push(out[n]);
  }
  unique.sort(function (a, b) {
    if (a.id < b.id) return -1;
    if (a.id > b.id) return 1;
    return 0;
  });
  return unique;
}

function chunk(items, size) {
  var groups = [];
  for (var i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

function fetchJson(url) {
  return fetch(url).then(function (res) {
    if (!res.ok) throw new Error("net-http-" + res.status);
    return res.json();
  });
}

function fetchNetQuotesFromApi() {
  var groups = chunk(NET_PAGES, 25);
  var chain = Promise.resolve([]);
  groups.forEach(function (titles) {
    chain = chain.then(function (all) {
      var url = NET_API + "&titles=" + encodeURIComponent(titles.join("|"));
      return fetchJson(url).then(function (data) {
        return all.concat(parseWikiquoteResponse(data));
      });
    });
  });
  return chain.then(function (quotes) {
    var seen = {};
    var unique = [];
    for (var i = 0; i < quotes.length; i++) {
      if (seen[quotes[i].id]) continue;
      seen[quotes[i].id] = true;
      unique.push(quotes[i]);
    }
    unique.sort(function (a, b) {
      if (a.id < b.id) return -1;
      if (a.id > b.id) return 1;
      return 0;
    });
    if (unique.length < 20) throw new Error("net-too-few");
    return unique;
  });
}

function readJsonKey(key, storage) {
  try {
    var store = storage;
    if (!store && typeof localStorage !== "undefined") store = localStorage;
    if (!store) return null;
    var raw = store.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function writeJsonKey(key, value, storage) {
  try {
    var store = storage;
    if (!store && typeof localStorage !== "undefined") store = localStorage;
    if (!store) return;
    store.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function readStoredSource(storage) {
  var value = readJsonKey(SOURCE_KEY, storage);
  if (value === "stock" || value === "net" || value === "both") return value;
  if (value && typeof value === "object" && value.source) {
    if (value.source === "stock" || value.source === "net" || value.source === "both") {
      return value.source;
    }
  }
  try {
    var store = storage;
    if (!store && typeof localStorage !== "undefined") store = localStorage;
    if (store) {
      var raw = store.getItem(SOURCE_KEY);
      if (raw === "stock" || raw === "net" || raw === "both") return raw;
    }
  } catch (e) {}
  return "both";
}

function writeStoredSource(source, storage) {
  if (source !== "stock" && source !== "net" && source !== "both") source = "stock";
  try {
    var store = storage;
    if (!store && typeof localStorage !== "undefined") store = localStorage;
    if (!store) return;
    store.setItem(SOURCE_KEY, source);
  } catch (e) {}
}

function readNetCache(storage) {
  var data = readJsonKey(NET_CACHE_KEY, storage);
  if (!data || !Array.isArray(data.quotes) || typeof data.fetchedAt !== "number") {
    return null;
  }
  if (Date.now() - data.fetchedAt > NET_CACHE_MS) return null;
  if (data.quotes.length < 20) return null;
  return data.quotes;
}

function writeNetCache(quotes, storage) {
  writeJsonKey(
    NET_CACHE_KEY,
    { fetchedAt: Date.now(), quotes: quotes },
    storage
  );
}

function poolForSource(source, stock, netQuotes) {
  var base = stock || [];
  var net = netQuotes || [];
  if (source === "net") return net.length ? net : base;
  if (source === "both") return base.concat(net);
  return base;
}

function loadNetQuotes(storage) {
  var cached = readNetCache(storage);
  if (cached) return Promise.resolve(cached);
  return fetchNetQuotesFromApi().then(function (quotes) {
    writeNetCache(quotes, storage);
    return quotes;
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SOURCE_KEY: SOURCE_KEY,
    NET_CACHE_KEY: NET_CACHE_KEY,
    NET_PAGES: NET_PAGES,
    stripWiki: stripWiki,
    isUsableNetQuote: isUsableNetQuote,
    isRealQuote: isRealQuote,
    parseWikiquotePage: parseWikiquotePage,
    parseWikiquoteResponse: parseWikiquoteResponse,
    poolForSource: poolForSource,
    readStoredSource: readStoredSource,
    writeStoredSource: writeStoredSource,
    readNetCache: readNetCache,
    writeNetCache: writeNetCache,
    loadNetQuotes: loadNetQuotes
  };
}
