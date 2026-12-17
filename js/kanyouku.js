// 慣用句。text は表記、reading はひらがな、meaning は短い意味。
var KANYOUKU = [
  {
    id: "kanyou-mizu-ni",
    kind: "kanyouku",
    text: "水に流す",
    reading: "みずにながす",
    meaning: "過去のことをなかったことにして、許す。"
  },
  {
    id: "kanyou-ashi-wo-arau",
    kind: "kanyouku",
    text: "足を洗う",
    reading: "あしをあらう",
    meaning: "悪い仕事や仲間から抜けて、堅気になる。"
  },
  {
    id: "kanyou-ashi-ga-deru",
    kind: "kanyouku",
    text: "足が出る",
    reading: "あしがでる",
    meaning: "予算や予定の額を、超えてしまう。"
  },
  {
    id: "kanyou-aona",
    kind: "kanyouku",
    text: "青菜に塩",
    reading: "あおなにしお",
    meaning: "元気をなくして、しおれている様子。"
  },
  {
    id: "kanyou-aita-kuchi",
    kind: "kanyouku",
    text: "開いた口が塞がらない",
    reading: "あいたくちがふさがらない",
    meaning: "あまりのことに驚いて、あきれてしまう。"
  },
  {
    id: "kanyou-akago",
    kind: "kanyouku",
    text: "赤子の手をひねる",
    reading: "あかごのてをひねる",
    meaning: "相手を、たやすく負かすことのたとえ。"
  },
  {
    id: "kanyou-ashi-wo-sukuu",
    kind: "kanyouku",
    text: "足をすくう",
    reading: "あしをすくう",
    meaning: "相手のすきを突いて、失敗させる。"
  },
  {
    id: "kanyou-abura",
    kind: "kanyouku",
    text: "油を売る",
    reading: "あぶらをうる",
    meaning: "仕事の途中で無駄話をして、時間を潰す。"
  },
  {
    id: "kanyou-ude",
    kind: "kanyouku",
    text: "腕を磨く",
    reading: "うでをみがく",
    meaning: "技術や腕前を、上達させる。"
  },
  {
    id: "kanyou-hara-wo-waru",
    kind: "kanyouku",
    text: "腹を割る",
    reading: "はらをわる",
    meaning: "隠しごとをせず、本音を打ち明ける。"
  },
  {
    id: "kanyou-me-wo-sankaku",
    kind: "kanyouku",
    text: "目を三角にする",
    reading: "めをさんかくにする",
    meaning: "怒って、きつい目つきになる。"
  },
  {
    id: "kanyou-hone",
    kind: "kanyouku",
    text: "骨を折る",
    reading: "ほねをおる",
    meaning: "苦労して、力を尽くす。"
  },
  {
    id: "kanyou-kata-wo",
    kind: "kanyouku",
    text: "肩を落とす",
    reading: "かたをおとす",
    meaning: "がっかりして、元気がなくなる。"
  },
  {
    id: "kanyou-mimi",
    kind: "kanyouku",
    text: "耳を傾ける",
    reading: "みみをかたむける",
    meaning: "人の話を、熱心に聞く。"
  },
  {
    id: "kanyou-te-wo-yaku",
    kind: "kanyouku",
    text: "手を焼く",
    reading: "てをやく",
    meaning: "扱いに困って、てこずる。"
  },
  {
    id: "kanyou-hana-ni",
    kind: "kanyouku",
    text: "鼻にかける",
    reading: "はなにかける",
    meaning: "得意げに、自慢する。"
  },
  {
    id: "kanyou-mayu",
    kind: "kanyouku",
    text: "眉をひそめる",
    reading: "まゆをひそめる",
    meaning: "不快に思って、顔をしかめる。"
  },
  {
    id: "kanyou-ki-wo-haku",
    kind: "kanyouku",
    text: "気を吐く",
    reading: "きをはく",
    meaning: "勢いよく活躍して、名声を上げる。"
  },
  {
    id: "kanyou-kao-wo",
    kind: "kanyouku",
    text: "顔を立てる",
    reading: "かおをたてる",
    meaning: "その人の面目が立つように、取り計らう。"
  },
  {
    id: "kanyou-kuchi-wo",
    kind: "kanyouku",
    text: "口を挟む",
    reading: "くちをはさむ",
    meaning: "人の話の途中で、自分の意見を入れる。"
  },
  {
    id: "kanyou-koshi",
    kind: "kanyouku",
    text: "腰を据える",
    reading: "こしをすえる",
    meaning: "一つのことに、落ち着いて取り組む。"
  },
  {
    id: "kanyou-shita",
    kind: "kanyouku",
    text: "舌を巻く",
    reading: "したをまく",
    meaning: "非常に感心して、驚く。"
  },
  {
    id: "kanyou-atama",
    kind: "kanyouku",
    text: "頭を抱える",
    reading: "あたまをかかえる",
    meaning: "困って、どうしたらよいか悩む。"
  },
  {
    id: "kanyou-michikusa",
    kind: "kanyouku",
    text: "道草を食う",
    reading: "みちくさをくう",
    meaning: "途中で寄り道をして、時間を費やす。"
  },
  {
    id: "kanyou-hakusha",
    kind: "kanyouku",
    text: "拍車をかける",
    reading: "はくしゃをかける",
    meaning: "物事が早く進むように、さらに力を加える。"
  },
  {
    id: "kanyou-en-no-shita",
    kind: "kanyouku",
    text: "縁の下の力持ち",
    reading: "えんのしたのちからもち",
    meaning: "人の目に立たないところで、苦労して支える人。"
  },
  {
    id: "kanyou-mizu-to",
    kind: "kanyouku",
    text: "水と油",
    reading: "みずとあぶら",
    meaning: "性質が合わず、互いになじまないことのたとえ。"
  },
  {
    id: "kanyou-me-no-ue",
    kind: "kanyouku",
    text: "目の上のたんこぶ",
    reading: "めのうえのたんこぶ",
    meaning: "自分より上にいて、じゃまに感じる人。"
  },
  {
    id: "kanyou-neko-no-te",
    kind: "kanyouku",
    text: "猫の手も借りたい",
    reading: "ねこのてもかりたい",
    meaning: "非常に忙しく、どんな助けでもほしい。"
  },
  {
    id: "kanyou-shiraha",
    kind: "kanyouku",
    text: "白羽の矢が立つ",
    reading: "しらはのやがたつ",
    meaning: "多くの中から、特にその人が選ばれる。"
  },
  {
    id: "kanyou-ashi-hipparu",
    kind: "kanyouku",
    text: "足を引っ張る",
    reading: "あしをひっぱる",
    meaning: "邪魔をして、物事の進行を妨げる。"
  },
  {
    id: "kanyou-atama-ni-kuru",
    kind: "kanyouku",
    text: "頭に来る",
    reading: "あたまにくる",
    meaning: "腹が立って、怒りを感じる。"
  },
  {
    id: "kanyou-atama-sageru",
    kind: "kanyouku",
    text: "頭を下げる",
    reading: "あたまをさげる",
    meaning: "謝る。また、人に頼む。"
  },
  {
    id: "kanyou-abura-noru",
    kind: "kanyouku",
    text: "油が乗る",
    reading: "あぶらがのる",
    meaning: "調子が出て、仕事に勢いがつく。"
  },
  {
    id: "kanyou-iki-au",
    kind: "kanyouku",
    text: "息が合う",
    reading: "いきがあう",
    meaning: "呼吸や考えが、ぴったり合う。"
  },
  {
    id: "kanyou-iki-nomu",
    kind: "kanyouku",
    text: "息をのむ",
    reading: "いきをのむ",
    meaning: "驚いて、はっと息を止める。"
  },
  {
    id: "kanyou-itashi-kayushi",
    kind: "kanyouku",
    text: "痛し痒し",
    reading: "いたしかゆし",
    meaning: "どの道を選んでも、具合の悪い点がある。"
  },
  {
    id: "kanyou-ude-naru",
    kind: "kanyouku",
    text: "腕が鳴る",
    reading: "うでがなる",
    meaning: "実力を発揮したくて、うずうずする。"
  },
  {
    id: "kanyou-eri-tadasu",
    kind: "kanyouku",
    text: "襟を正す",
    reading: "えりをただす",
    meaning: "気持ちを引き締め、態度を改める。"
  },
  {
    id: "kanyou-ohire",
    kind: "kanyouku",
    text: "尾鰭がつく",
    reading: "おひれがつく",
    meaning: "話が伝わるうちに、大げさな付け足しがされる。"
  },
  {
    id: "kanyou-kao-hiroi",
    kind: "kanyouku",
    text: "顔が広い",
    reading: "かおがひろい",
    meaning: "知り合いが多く、いろいろな方面に顔がきく。"
  },
  {
    id: "kanyou-kao-tsubusu",
    kind: "kanyouku",
    text: "顔を潰す",
    reading: "かおをつぶす",
    meaning: "その人の面目を、失わせる。"
  },
  {
    id: "kanyou-kata-ni",
    kind: "kanyouku",
    text: "肩の荷が下りる",
    reading: "かたのにがおりる",
    meaning: "責任や負担がなくなって、楽になる。"
  },
  {
    id: "kanyou-kata-motsu",
    kind: "kanyouku",
    text: "肩を持つ",
    reading: "かたをもつ",
    meaning: "一方の味方をして、肩入れする。"
  },
  {
    id: "kanyou-kuchi-karui",
    kind: "kanyouku",
    text: "口が軽い",
    reading: "くちがかるい",
    meaning: "秘密を、すぐに人へ話してしまう。"
  },
  {
    id: "kanyou-kuchi-soroeru",
    kind: "kanyouku",
    text: "口を揃える",
    reading: "くちをそろえる",
    meaning: "みんなが、同じことを言う。"
  },
  {
    id: "kanyou-kubi-nagaku",
    kind: "kanyouku",
    text: "首を長くする",
    reading: "くびをながくする",
    meaning: "待ち遠しく、じりじりと待つ。"
  },
  {
    id: "kanyou-kubi-hineru",
    kind: "kanyouku",
    text: "首を捻る",
    reading: "くびをひねる",
    meaning: "納得できず、疑問に思って考える。"
  },
  {
    id: "kanyou-ki-momu",
    kind: "kanyouku",
    text: "気を揉む",
    reading: "きをもむ",
    meaning: "先のことが心配で、やきもきする。"
  },
  {
    id: "kanyou-koshi-hikui",
    kind: "kanyouku",
    text: "腰が低い",
    reading: "こしがひくい",
    meaning: "態度がへりくだって、丁寧である。"
  },
  {
    id: "kanyou-zu-ni-noru",
    kind: "kanyouku",
    text: "図に乗る",
    reading: "ずにのる",
    meaning: "調子に乗って、つけあがる。"
  },
  {
    id: "kanyou-sumi",
    kind: "kanyouku",
    text: "隅に置けない",
    reading: "すみにおけない",
    meaning: "見かけによらず、侮れない力がある。"
  },
  {
    id: "kanyou-senaka",
    kind: "kanyouku",
    text: "背中を押す",
    reading: "せなかをおす",
    meaning: "迷っている人を、行動するよう促す。"
  },
  {
    id: "kanyou-te-kiru",
    kind: "kanyouku",
    text: "手を切る",
    reading: "てをきる",
    meaning: "それまでの関係を、絶つ。"
  },
  {
    id: "kanyou-tengu",
    kind: "kanyouku",
    text: "天狗になる",
    reading: "てんぐになる",
    meaning: "得意になって、自分を偉いと思い込む。"
  },
  {
    id: "kanyou-toukaku",
    kind: "kanyouku",
    text: "頭角を現す",
    reading: "とうかくをあらわす",
    meaning: "才能が、人より抜きん出て認められる。"
  },
  {
    id: "kanyou-ni-no-ashi",
    kind: "kanyouku",
    text: "二の足を踏む",
    reading: "にのあしをふむ",
    meaning: "ためらって、なかなか踏み出せない。"
  },
  {
    id: "kanyou-ne-ni-motsu",
    kind: "kanyouku",
    text: "根に持つ",
    reading: "ねにもつ",
    meaning: "恨みを忘れず、心の中に残しておく。"
  },
  {
    id: "kanyou-ne-mo-ha",
    kind: "kanyouku",
    text: "根も葉もない",
    reading: "ねもはもない",
    meaning: "話に、根拠がまったくない。"
  },
  {
    id: "kanyou-ha-ga-tatanai",
    kind: "kanyouku",
    text: "歯が立たない",
    reading: "はがたたない",
    meaning: "相手が強すぎて、対抗できない。"
  },
  {
    id: "kanyou-hana-takai",
    kind: "kanyouku",
    text: "鼻が高い",
    reading: "はながたかい",
    meaning: "自慢に思って、得意である。"
  },
  {
    id: "kanyou-hara-kukuru",
    kind: "kanyouku",
    text: "腹を括る",
    reading: "はらをくくる",
    meaning: "覚悟を決めて、事に当たる。"
  },
  {
    id: "kanyou-hi-ni-abura",
    kind: "kanyouku",
    text: "火に油を注ぐ",
    reading: "ひにあぶらをそそぐ",
    meaning: "勢いのあるものを、さらに激しくする。"
  },
  {
    id: "kanyou-mimi-itai",
    kind: "kanyouku",
    text: "耳が痛い",
    reading: "みみがいたい",
    meaning: "自分の欠点を指摘され、聞くのがつらい。"
  },
  {
    id: "kanyou-me-tsuburu",
    kind: "kanyouku",
    text: "目をつぶる",
    reading: "めをつぶる",
    meaning: "欠点を知りながら、見過ごして許す。"
  },
  {
    id: "kanyou-moto-mo-ko",
    kind: "kanyouku",
    text: "元も子もない",
    reading: "もともこもない",
    meaning: "大切なものを失い、何も残らない。"
  },
  {
    id: "kanyou-yakimochi",
    kind: "kanyouku",
    text: "焼餅を焼く",
    reading: "やきもちをやく",
    meaning: "他人の愛情や幸運を、ねたむ。"
  },
  {
    id: "kanyou-ya-mo-tate",
    kind: "kanyouku",
    text: "矢も盾もたまらず",
    reading: "やもたてもたまらず",
    meaning: "じっとしていられず、いても立ってもいられない。"
  },
  {
    id: "kanyou-yumizu",
    kind: "kanyouku",
    text: "湯水のように使う",
    reading: "ゆみずのようにつかう",
    meaning: "金や物を、惜しまずにどんどん使う。"
  },
  {
    id: "kanyou-ichimoku",
    kind: "kanyouku",
    text: "一目置く",
    reading: "いちもくおく",
    meaning: "相手を、自分より優れていると認める。"
  },
  {
    id: "kanyou-nemimi",
    kind: "kanyouku",
    text: "寝耳に水",
    reading: "ねみみにみず",
    meaning: "思いがけない知らせに、驚く。"
  },
  {
    id: "kanyou-nodo",
    kind: "kanyouku",
    text: "喉から手が出る",
    reading: "のどからてがでる",
    meaning: "手に入れたい気持ちが、非常に強い。"
  },
  {
    id: "kanyou-saji",
    kind: "kanyouku",
    text: "匙を投げる",
    reading: "さじをなげる",
    meaning: "見込みがないと見て、見放す。"
  },
  {
    id: "kanyou-shikii",
    kind: "kanyouku",
    text: "敷居が高い",
    reading: "しきいがたかい",
    meaning: "不義理があって、その人を訪ねにくい。"
  },
  {
    id: "kanyou-te-nuku",
    kind: "kanyouku",
    text: "手を抜く",
    reading: "てをぬく",
    meaning: "手間を省いて、いいかげんに済ます。"
  },
  {
    id: "kanyou-kugi",
    kind: "kanyouku",
    text: "釘を刺す",
    reading: "くぎをさす",
    meaning: "忘れたり破ったりしないよう、念を押す。"
  },
  {
    id: "kanyou-mi-kara",
    kind: "kanyouku",
    text: "身から出た錆",
    reading: "みからでたさび",
    meaning: "自分の行いの報いとして、災いを受ける。"
  },
  {
    id: "kanyou-mizu-sasu",
    kind: "kanyouku",
    text: "水を差す",
    reading: "みずをさす",
    meaning: "うまくいっていることに、邪魔を入れる。"
  },
  {
    id: "kanyou-yakeishi",
    kind: "kanyouku",
    text: "焼け石に水",
    reading: "やけいしにみず",
    meaning: "少しの助けでは、ほとんど効果がない。"
  },
  {
    id: "kanyou-aizuchi",
    kind: "kanyouku",
    text: "相槌を打つ",
    reading: "あいづちをうつ",
    meaning: "相手の話に、調子を合わせて応答する。"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { KANYOUKU: KANYOUKU };
}
