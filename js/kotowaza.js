// 諺。text は表記、reading はひらがな、meaning は短い意味。
var KOTOWAZA = [
  {
    id: "koto-saru-mo-ki",
    kind: "kotowaza",
    text: "猿も木から落ちる",
    reading: "さるもきからおちる",
    meaning: "その道の名人でも、失敗することがある。"
  },
  {
    id: "koto-ishi-no-ue",
    kind: "kotowaza",
    text: "石の上にも三年",
    reading: "いしのうえにもさんねん",
    meaning: "辛くても我慢を続ければ、やがて良い方へ向かう。"
  },
  {
    id: "koto-inu-mo-aruke",
    kind: "kotowaza",
    text: "犬も歩けば棒に当たる",
    reading: "いぬもあるけばぼうにあたる",
    meaning: "出歩けば、思いがけないことに出会う。"
  },
  {
    id: "koto-hana-yori",
    kind: "kotowaza",
    text: "花より団子",
    reading: "はなよりだんご",
    meaning: "風流なことより、実利や食べものを重んじる。"
  },
  {
    id: "koto-neko-ni-koban",
    kind: "kotowaza",
    text: "猫に小判",
    reading: "ねこにこばん",
    meaning: "値打ちのわからない者には、立派なものも役に立たない。"
  },
  {
    id: "koto-isogaba",
    kind: "kotowaza",
    text: "急がば回れ",
    reading: "いそがばまわれ",
    meaning: "急ぐときほど、確実な道を選んだ方が結局は早い。"
  },
  {
    id: "koto-chiri-mo",
    kind: "kotowaza",
    text: "塵も積もれば山となる",
    reading: "ちりもつもればやまとなる",
    meaning: "小さなものでも、積もれば大きなものになる。"
  },
  {
    id: "koto-nou-aru-taka",
    kind: "kotowaza",
    text: "能ある鷹は爪を隠す",
    reading: "のうあるたかはつめをかくす",
    meaning: "実力のある人は、それをむやみに見せびらかさない。"
  },
  {
    id: "koto-nakitsura",
    kind: "kotowaza",
    text: "泣き面に蜂",
    reading: "なきつらにはち",
    meaning: "不幸なところに、さらに不幸が重なる。"
  },
  {
    id: "koto-buta-ni",
    kind: "kotowaza",
    text: "豚に真珠",
    reading: "ぶたにしんじゅ",
    meaning: "値打ちのわからない者に、貴重なものを与えても無駄である。"
  },
  {
    id: "koto-tana-kara",
    kind: "kotowaza",
    text: "棚からぼた餅",
    reading: "たなからぼたもち",
    meaning: "思いがけないところから、良いものが手に入る。"
  },
  {
    id: "koto-nito",
    kind: "kotowaza",
    text: "二兎を追う者は一兎をも得ず",
    reading: "にとをおうものはいっとをもえず",
    meaning: "欲張って同時に二つを狙うと、どちらも得られない。"
  },
  {
    id: "koto-ame-futte",
    kind: "kotowaza",
    text: "雨降って地固まる",
    reading: "あめふってじかたまる",
    meaning: "もめごとのあと、かえって基盤がしっかりする。"
  },
  {
    id: "koto-kaeru-no-ko",
    kind: "kotowaza",
    text: "蛙の子は蛙",
    reading: "かえるのこはかえる",
    meaning: "子は親に似て、似たような者になりやすい。"
  },
  {
    id: "koto-monzen",
    kind: "kotowaza",
    text: "門前の小僧習わぬ経を読む",
    reading: "もんぜんのこぞうならわぬきょうをよむ",
    meaning: "いつも見聞きしていると、習わなくても覚えてしまう。"
  },
  {
    id: "koto-gou-ni",
    kind: "kotowaza",
    text: "郷に入っては郷に従え",
    reading: "ごうにいってはごうにしたがえ",
    meaning: "その土地へ行ったら、その土地の習慣に従う。"
  },
  {
    id: "koto-korobanu",
    kind: "kotowaza",
    text: "転ばぬ先の杖",
    reading: "ころばぬさきのつえ",
    meaning: "失敗する前に、あらかじめ備えておく。"
  },
  {
    id: "koto-hayaoki",
    kind: "kotowaza",
    text: "早起きは三文の徳",
    reading: "はやおきはさんもんのとく",
    meaning: "早起きをすると、わずかでも得になる。"
  },
  {
    id: "koto-makeru",
    kind: "kotowaza",
    text: "負けるが勝ち",
    reading: "まけるがかち",
    meaning: "争いに勝ちを譲った方が、結局は得になることがある。"
  },
  {
    id: "koto-shiranu",
    kind: "kotowaza",
    text: "知らぬが仏",
    reading: "しらぬがほとけ",
    meaning: "事情を知らないでいる方が、心が穏やかでいられる。"
  },
  {
    id: "koto-toudai",
    kind: "kotowaza",
    text: "灯台下暗し",
    reading: "とうだいもとくらし",
    meaning: "身近なことは、かえって気づきにくい。"
  },
  {
    id: "koto-tetsu-wa",
    kind: "kotowaza",
    text: "鉄は熱いうちに打て",
    reading: "てつはあついうちにはて",
    meaning: "よい機会を逃さず、すぐに行うのがよい。"
  },
  {
    id: "koto-keizoku",
    kind: "kotowaza",
    text: "継続は力なり",
    reading: "けいぞくはちからなり",
    meaning: "コツコツ続けることに、大きな力がある。"
  },
  {
    id: "koto-warau-kado",
    kind: "kotowaza",
    text: "笑う門には福来る",
    reading: "わらうかどにはふくきたる",
    meaning: "明るく笑って暮らす家には、幸せが訪れる。"
  },
  {
    id: "koto-kahou",
    kind: "kotowaza",
    text: "果報は寝て待て",
    reading: "かほうはねてまて",
    meaning: "幸運は、焦らず待っていればやって来る。"
  },
  {
    id: "koto-ron-yori",
    kind: "kotowaza",
    text: "論より証拠",
    reading: "ろんよりしょうこ",
    meaning: "議論を重ねるより、証拠を示す方が確かである。"
  },
  {
    id: "koto-nodomoto",
    kind: "kotowaza",
    text: "喉元過ぎれば熱さを忘れる",
    reading: "のどもとすぎればあつさをわすれる",
    meaning: "苦しかったことも、過ぎてしまうとその苦しさを忘れる。"
  },
  {
    id: "koto-uma-no-mimi",
    kind: "kotowaza",
    text: "馬の耳に念仏",
    reading: "うまのみみにねんぶつ",
    meaning: "聞かせても、心に届かず何の効き目もない。"
  },
  {
    id: "koto-rui-wa",
    kind: "kotowaza",
    text: "類は友を呼ぶ",
    reading: "るいはともをよぶ",
    meaning: "似た者どうしは、自然と集まる。"
  },
  {
    id: "koto-anzuru",
    kind: "kotowaza",
    text: "案ずるより産むが易し",
    reading: "あんずるよりうむがやすし",
    meaning: "あれこれ心配するより、やってみるとたやすい。"
  },
  {
    id: "koto-akusen",
    kind: "kotowaza",
    text: "悪銭身につかず",
    reading: "あくせんみにつかず",
    meaning: "不正な手段で得た金は、手元に残らない。"
  },
  {
    id: "koto-ato-no-matsuri",
    kind: "kotowaza",
    text: "後の祭り",
    reading: "あとのまつり",
    meaning: "時機を逃したあとでは、どうにもならない。"
  },
  {
    id: "koto-ishibashi",
    kind: "kotowaza",
    text: "石橋を叩いて渡る",
    reading: "いしばしをたたいてわたる",
    meaning: "用心のうえにも用心して、行動する。"
  },
  {
    id: "koto-issun",
    kind: "kotowaza",
    text: "一寸の虫にも五分の魂",
    reading: "いっすんのむしにもごぶのたましい",
    meaning: "小さく弱い者にも、意地や誇りがある。"
  },
  {
    id: "koto-usotsuki",
    kind: "kotowaza",
    text: "嘘つきは泥棒の始まり",
    reading: "うそつきはどろぼうのはじまり",
    meaning: "嘘をつく癖は、やがて大きな悪事につながる。"
  },
  {
    id: "koto-ebi-tai",
    kind: "kotowaza",
    text: "海老で鯛を釣る",
    reading: "えびでたいをつる",
    meaning: "少ない元手で、大きな利益を得ること。"
  },
  {
    id: "koto-oni-kanabou",
    kind: "kotowaza",
    text: "鬼に金棒",
    reading: "おににかなぼう",
    meaning: "強い者がさらに力を得て、ますます強くなる。"
  },
  {
    id: "koto-kaiinu",
    kind: "kotowaza",
    text: "飼い犬に手を噛まれる",
    reading: "かいぬにてをかまれる",
    meaning: "世話をした相手に、裏切られること。"
  },
  {
    id: "koto-kaeru-men",
    kind: "kotowaza",
    text: "蛙の面に水",
    reading: "かえるのつらにみず",
    meaning: "何を言われても、平気で気にしない様子。"
  },
  {
    id: "koto-katte-kabuto",
    kind: "kotowaza",
    text: "勝って兜の緒を締めよ",
    reading: "かってかぶとのおをしめよ",
    meaning: "成功したあとこそ、気を引き締めよということ。"
  },
  {
    id: "koto-kane-kireme",
    kind: "kotowaza",
    text: "金の切れ目が縁の切れ目",
    reading: "かねのきれめがえんのきれめ",
    meaning: "金のやりとりがなくなると、関係も終わる。"
  },
  {
    id: "koto-kawaii-ko",
    kind: "kotowaza",
    text: "かわいい子には旅をさせよ",
    reading: "かわいいこにはたびをさせよ",
    meaning: "大切な子ほど、世の苦労を経験させた方がよい。"
  },
  {
    id: "koto-koubou-ayamari",
    kind: "kotowaza",
    text: "弘法も筆の誤り",
    reading: "こうぼうもふでのあやまり",
    meaning: "その道の名人でも、ときには失敗する。"
  },
  {
    id: "koto-koubou-fude",
    kind: "kotowaza",
    text: "弘法筆を選ばず",
    reading: "こうぼうふでをえらばず",
    meaning: "真の名人は、道具の善し悪しを問わない。"
  },
  {
    id: "koto-sawaranu",
    kind: "kotowaza",
    text: "触らぬ神に祟りなし",
    reading: "さわらぬかみにたたりなし",
    meaning: "かかわりを持たなければ、災いも受けずにすむ。"
  },
  {
    id: "koto-monju",
    kind: "kotowaza",
    text: "三人寄れば文殊の知恵",
    reading: "さんにんよればもんじゅのちえ",
    meaning: "平凡な人でも、三人集まればよい知恵が出る。"
  },
  {
    id: "koto-tatsu-tori",
    kind: "kotowaza",
    text: "立つ鳥跡を濁さず",
    reading: "たつとりあとをにごさず",
    meaning: "去るときには、あとをきれいにしておく。"
  },
  {
    id: "koto-deru-kui",
    kind: "kotowaza",
    text: "出る杭は打たれる",
    reading: "でるくいはうたれる",
    meaning: "目立つ者は、人から非難や妨害を受けやすい。"
  },
  {
    id: "koto-toranu-tanuki",
    kind: "kotowaza",
    text: "捕らぬ狸の皮算用",
    reading: "とらぬたぬきのかわざんよう",
    meaning: "まだ手に入らないものを、手に入れたつもりで計算すること。"
  },
  {
    id: "koto-narau",
    kind: "kotowaza",
    text: "習うより慣れよ",
    reading: "ならうよりなれよ",
    meaning: "教わるより、繰り返しやって体で覚える方がよい。"
  },
  {
    id: "koto-nikai",
    kind: "kotowaza",
    text: "二階から目薬",
    reading: "にかいからめぐすり",
    meaning: "遠回しで、効き目がほとんどないこと。"
  },
  {
    id: "koto-neko-katsuobushi",
    kind: "kotowaza",
    text: "猫に鰹節",
    reading: "ねこにかつおぶし",
    meaning: "好きなものに気を取られ、油断のできない状態。"
  },
  {
    id: "koto-hito-furi",
    kind: "kotowaza",
    text: "人の振り見て我が振り直せ",
    reading: "ひとのふりみてわがふりなおせ",
    meaning: "他人の行いを見て、自分の行いを改めよ。"
  },
  {
    id: "koto-hotoke",
    kind: "kotowaza",
    text: "仏の顔も三度",
    reading: "ほとけのかおもさんど",
    meaning: "温和な人でも、無礼が重なればついに怒る。"
  },
  {
    id: "koto-honeori",
    kind: "kotowaza",
    text: "骨折り損のくたびれ儲け",
    reading: "ほねおりぞんのくたびれもうけ",
    meaning: "苦労しただけで、何の得にもならないこと。"
  },
  {
    id: "koto-makanu",
    kind: "kotowaza",
    text: "まかぬ種は生えぬ",
    reading: "まかぬたねははえぬ",
    meaning: "原因がなければ、結果も生じない。"
  },
  {
    id: "koto-mochi",
    kind: "kotowaza",
    text: "餅は餅屋",
    reading: "もちはもちや",
    meaning: "その道のことは、専門家に任せるのがよい。"
  },
  {
    id: "koto-yasumono",
    kind: "kotowaza",
    text: "安物買いの銭失い",
    reading: "やすものがいのぜにうしない",
    meaning: "安い物を買うと、結局は損をすることが多い。"
  },
  {
    id: "koto-yamai",
    kind: "kotowaza",
    text: "病は気から",
    reading: "やまいはきから",
    meaning: "病気は、心の持ちようが大きく影響する。"
  },
  {
    id: "koto-raku-ku",
    kind: "kotowaza",
    text: "楽あれば苦あり",
    reading: "らくあればくあり",
    meaning: "楽しいことのあとには、苦しいこともある。"
  },
  {
    id: "koto-ryouyaku",
    kind: "kotowaza",
    text: "良薬は口に苦し",
    reading: "りょうやくはくちににがし",
    meaning: "ためになる忠告は、聞くときには耳が痛い。"
  },
  {
    id: "koto-tonari-shibafu",
    kind: "kotowaza",
    text: "隣の芝生は青い",
    reading: "となりのしばふはあおい",
    meaning: "他人のものは、自分のものよりよく見える。"
  },
  {
    id: "koto-jigoku",
    kind: "kotowaza",
    text: "地獄の沙汰も金次第",
    reading: "じごくのさたもかねしだい",
    meaning: "物事は、金の力でどうにでもなるというたとえ。"
  },
  {
    id: "koto-shu-ni",
    kind: "kotowaza",
    text: "朱に交われば赤くなる",
    reading: "しゅにまじわればあかくなる",
    meaning: "人は、つき合う相手に感化されやすい。"
  },
  {
    id: "koto-se-ni-hara",
    kind: "kotowaza",
    text: "背に腹は代えられぬ",
    reading: "せにはらはかえられぬ",
    meaning: "差し迫った大事のためには、小さい損失はやむを得ない。"
  },
  {
    id: "koto-zen-wa",
    kind: "kotowaza",
    text: "善は急げ",
    reading: "ぜんはいそげ",
    meaning: "よいと思うことは、すぐに行うのがよい。"
  },
  {
    id: "koto-tai-no-o",
    kind: "kotowaza",
    text: "鯛の尾より鰯の頭",
    reading: "たいのおよりいわしのあたま",
    meaning: "大きな集団の端より、小さい集団の長の方がよい。"
  },
  {
    id: "koto-doku",
    kind: "kotowaza",
    text: "毒を以て毒を制す",
    reading: "どくをもってどくをせいす",
    meaning: "相手の害を、同じ性質のもので抑え込む。"
  },
  {
    id: "koto-tokoro",
    kind: "kotowaza",
    text: "所変われば品変わる",
    reading: "ところかわればしなかわる",
    meaning: "土地が違えば、習慣ややり方も違う。"
  },
  {
    id: "koto-tori-naki",
    kind: "kotowaza",
    text: "鳥なき里の蝙蝠",
    reading: "とりなきさとのこうもり",
    meaning: "すぐれた者がいない所では、平凡な者が重宝される。"
  },
  {
    id: "koto-nido",
    kind: "kotowaza",
    text: "二度あることは三度ある",
    reading: "にどあることはさんどある",
    meaning: "同じことが二度起きたら、三度目もあると思え。"
  },
  {
    id: "koto-hi-no-nai",
    kind: "kotowaza",
    text: "火のない所に煙は立たぬ",
    reading: "ひのないところにけむりはたたぬ",
    meaning: "噂が立つからには、何か原因がある。"
  },
  {
    id: "koto-hito-uwasa",
    kind: "kotowaza",
    text: "人の噂も七十五日",
    reading: "ひとのうわさもしちじゅうごにち",
    meaning: "世間の噂は、しばらくすれば忘れられる。"
  },
  {
    id: "koto-norowaba",
    kind: "kotowaza",
    text: "人を呪わば穴二つ",
    reading: "ひとをのろわばあなふたつ",
    meaning: "人を害そうとすれば、自分にも災いが返る。"
  },
  {
    id: "koto-oni-wa-nai",
    kind: "kotowaza",
    text: "渡る世間に鬼はない",
    reading: "わたるせけんにおにはない",
    meaning: "世の中は、どこかで誰かが助けてくれるものだ。"
  },
  {
    id: "koto-iwanu",
    kind: "kotowaza",
    text: "言わぬが花",
    reading: "いわぬがはな",
    meaning: "言い過ぎず、黙っている方が趣がある。"
  },
  {
    id: "koto-uwasa-kage",
    kind: "kotowaza",
    text: "噂をすれば影",
    reading: "うわさをすればかげ",
    meaning: "人の噂をしていると、当人が現れる。"
  },
  {
    id: "koto-oya-kokoro",
    kind: "kotowaza",
    text: "親の心子知らず",
    reading: "おやのこころこしらず",
    meaning: "親の深い思いやりを、子は理解していない。"
  },
  {
    id: "koto-kouya",
    kind: "kotowaza",
    text: "紺屋の白袴",
    reading: "こうやのしろばかま",
    meaning: "専門家ほど、自分のことに手が回らない。"
  },
  {
    id: "koto-yoraba",
    kind: "kotowaza",
    text: "寄らば大樹の陰",
    reading: "よらばたいじゅのかげ",
    meaning: "頼るなら、力のある者を頼るのがよい。"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { KOTOWAZA: KOTOWAZA };
}
