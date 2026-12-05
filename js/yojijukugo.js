// 四字熟語。text は表記、reading はひらがな、meaning は短い意味。
var YOJIJUKUGO = [
  {
    id: "yoji-ichigo-ichie",
    kind: "yojijukugo",
    text: "一期一会",
    reading: "いちごいちえ",
    meaning: "一生に一度きりの出会い。その時を大切にすること。"
  },
  {
    id: "yoji-isseki-nichou",
    kind: "yojijukugo",
    text: "一石二鳥",
    reading: "いっせきにちょう",
    meaning: "一つの行いによって、同時に二つの利益を得ること。"
  },
  {
    id: "yoji-ishin-denshin",
    kind: "yojijukugo",
    text: "以心伝心",
    reading: "いしんでんしん",
    meaning: "言葉にしなくても、心から心へ思いが伝わること。"
  },
  {
    id: "yoji-onko-chishin",
    kind: "yojijukugo",
    text: "温故知新",
    reading: "おんこちしん",
    meaning: "古い事柄をたずね調べ、そこから新しい知識や見解を得ること。"
  },
  {
    id: "yoji-gaden-insui",
    kind: "yojijukugo",
    text: "我田引水",
    reading: "がでんいんすい",
    meaning: "自分の都合がいいように、話や扱いを引き寄せること。"
  },
  {
    id: "yoji-kishi-kaisei",
    kind: "yojijukugo",
    text: "起死回生",
    reading: "きしかいせい",
    meaning: "絶望的な状態から、勢いを取り戻すこと。"
  },
  {
    id: "yoji-kiyou-binbou",
    kind: "yojijukugo",
    text: "器用貧乏",
    reading: "きようびんぼう",
    meaning: "何でも少しはできるが、一つのことには秀でず大成しないこと。"
  },
  {
    id: "yoji-kinka-gyokujou",
    kind: "yojijukugo",
    text: "金科玉条",
    reading: "きんかぎょくじょう",
    meaning: "何より大切にして、守るべき決まりや信条。"
  },
  {
    id: "yoji-kuuzen-zetsugo",
    kind: "yojijukugo",
    text: "空前絶後",
    reading: "くうぜんぜつご",
    meaning: "これまでになく、この先にもまずないであろうこと。"
  },
  {
    id: "yoji-gori-muchuu",
    kind: "yojijukugo",
    text: "五里霧中",
    reading: "ごりむちゅう",
    meaning: "見通しが立たず、どうしてよいか分からないこと。"
  },
  {
    id: "yoji-jiga-jisan",
    kind: "yojijukugo",
    text: "自画自賛",
    reading: "じがじさん",
    meaning: "自分で自分のしたことをほめること。"
  },
  {
    id: "yoji-shichiten-hakki",
    kind: "yojijukugo",
    text: "七転八起",
    reading: "しちてんはっき",
    meaning: "何度失敗しても、くじけずに立ち上がること。"
  },
  {
    id: "yoji-juunin-toiro",
    kind: "yojijukugo",
    text: "十人十色",
    reading: "じゅうにんといろ",
    meaning: "人の考え方や好みは、それぞれ違うこと。"
  },
  {
    id: "yoji-junpuu-manpan",
    kind: "yojijukugo",
    text: "順風満帆",
    reading: "じゅんぷうまんぱん",
    meaning: "物事が滞りなく、順調に進むこと。"
  },
  {
    id: "yoji-shoshi-kantetsu",
    kind: "yojijukugo",
    text: "初志貫徹",
    reading: "しょしかんてつ",
    meaning: "初めに決めた志を、最後まで貫き通すこと。"
  },
  {
    id: "yoji-shinshou-boudai",
    kind: "yojijukugo",
    text: "針小棒大",
    reading: "しんしょうぼうだい",
    meaning: "小さなことを、大げさに言い立てること。"
  },
  {
    id: "yoji-shinra-banshou",
    kind: "yojijukugo",
    text: "森羅万象",
    reading: "しんらばんしょう",
    meaning: "この世に存在する、あらゆるものごと。"
  },
  {
    id: "yoji-sessa-takuma",
    kind: "yojijukugo",
    text: "切磋琢磨",
    reading: "せっさたくま",
    meaning: "仲間と励まし合い、学問や技芸、人格を磨くこと。"
  },
  {
    id: "yoji-senzai-ichiguu",
    kind: "yojijukugo",
    text: "千載一遇",
    reading: "せんざいいちぐう",
    meaning: "千年に一度あるかないかという、めったにない機会。"
  },
  {
    id: "yoji-taiki-bansei",
    kind: "yojijukugo",
    text: "大器晩成",
    reading: "たいきばんせい",
    meaning: "大きな人物は、遅れてから才能が開くということ。"
  },
  {
    id: "yoji-tantou-chokunyuu",
    kind: "yojijukugo",
    text: "単刀直入",
    reading: "たんとうちょくにゅう",
    meaning: "前置きをせず、すぐに本題に入ること。"
  },
  {
    id: "yoji-chototsu-moushin",
    kind: "yojijukugo",
    text: "猪突猛進",
    reading: "ちょとつもうしん",
    meaning: "目標へ向かって、わき目もふらず突き進むこと。"
  },
  {
    id: "yoji-denkou-sekka",
    kind: "yojijukugo",
    text: "電光石火",
    reading: "でんこうせっか",
    meaning: "稲妻や火打ち石の火花のように、きわめて速いこと。"
  },
  {
    id: "yoji-tenshin-ranman",
    kind: "yojijukugo",
    text: "天真爛漫",
    reading: "てんしんらんまん",
    meaning: "心に飾りがなく、無邪気であること。"
  },
  {
    id: "yoji-touhon-seisou",
    kind: "yojijukugo",
    text: "東奔西走",
    reading: "とうほんせいそう",
    meaning: "忙しく、あちこち駆けずり回ること。"
  },
  {
    id: "yoji-nisshin-geppo",
    kind: "yojijukugo",
    text: "日進月歩",
    reading: "にっしんげっぽ",
    meaning: "日ごと月ごとに、絶えず進歩すること。"
  },
  {
    id: "yoji-happou-bijin",
    kind: "yojijukugo",
    text: "八方美人",
    reading: "はっぽうびじん",
    meaning: "だれに対してもよく見せようとして、自分の考えを持たないこと。"
  },
  {
    id: "yoji-haran-banjou",
    kind: "yojijukugo",
    text: "波乱万丈",
    reading: "はらんばんじょう",
    meaning: "変化が激しく、起伏に富んでいること。"
  },
  {
    id: "yoji-futou-fukutsu",
    kind: "yojijukugo",
    text: "不撓不屈",
    reading: "ふとうふくつ",
    meaning: "どんな困難にも、心がくじけないこと。"
  },
  {
    id: "yoji-funkotsu-saishin",
    kind: "yojijukugo",
    text: "粉骨砕身",
    reading: "ふんこつさいしん",
    meaning: "骨を砕くほど、力の限り努力すること。"
  },
  {
    id: "yoji-ichijitsu-senshuu",
    kind: "yojijukugo",
    text: "一日千秋",
    reading: "いちじつせんしゅう",
    meaning: "待ち遠しくて、一日が千年にも感じられること。"
  },  {
    id: "yoji-ichii-taisui",
    kind: "yojijukugo",
    text: "一衣帯水",
    reading: "いちいたいすい",
    meaning: "細い川や海を隔てて、すぐ隣り合っていること。"
  },
  {
    id: "yoji-ichiren-takushou",
    kind: "yojijukugo",
    text: "一蓮托生",
    reading: "いちれんたくしょう",
    meaning: "よいときも悪いときも、運命をともにすること。"
  },
  {
    id: "yoji-ichimou-dajin",
    kind: "yojijukugo",
    text: "一網打尽",
    reading: "いちもうだじん",
    meaning: "一度に残らず捕らえ、始末すること。"
  },
  {
    id: "yoji-inga-ouhou",
    kind: "yojijukugo",
    text: "因果応報",
    reading: "いんがおうほう",
    meaning: "よい行いにも悪い行いにも、それに応じた報いがあること。"
  },
  {
    id: "yoji-ui-tenpen",
    kind: "yojijukugo",
    text: "有為転変",
    reading: "ういてんぺん",
    meaning: "この世のことが、絶えず移り変わること。"
  },
  {
    id: "yoji-kishou-tenketsu",
    kind: "yojijukugo",
    text: "起承転結",
    reading: "きしょうてんけつ",
    meaning: "文章や話を組み立てる、四つの順序。"
  },
  {
    id: "yoji-kyuutai-izen",
    kind: "yojijukugo",
    text: "旧態依然",
    reading: "きゅうたいいぜん",
    meaning: "昔のままの状態で、少しも変わらないこと。"
  },
  {
    id: "yoji-gunyuu-kakkyo",
    kind: "yojijukugo",
    text: "群雄割拠",
    reading: "ぐんゆうかっきょ",
    meaning: "多くの英雄が各地に勢力を張り、対立すること。"
  },
  {
    id: "yoji-kougen-reishoku",
    kind: "yojijukugo",
    text: "巧言令色",
    reading: "こうげんれいしょく",
    meaning: "口先がうまく、表情を取り繕って人にこびること。"
  },
  {
    id: "yoji-kouun-ryuusui",
    kind: "yojijukugo",
    text: "行雲流水",
    reading: "こううんりゅうすい",
    meaning: "流れゆく雲や水のように、物事に執着しないこと。"
  },
  {
    id: "yoji-kokushi-musou",
    kind: "yojijukugo",
    text: "国士無双",
    reading: "こくしむそう",
    meaning: "国じゅうで並ぶ者がない、すぐれた人物。"
  },
  {
    id: "yoji-saishi-kajin",
    kind: "yojijukugo",
    text: "才子佳人",
    reading: "さいしかじん",
    meaning: "才能のある男性と、美しい女性。"
  },
  {
    id: "yoji-sanmi-ittai",
    kind: "yojijukugo",
    text: "三位一体",
    reading: "さんみいったい",
    meaning: "三つのものが、分かちがたく一つになっていること。"
  },
  {
    id: "yoji-shikou-sakugo",
    kind: "yojijukugo",
    text: "試行錯誤",
    reading: "しこうさくご",
    meaning: "失敗を重ねながら、よりよい方法を探ること。"
  },
  {
    id: "yoji-shichiten-battou",
    kind: "yojijukugo",
    text: "七転八倒",
    reading: "しちてんばっとう",
    meaning: "痛みや苦しさのあまり、もだえ転げ回ること。"
  },
  {
    id: "yoji-shishi-sonson",
    kind: "yojijukugo",
    text: "子子孫孫",
    reading: "ししそんそん",
    meaning: "子から孫へと、代々続く子孫のすべて。"
  },
  {
    id: "yoji-shihou-happou",
    kind: "yojijukugo",
    text: "四方八方",
    reading: "しほうはっぽう",
    meaning: "あらゆる方向。いたるところ。"
  },
  {
    id: "yoji-shuugi-ikketsu",
    kind: "yojijukugo",
    text: "衆議一決",
    reading: "しゅうぎいっけつ",
    meaning: "多くの人が相談して、一つの結論にまとまること。"
  },
  {
    id: "yoji-katsumoku-soutai",
    kind: "yojijukugo",
    text: "刮目相待",
    reading: "かつもくそうたい",
    meaning: "人の進歩を、目をこすって見直すこと。"
  },
  {
    id: "yoji-seisei-doudou",
    kind: "yojijukugo",
    text: "正々堂々",
    reading: "せいせいどうどう",
    meaning: "態度ややり方が正しく、隠しごとのないこと。"
  },
  {
    id: "yoji-seishin-ittou",
    kind: "yojijukugo",
    text: "精神一到",
    reading: "せいしんいっとう",
    meaning: "心を一つに集めれば、何事も成し遂げられるということ。"
  },
  {
    id: "yoji-senshin-banku",
    kind: "yojijukugo",
    text: "千辛万苦",
    reading: "せんしんばんく",
    meaning: "数えきれないほどの、多くの苦労。"
  },
  {
    id: "yoji-taizen-jijaku",
    kind: "yojijukugo",
    text: "泰然自若",
    reading: "たいぜんじじゃく",
    meaning: "何事にも動じず、落ち着いている様子。"
  },
  {
    id: "yoji-juuou-mujin",
    kind: "yojijukugo",
    text: "縦横無尽",
    reading: "じゅうおうむじん",
    meaning: "妨げなく、自由自在に振る舞うこと。"
  },
  {
    id: "yoji-ninin-sankyaku",
    kind: "yojijukugo",
    text: "二人三脚",
    reading: "ににんさんきゃく",
    meaning: "二人が力を合わせて、物事を進めること。"
  },
  {
    id: "yoji-hakugaku-tasai",
    kind: "yojijukugo",
    text: "博学多才",
    reading: "はくがくたさい",
    meaning: "広く学び、多くの才能を備えていること。"
  },
  {
    id: "yoji-hiyoku-renri",
    kind: "yojijukugo",
    text: "比翼連理",
    reading: "ひよくれんり",
    meaning: "夫婦の仲が、きわめてむつまじいこと。"
  },
  {
    id: "yoji-bunbu-ryoudou",
    kind: "yojijukugo",
    text: "文武両道",
    reading: "ぶんぶりょうどう",
    meaning: "学問と武芸の、どちらにも優れていること。"
  },
  {
    id: "yoji-meikyou-shisui",
    kind: "yojijukugo",
    text: "明鏡止水",
    reading: "めいきょうしすい",
    meaning: "澄んだ鏡と静かな水のように、邪念のない心。"
  },
  {
    id: "yoji-yuugen-jikkou",
    kind: "yojijukugo",
    text: "有言実行",
    reading: "ゆうげんじっこう",
    meaning: "口にしたことを、必ず実行すること。"
  },
  {
    id: "yoji-yuuyuu-jiteki",
    kind: "yojijukugo",
    text: "悠々自適",
    reading: "ゆうゆうじてき",
    meaning: "ゆったりと、心のままに暮らすこと。"
  },
  {
    id: "yoji-rounyaku-nannyo",
    kind: "yojijukugo",
    text: "老若男女",
    reading: "ろうにゃくなんにょ",
    meaning: "老いも若きも、男も女も。すべての人。"
  },
  {
    id: "yoji-isshin-furan",
    kind: "yojijukugo",
    text: "一心不乱",
    reading: "いっしんふらん",
    meaning: "一つのことに心を集中し、他に気を散らさないこと。"
  },
  {
    id: "yoji-ikkyo-ryoutoku",
    kind: "yojijukugo",
    text: "一挙両得",
    reading: "いっきょりょうとく",
    meaning: "一つの行いから、同時に二つの利益を得ること。"
  },
  {
    id: "yoji-ikki-tousen",
    kind: "yojijukugo",
    text: "一騎当千",
    reading: "いっきとうせん",
    meaning: "一人で千人の相手に匹敵するほど、強いこと。"
  },
  {
    id: "yoji-iki-kenkou",
    kind: "yojijukugo",
    text: "意気軒昂",
    reading: "いきけんこう",
    meaning: "気力が満ち、意気込んでいる様子。"
  },
  {
    id: "yoji-iku-douon",
    kind: "yojijukugo",
    text: "異口同音",
    reading: "いくどうおん",
    meaning: "多くの人が、口をそろえて同じことを言うこと。"
  },
  {
    id: "yoji-itchou-isseki",
    kind: "yojijukugo",
    text: "一朝一夕",
    reading: "いっちょういっせき",
    meaning: "ほんの短いあいだ。わずかな時間。"
  },
  {
    id: "yoji-itchou-ittan",
    kind: "yojijukugo",
    text: "一長一短",
    reading: "いっちょういったん",
    meaning: "よいところと悪いところが、それぞれにあること。"
  },
  {
    id: "yoji-ichinen-hokki",
    kind: "yojijukugo",
    text: "一念発起",
    reading: "いちねんほっき",
    meaning: "あることをしようと、強く心に決めること。"
  },
  {
    id: "yoji-ikki-ichiyuu",
    kind: "yojijukugo",
    text: "一喜一憂",
    reading: "いっきいちゆう",
    meaning: "少しのことに、喜んだり心配したりすること。"
  },
  {
    id: "yoji-ikkaku-senkin",
    kind: "yojijukugo",
    text: "一攫千金",
    reading: "いっかくせんきん",
    meaning: "一度に大きな金をもうけようとすること。"
  },
  {
    id: "yoji-akusen-kutou",
    kind: "yojijukugo",
    text: "悪戦苦闘",
    reading: "あくせんくとう",
    meaning: "苦しい状況で、懸命に戦い努めること。"
  },
  {
    id: "yoji-anchuu-mosaku",
    kind: "yojijukugo",
    text: "暗中模索",
    reading: "あんちゅうもさく",
    meaning: "手がかりのない中で、手探りで方法を探すこと。"
  },
  {
    id: "yoji-iki-youyou",
    kind: "yojijukugo",
    text: "意気揚々",
    reading: "いきようよう",
    meaning: "得意げで、意気込んでいる様子。"
  },
  {
    id: "yoji-uou-saou",
    kind: "yojijukugo",
    text: "右往左往",
    reading: "うおうさおう",
    meaning: "どうしてよいか分からず、あわてて行き来すること。"
  },
  {
    id: "yoji-eiko-seisui",
    kind: "yojijukugo",
    text: "栄枯盛衰",
    reading: "えいこせいすい",
    meaning: "栄えることと衰えることが、入れ替わること。"
  },
  {
    id: "yoji-kachou-fuugetsu",
    kind: "yojijukugo",
    text: "花鳥風月",
    reading: "かちょうふうげつ",
    meaning: "自然の美しい景色。それをめでる風流。"
  },
  {
    id: "yoji-kangai-muryou",
    kind: "yojijukugo",
    text: "感慨無量",
    reading: "かんがいむりょう",
    meaning: "しみじみとした感慨が、はかり知れないこと。"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { YOJIJUKUGO: YOJIJUKUGO };
}
