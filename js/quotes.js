var QUOTES = [
  {
    id: "confucius-analects",
    text: "己の欲せざる所は、人に施すこと勿れ。",
    speaker: "孔子",
    source: "『論語』衛霊公"
  },
  {
    id: "laozi-journey",
    text: "千里の行も、足下に始まる。",
    speaker: "老子",
    source: "『老子』第六十四章"
  },
  {
    id: "mencius-harmony",
    text: "天の時は地の利に如かず、地の利は人の和に如かず。",
    speaker: "孟子",
    source: "『孟子』公孫丑下"
  },
  {
    id: "sunzi-know",
    text: "彼を知り己を知れば、百戦殆うからず。",
    speaker: "孫武",
    source: "『孫子』謀攻篇"
  },
  {
    id: "zhuangzi-butterfly",
    text: "知らず、周の夢に胡蝶となれるか、胡蝶の夢に周となれるかを。",
    speaker: "荘子",
    source: "『荘子』斉物論"
  },
  {
    id: "xunzi-learn",
    text: "学は以て已むべからざるなり。",
    speaker: "荀子",
    source: "『荀子』勧学篇"
  },
  {
    id: "hanfeizi-mirror",
    text: "鏡に臨みて貌を見る者は、美悪を明らかにす。",
    speaker: "韓非",
    source: "『韓非子』観行"
  },
  {
    id: "zhuge-liang",
    text: "鞠躬尽力、死して後已む。",
    speaker: "諸葛亮",
    source: "『後出師表』"
  },
  {
    id: "shotoku-wa",
    text: "和を以て貴しとなす。",
    speaker: "聖徳太子",
    source: "十七条憲法第一条（『日本書紀』所載）"
  },
  {
    id: "saigyo-kokoro",
    text: "心なき身にもあはれは知られけり。",
    speaker: "西行",
    source: "『山家集』"
  },
  {
    id: "dogen-shobogenzo",
    text: "仏道をならふといふは、自己をならふ也。自己をならふといふは、自己をわするるなり。",
    speaker: "道元",
    source: "『正法眼蔵』現成公案"
  },
  {
    id: "shinran-tannisho",
    text: "善人なほもて往生をとぐ、いはんや悪人をや。",
    speaker: "親鸞",
    source: "『歎異抄』（弟子・唯円による記録）"
  },
  {
    id: "nichiren-spring",
    text: "冬は必ず春となる。",
    speaker: "日蓮",
    source: "『妙法尼御前御返事』（1280年）"
  },
  {
    id: "kenko-tsurezure",
    text: "折節の移り変わるこそ、ものごとにあはれなれ。",
    speaker: "兼好法師",
    source: "『徒然草』第十九段"
  },
  {
    id: "sei-makura",
    text: "春はあけぼの。やうやう白くなりゆく山ぎは、少しあかりて、紫だちたる雲の細くたなびきたる。",
    speaker: "清少納言",
    source: "『枕草子』冒頭"
  },
  {
    id: "chomei-hojoki",
    text: "ゆく河の流れは絶えずして、しかももとの水にあらず。",
    speaker: "鴨長明",
    source: "『方丈記』（1212年）"
  },
  {
    id: "basho-oku",
    text: "月日は百代の過客にして、行きかふ年もまた旅人なり。",
    speaker: "松尾芭蕉",
    source: "『奥の細道』（1702年刊）"
  },
  {
    id: "tsunetomo-hagakure",
    text: "武士道と云ふは、死ぬ事と見付けたり。",
    speaker: "山本常朝",
    source: "『葉隠』（1716年頃、田代陣基による筆録）"
  },
  {
    id: "kaibara-yojokun",
    text: "養生の術は、わが身をわがままにせず、よく慎しみて過しなきようにするにあり。",
    speaker: "貝原益軒",
    source: "『養生訓』（1712年）"
  },
  {
    id: "ninomiya-chiisaki",
    text: "遠きをはかる者は富み、近くをはかる者は貧す。",
    speaker: "二宮尊徳",
    source: "弟子・富田高慶『報徳記』に残る教え"
  },
  {
    id: "yozan-naseba",
    text: "なせば成る なさねば成らぬ 何事も 成らぬは人の なさぬなりけり。",
    speaker: "上杉鷹山",
    source: "上杉鷹山の和歌として伝わる訓"
  },
  {
    id: "musashi-gorin",
    text: "千日の稽古を鍛とし、万日の稽古を錬とす。",
    speaker: "宮本武蔵",
    source: "『五輪書』地の巻"
  },
  {
    id: "ryoma-letter",
    text: "日本を今一度洗濯いたし申し候。",
    speaker: "坂本龍馬",
    source: "書簡（慶応年間）"
  },
  {
    id: "shoin-tamashii",
    text: "身はたとえ武蔵の野辺に朽ちぬとも、留め置かまし大和魂。",
    speaker: "吉田松陰",
    source: "死に臨んでの和歌（1859年）"
  },
  {
    id: "fukuzawa-gakumon",
    text: "天は人の上に人を造らず、人の下に人を造らずと云えり。",
    speaker: "福沢諭吉",
    source: "『学問のすゝめ』初編（1872年）"
  },
  {
    id: "nitobe-justice",
    text: "義は、武士道のもっとも骨格をなす徳である。",
    speaker: "新渡戸稲造",
    source: "英文著作『武士道』（1900年）"
  },
  {
    id: "uchimura-legacy",
    text: "後世への最大遺物は何であるか。それは勇ましく高尚なる生涯である。",
    speaker: "内村鑑三",
    source: "講演『後世への最大遺物』（1894年）"
  },
  {
    id: "okakura-tea",
    text: "茶の湯は、日常の凡俗な事実のなかに美を崇拝する一種の儀式である。",
    speaker: "岡倉天心",
    source: "英文著作『茶の本』（1906年）"
  },
  {
    id: "soseki-kusamakura",
    text: "智に働けば角が立つ。情に棹させば流される。意地を通せば窮屈だ。とかくに人の世は住みにくい。",
    speaker: "夏目漱石",
    source: "小説『草枕』（1906年）"
  },
  {
    id: "kenji-happiness",
    text: "世界がぜんたい幸福にならないうちは個人の幸福はあり得ない。",
    speaker: "宮沢賢治",
    source: "『農民芸術概論綱要』（1926年頃）"
  },
  {
    id: "akutagawa-baudelaire",
    text: "人生は一行のボオドレエルにも若かない。",
    speaker: "芥川龍之介",
    source: "『或る阿呆の一生』（1927年）"
  },
  {
    id: "shiki-satori",
    text: "悟りということは、いかなる場合にも平気で死ぬることかと思っていたのは間違いで、悟りということはいかなる場合にも平気で生きていることであった。",
    speaker: "正岡子規",
    source: "『病牀六尺』（1902年）"
  },
  {
    id: "nakajima-atsushi",
    text: "臆病な自尊心と、尊大な羞恥心。",
    speaker: "中島敦",
    source: "小説『山月記』（1942年）"
  },
  {
    id: "takuboku-work",
    text: "働いた、働いた、働いた。それでもなお、わが生活楽にならざり。",
    speaker: "石川啄木",
    source: "歌集『一握の砂』（1910年）"
  },
  {
    id: "yosano-kimi",
    text: "あゝをとうとよ、君を泣く、君死にたまふことなかれ。",
    speaker: "与謝野晶子",
    source: "詩『君死にたまふことなかれ』（1904年）"
  },
  {
    id: "nishida-zen",
    text: "経験するというのは、事実其儘に知るの意である。",
    speaker: "西田幾多郎",
    source: "『善の研究』（1911年）"
  },
  {
    id: "rohan-doryoku",
    text: "努力は人生の最大最善の尊いものである。",
    speaker: "幸田露伴",
    source: "『努力論』（1912年）"
  },
  {
    id: "kobayashi-flower",
    text: "美しい花がある。花の美しさという様なものはない。",
    speaker: "小林秀雄",
    source: "評論『当麻』（1942年）"
  },
  {
    id: "matsushita-failure",
    text: "道をひらくためには、まず歩まねばならぬ。心を定め、懸命に歩まねばならぬ。",
    speaker: "松下幸之助",
    source: "随想集『道をひらく』「道」（1968年）"
  },
  {
    id: "honda-failure",
    text: "成功は、99パーセントの失敗に支えられた1パーセントである。",
    speaker: "本田宗一郎",
    source: "社内報『スズカ弘報』（1973年4月）"
  },
  {
    id: "shibusawa-rongo",
    text: "道徳と経済は、一致すべきものである。",
    speaker: "渋沢栄一",
    source: "『論語と算盤』（1916年）"
  },
  {
    id: "inamorikazuo-equation",
    text: "人生と仕事の結果は、考え方掛ける熱意掛ける能力である。",
    speaker: "稲盛和夫",
    source: "著書『生き方』（2004年）"
  },
  {
    id: "nakaya-snow",
    text: "雪は天から送られた手紙である。",
    speaker: "中谷宇吉郎",
    source: "随筆『雪』（1938年）"
  },
  {
    id: "buddha-dhammapada",
    text: "怨みに報いるに怨みを以てしたなら、ついに怨みの息むことがない。怨みを捨ててこそ、怨みは息む。",
    speaker: "ゴータマ・ブッダ",
    source: "『ダンマパダ』（法句経）第5偈"
  },
  {
    id: "socrates-apology",
    text: "吟味されない人生は、人間にとって生きるに値しない。",
    speaker: "ソクラテス",
    source: "プラトン『ソクラテスの弁明』"
  },
  {
    id: "plato-cave",
    text: "教育とは、魂を暗闇から光へ向け転じさせる技術である。",
    speaker: "プラトン",
    source: "『国家』第七巻（洞窟の比喩）"
  },
  {
    id: "aristotle-know",
    text: "すべての人間は、生まれながらにして知ることを欲する。",
    speaker: "アリストテレス",
    source: "『形而上学』巻A冒頭"
  },
  {
    id: "epictetus-control",
    text: "物事には、われわれの意のままになるものと、ならないものとがある。",
    speaker: "エピクテトス",
    source: "『エンケイリディオン（提要）』第1章"
  },
  {
    id: "marcus-aurelius-be",
    text: "もはや、よき人とは何かを論じることに時を費やすな。よき人であれ。",
    speaker: "マルクス・アウレリウス",
    source: "『自省録』第10巻16"
  },
  {
    id: "seneca-time",
    text: "われわれに与えられた時間が短いのではない。その多くを浪費しているのだ。",
    speaker: "セネカ",
    source: "『人生の短さについて』"
  },
  {
    id: "horace-carpe",
    text: "今日という日を摘め。できるだけ信じることが少ない明日を。",
    speaker: "ホラティウス",
    source: "『歌集』第1巻第11歌"
  },
  {
    id: "heraclitus-river",
    text: "同じ川に二度入ることはできない。",
    speaker: "ヘラクレイトス",
    source: "断片（プラトン『クラテュロス』などによる伝承）"
  },
  {
    id: "aesop-slow",
    text: "急がば回れ。",
    speaker: "イソップ",
    source: "イソップ寓話の教訓として伝わる言葉"
  },
  {
    id: "bible-love",
    text: "すべてにまさって、互いに深く愛し合いなさい。愛は多くの罪を覆うからです。",
    speaker: "ペトロ",
    source: "『ペトロの手紙一』4章8節"
  },
  {
    id: "avicenna-health",
    text: "健康な人の第一の義務は、健康を保つことである。",
    speaker: "イブン・シーナー",
    source: "『医学典範』に見える養生の教え"
  },
  {
    id: "rumi-guest",
    text: "人は客である。この体という宿に、しばらくのあいだ留まっているだけだ。",
    speaker: "ルーミー",
    source: "詩篇に見える教え（伝承訳）"
  },
  {
    id: "saadi-human",
    text: "人の子らは、ひとつの体の各部分である。",
    speaker: "サアディー",
    source: "『薔薇園』（1258年頃）"
  },
  {
    id: "dante-love",
    text: "太陽と他の星々を動かす愛。",
    speaker: "ダンテ・アリギエーリ",
    source: "『神曲』天国篇最終行"
  },
  {
    id: "montaigne-self",
    text: "世界でもっとも偉大なことは、自分自身に属することを知ることである。",
    speaker: "ミシェル・ド・モンテーニュ",
    source: "『エセー』第一巻第39章"
  },
  {
    id: "bacon-knowledge",
    text: "知識それ自体が力である。",
    speaker: "フランシス・ベーコン",
    source: "『聖なる瞑想』「異端について」（1597年）"
  },
  {
    id: "shakespeare-hamlet",
    text: "善いことも悪いことも、もともとあるのではない。考えることが、それを善くし、悪くするのだ。",
    speaker: "ウィリアム・シェイクスピア",
    source: "悲劇『ハムレット』第2幕第2場"
  },
  {
    id: "cervantes-freedom",
    text: "自由は、人が享受しうる最上の贈り物である。",
    speaker: "ミゲル・デ・セルバンテス",
    source: "小説『ドン・キホーテ』第二部第58章"
  },
  {
    id: "pascal-reed",
    text: "人間は考える葦である。",
    speaker: "ブレーズ・パスカル",
    source: "『パンセ』断章347"
  },
  {
    id: "descartes-cogito",
    text: "われ思う、ゆえにわれあり。",
    speaker: "ルネ・デカルト",
    source: "『方法序説』（1637年）"
  },
  {
    id: "spinoza-free",
    text: "自由人は、死以外の何ものについても考えないほど、死のことを考えない。",
    speaker: "バールーフ・スピノザ",
    source: "『エチカ』第四部定理67"
  },
  {
    id: "larochefoucauld-misfortune",
    text: "われわれはだれもが、他人の不幸に十分耐えうるだけの強さを持っている。",
    speaker: "フランソワ・ド・ラ・ロシュフコー",
    source: "『箴言集』第19番"
  },
  {
    id: "voltaire-garden",
    text: "われわれは、自分の庭を耕さねばならない。",
    speaker: "ヴォルテール",
    source: "小説『カンディード』（1759年）結末"
  },
  {
    id: "rousseau-chains",
    text: "人間は自由なものとして生まれ、しかもいたるところで鎖につながれている。",
    speaker: "ジャン＝ジャック・ルソー",
    source: "『社会契約論』（1762年）冒頭"
  },
  {
    id: "kant-enlightenment",
    text: "知る勇気を持て。自ら考える勇気を持て。",
    speaker: "イマヌエル・カント",
    source: "論文『啓蒙とは何か』（1784年）"
  },
  {
    id: "goethe-faust",
    text: "人は、努力するかぎり迷うものだ。",
    speaker: "ヨハン・ヴォルフガング・フォン・ゲーテ",
    source: "戯曲『ファウスト』第一部、天上の序曲"
  },
  {
    id: "schiller-freedom",
    text: "自由にのみ、徳は栄える。",
    speaker: "フリードリヒ・シラー",
    source: "劇詩・論考に見える思想"
  },
  {
    id: "franklin-done",
    text: "上手に言うより、上手に行うほうがよい。",
    speaker: "ベンジャミン・フランクリン",
    source: "『貧者リチャードの暦』（1737年）"
  },
  {
    id: "poor-richard-early",
    text: "時は金なり。",
    speaker: "貧者リチャード",
    source: "ベンジャミン・フランクリン『貧者リチャードの暦』（1748年）"
  },
  {
    id: "jefferson-equal",
    text: "われわれは、自明の真理として、すべての人は平等に創られていると考える。",
    speaker: "トマス・ジェファーソン",
    source: "アメリカ独立宣言（1776年7月4日）"
  },
  {
    id: "emerson-trust",
    text: "自分を信頼せよ。どの心も、その鉄の弦に共鳴する。",
    speaker: "ラルフ・ワルド・エマソン",
    source: "エッセイ『自己信頼』（1841年）"
  },
  {
    id: "thoreau-walden",
    text: "大多数の人間は、静かな絶望の生活を送っている。",
    speaker: "ヘンリー・デイヴィッド・ソロー",
    source: "『ウォールデン』（1854年）"
  },
  {
    id: "lincoln-gettysburg",
    text: "人民の、人民による、人民のための政治は、地上から滅びることがない。",
    speaker: "エイブラハム・リンカーン",
    source: "ゲティスバーグ演説（1863年11月19日）"
  },
  {
    id: "douglass-struggle",
    text: "闘争なくして進歩なし。",
    speaker: "フレデリック・ダグラス",
    source: "ニューヨーク州カナンデイグアでの演説（1857年8月3日）"
  },
  {
    id: "twain-classic",
    text: "古典とは、だれもが称賛し、だれも読まない本のことである。",
    speaker: "マーク・トウェイン",
    source: "『赤道に沿って』（1897年）"
  },
  {
    id: "dickinson-hope",
    text: "希望とは、羽を持ったもの。魂の中に棲み、歌を止めることがない。",
    speaker: "エミリー・ディキンソン",
    source: "詩「Hope is the thing with feathers」（1861年頃）"
  },
  {
    id: "whitman-exist",
    text: "私はありのままに存在する。それで十分なのだ。",
    speaker: "ウォルト・ホイットマン",
    source: "詩集『草の葉』「自分の歌」"
  },
  {
    id: "nietzsche-star",
    text: "人は、踊る星を生むために、おのれのうちに混沌を宿していなければならない。",
    speaker: "フリードリヒ・ニーチェ",
    source: "『ツァラトゥストラはこう語った』序説5"
  },
  {
    id: "kierkegaard-life",
    text: "人生は後ろ向きに理解される。しかし、生きねばならないのは前向きにである。",
    speaker: "セーレン・キルケゴール",
    source: "日記（1843年）"
  },
  {
    id: "tolstoy-anna",
    text: "幸福な家庭はどれも似ているが、不幸な家庭はいずれもそれぞれに不幸である。",
    speaker: "レフ・トルストイ",
    source: "小説『アンナ・カレーニナ』（1877年）冒頭"
  },
  {
    id: "dostoevsky-beauty",
    text: "美は世界を救う。",
    speaker: "フョードル・ドストエフスキー",
    source: "小説『白痴』（1869年）"
  },
  {
    id: "chekhov-brevity",
    text: "簡潔さは才能の姉妹である。",
    speaker: "アントン・チェーホフ",
    source: "兄アレクサンドル宛書簡（1889年4月11日）"
  },
  {
    id: "marx-feuerbach",
    text: "哲学者たちは世界をさまざまに解釈してきただけである。大切なのは、それを変えることだ。",
    speaker: "カール・マルクス",
    source: "『フォイエルバッハ・テーゼ』第11項（1845年、1888年刊）"
  },
  {
    id: "mill-liberty",
    text: "全人類が一人を除いて同じ意見でも、その一人を黙らせる権利は、その一人が権力を持って全人類を黙らせる権利と同じく、存在しない。",
    speaker: "ジョン・スチュアート・ミル",
    source: "『自由論』第2章（1859年）"
  },
  {
    id: "darwin-grandeur",
    text: "生命には、このように壮大な見方がある。",
    speaker: "チャールズ・ダーウィン",
    source: "『種の起源』最終章（1859年）"
  },
  {
    id: "pasteur-chance",
    text: "観察の領域では、幸運は用意された心だけを助ける。",
    speaker: "ルイ・パスツール",
    source: "リール大学での就任講演（1854年12月7日）"
  },
  {
    id: "nightingale-harm",
    text: "病院の第一の要件は、病人に害をなさないことである。",
    speaker: "フローレンス・ナイチンゲール",
    source: "『看護覚え書』（1859年）"
  },
  {
    id: "einstein-imagination",
    text: "想像力は知識より大切だ。知識には限界がある。想像力は世界を包み込む。",
    speaker: "アルバート・アインシュタイン",
    source: "『サタデー・イヴニング・ポスト』誌インタビュー「What Life Means to Einstein」（1929年10月26日）"
  },
  {
    id: "curie-letter",
    text: "人生はだれにとっても楽ではない。だが、それでいい。忍耐と、何より自分への信頼がいる。",
    speaker: "マリー・キュリー",
    source: "兄ジョゼフ宛の書簡（1894年3月18日）"
  },
  {
    id: "feynman-fool",
    text: "第一の原理は、自分自身を欺いてはならない、ということだ。自分こそ、いちばん欺きやすい相手なのだから。",
    speaker: "リチャード・ファインマン",
    source: "カルテク卒業生向け講演「カーゴ・カルト・サイエンス」（1974年）"
  },
  {
    id: "sagan-starstuff",
    text: "われわれは星の材料でできている。われわれは、宇宙が自らを知るための一つの道なのだ。",
    speaker: "カール・セーガン",
    source: "テレビ番組および書籍『コスモス』（1980年）"
  },
  {
    id: "hawking-reason",
    text: "なぜわれわれはここにいるのか、その答えを見つけたとき、それは人間の理性の究極の勝利となるだろう。",
    speaker: "スティーヴン・ホーキング",
    source: "『ホーキング、宇宙を語る』（1988年）結び"
  },
  {
    id: "newton-giants",
    text: "私がさらに遠くを見渡せたとすれば、それは巨人の肩の上に乗っていたからだ。",
    speaker: "アイザック・ニュートン",
    source: "ロバート・フック宛書簡（1675年2月5日）"
  },
  {
    id: "edison-genius",
    text: "天才とは、1パーセントのひらめきと、99パーセントの努力である。",
    speaker: "トーマス・エジソン",
    source: "インタビュー等で繰り返し述べた言葉（1900年前後から記録）"
  },
  {
    id: "leonardo-talent",
    text: "鉄は使わなければ錆び、停滞した水は腐るか凍る。才能も使わなければ失われる。",
    speaker: "レオナルド・ダ・ヴィンチ",
    source: "手稿（コーデックス）"
  },
  {
    id: "gandhi-forgive",
    text: "弱者は決して許すことができない。許すということは、強者の特質である。",
    speaker: "マハトマ・ガンジー",
    source: "カラチでの会見、週刊誌『ヤング・インディア』（1931年4月2日）"
  },
  {
    id: "mandela-courage",
    text: "勇気とは恐れがないことではなく、恐れに打ち勝つことだと私は知った。",
    speaker: "ネルソン・マンデラ",
    source: "自伝『自由への長い道』（1994年）"
  },
  {
    id: "king-dream",
    text: "私には夢がある。私の四人の幼い子どもたちが、いつか肌の色ではなく、人格の中身によって評価される国に住むという夢が。",
    speaker: "マーティン・ルーサー・キング・ジュニア",
    source: "ワシントン大行進での演説「I Have a Dream」（1963年8月28日）"
  },
  {
    id: "keller-adventure",
    text: "人生は大胆な冒険でなければ、無に等しい。",
    speaker: "ヘレン・ケラー",
    source: "『Let Us Have Faith』（1940年）"
  },
  {
    id: "frankl-freedom",
    text: "人間からすべてを奪い去ることができても、ただひとつ奪えないものがある。与えられた状況でどのような態度をとるか、という最後の自由である。",
    speaker: "ヴィクトール・フランクル",
    source: "『夜と霧』（1946年）"
  },
  {
    id: "frank-diary",
    text: "それでもなお、人は心の底ではほんとうに善良だと、私は信じる。",
    speaker: "アンネ・フランク",
    source: "『アンネの日記』1944年7月15日の記述"
  },
  {
    id: "jobs-stanford",
    text: "あなたがたの時間は限られている。だから他人の人生を生きて、それを無駄にしてはいけない。",
    speaker: "スティーブ・ジョブズ",
    source: "スタンフォード大学卒業式スピーチ（2005年6月12日）"
  },
  {
    id: "kennedy-ask",
    text: "国があなたのために何ができるかを問うのではなく、あなたが国のために何ができるかを問うてほしい。",
    speaker: "ジョン・F・ケネディ",
    source: "大統領就任演説（1961年1月20日）"
  },
  {
    id: "fdr-fear",
    text: "われわれが恐れなければならないのは、恐れそのものだけである。",
    speaker: "フランクリン・D・ルーズベルト",
    source: "大統領第一次就任演説（1933年3月4日）"
  },
  {
    id: "churchill-blood",
    text: "私は、血と労苦と涙と汗のほかに捧げるものはない。",
    speaker: "ウィンストン・チャーチル",
    source: "下院での首相就任演説（1940年5月13日）"
  },
  {
    id: "eleanor-cannot",
    text: "自分にはできないと思っていることこそ、やらなければならない。",
    speaker: "エレノア・ルーズベルト",
    source: "『You Learn by Living』（1960年）"
  },
  {
    id: "parks-mind",
    text: "心を決めたとき、恐れは小さくなる。",
    speaker: "ローザ・パークス",
    source: "自伝『Rosa Parks: My Story』（1992年）"
  },
  {
    id: "malala-pen",
    text: "一人の子ども、一人の教師、一冊の本、一本のペンが、世界を変えうる。",
    speaker: "マララ・ユスフザイ",
    source: "国連青年総会での演説（2013年7月12日）"
  },
  {
    id: "tagore-fear",
    text: "心に恐れがなく、頭の高く保たれた国へ、私の祖国よ、目覚めてほしい。",
    speaker: "ラビンドラナート・タゴール",
    source: "詩集『ギタンジャリ』第35篇"
  },
  {
    id: "luxun-silence",
    text: "沈黙の中で爆発するか、沈黙の中で滅びるかだ。",
    speaker: "魯迅",
    source: "『記念劉和珍君』（1926年）"
  },
  {
    id: "camus-sisyphus",
    text: "シジフォスは幸福だと想像しなければならない。",
    speaker: "アルベール・カミュ",
    source: "評論『シジフォスの神話』（1942年）"
  },
  {
    id: "sartre-freedom",
    text: "人間は自由の刑に処せられている。",
    speaker: "ジャン＝ポール・サルトル",
    source: "講演『実存主義はヒューマニズムである』（1946年）"
  },
  {
    id: "beauvoir-second-sex",
    text: "人は女に生まれるのではない。女になるのだ。",
    speaker: "シモーヌ・ド・ボーヴォワール",
    source: "『第二の性』（1949年）"
  },
  {
    id: "wilde-stars",
    text: "われわれはみな溝の中にいる。だが、なかには星を見ている者もいる。",
    speaker: "オスカー・ワイルド",
    source: "戯曲『ウィンダミア卿夫人の扇』（1892年）"
  },
  {
    id: "saint-exupery-heart",
    text: "いちばんたいせつなことは、目に見えない。",
    speaker: "アントワーヌ・ド・サン＝テグジュペリ",
    source: "童話『星の王子さま』（1943年）"
  },
  {
    id: "hemingway-defeat",
    text: "人間は滅ぼすことはできても、打ち負かすことはできない。",
    speaker: "アーネスト・ヘミングウェイ",
    source: "小説『老人と海』（1952年）"
  },
  {
    id: "kafka-axe",
    text: "本は、われわれの内なる凍った海を砕く斧でなければならない。",
    speaker: "フランツ・カフカ",
    source: "オスカー・ポラック宛書簡（1904年1月27日）"
  },
  {
    id: "rilke-questions",
    text: "いまは問いに生きなさい。答えは、まだ生きていない。",
    speaker: "ライナー・マリア・リルケ",
    source: "『若き詩人への手紙』第四信（1903年）"
  },
  {
    id: "hesse-demian",
    text: "鳥は卵から出ようと戦う。卵は世界である。生まれようとする者は、一つの世界を破壊しなければならない。",
    speaker: "ヘルマン・ヘッセ",
    source: "小説『デミアン』（1919年）"
  },
  {
    id: "jung-inside",
    text: "外を見る者は夢見る。内を見る者は目覚める。",
    speaker: "カール・グスタフ・ユング",
    source: "ファニー・バウディッチ宛書簡（1928年）"
  },
  {
    id: "arendt-evil",
    text: "悲しい真実は、たいていの悪は、善にも悪にも決心しない人々によって行われる、ということだ。",
    speaker: "ハンナ・アーレント",
    source: "『精神の生活』（1978年刊）"
  },
  {
    id: "drucker-customer",
    text: "企業の目的は、顧客の創造である。",
    speaker: "ピーター・ドラッカー",
    source: "『現代の経営』（1954年）"
  },
  {
    id: "carson-war",
    text: "自然の中では、何ひとつ単独では存在しない。",
    speaker: "レイチェル・カーソン",
    source: "『沈黙の春』（1962年）"
  },
  {
    id: "chanel-style",
    text: "流行は廃れる。スタイルは残る。",
    speaker: "ココ・シャネル",
    source: "生前のインタヴューで繰り返し述べた言葉"
  },
  {
    id: "bruce-lee-water",
    text: "水になれ、友よ。",
    speaker: "ブルース・リー",
    source: "ピエール・バートンとのテレビ対談（1971年）"
  },
  {
    id: "ali-float",
    text: "蝶のように舞い、蜂のように刺す。",
    speaker: "モハメド・アリ",
    source: "試合前などに用いた自身の言葉（1960年代）"
  },
  {
    id: "tutu-forgive",
    text: "許しがなければ、未来はない。",
    speaker: "デズモンド・トゥトゥ",
    source: "著書『No Future Without Forgiveness』（1999年）"
  },
  {
    id: "suu-kyi-fear",
    text: "人を腐敗させるのは権力そのものではなく、権力を失うことへの恐れである。",
    speaker: "アウンサンスーチー",
    source: "論文『自由からの恐怖』（1991年）"
  },
  {
    id: "vivekananda-chicago",
    text: "私は、寛容と普遍的な受容を世界に教えた宗教に属することを誇りに思う。",
    speaker: "スワミ・ヴィヴェーカーナンダ",
    source: "シカゴ万国宗教会議での演説（1893年9月11日）"
  },
  {
    id: "analects-learn",
    text: "学びて思わざれば則ち罔し。思いて学ばざれば則ち殆し。",
    speaker: "論語・為政",
    source: "『論語』為政"
  },
  {
    id: "laozi-soft",
    text: "天下の至柔は、天下の至堅を馳騁す。",
    speaker: "老子道徳経",
    source: "『老子』第四十三章"
  },
  {
    id: "mencius-self",
    text: "自ら反りみて縮からずんば、千万の人といえども吾往かん。",
    speaker: "孟子・公孫丑",
    source: "『孟子』公孫丑上"
  },
  {
    id: "analects-friend",
    text: "朋あり遠方より来たる、また楽しからずや。",
    speaker: "論語・学而",
    source: "『論語』学而"
  },
  {
    id: "i-ching-change",
    text: "窮すれば変ず。変ずれば通ず。通ずれば久し。",
    speaker: "易経",
    source: "『易経』繫辞下伝"
  },
  {
    id: "great-learning",
    text: "物に本末あり、事に終始あり。先後する所を知れば、則ち道に近し。",
    speaker: "大学",
    source: "『大学』経一章"
  },
  {
    id: "doctrine-mean",
    text: "誠は天の道なり。これを誠にするは人の道なり。",
    speaker: "中庸",
    source: "『中庸』第二十章"
  },
  {
    id: "hyakunin-hitomaro",
    text: "かささぎの渡せる橋に置く霜の白きを見れば夜ぞ更けにける。",
    speaker: "柿本人麻呂",
    source: "『百人一首』三"
  },
  {
    id: "ikenobo-flower",
    text: "花は心、心は花。",
    speaker: "池坊専応",
    source: "『専応口伝』（1543年頃）に見える教え"
  },
  {
    id: "sen-no-rikyu",
    text: "茶の湯とは、ただ湯をわかし茶をたてて飲むばかりなることと知るべし。",
    speaker: "千利休",
    source: "『南方録』覚書"
  },
  {
    id: "bushido-ichi",
    text: "一所懸命に生きよ。仮初の世を、本気で生きよ。",
    speaker: "鎌倉武士の訓",
    source: "中世以来の武士の心得として伝わる格言"
  },
  {
    id: "sappho-beloved",
    text: "ある人は騎兵の列を、ある人は歩兵を、ある人は船を、地上で最も美しいと言う。私は、愛する者こそ最も美しいと言う。",
    speaker: "サッフォー",
    source: "断片16"
  },
  {
    id: "solon-end",
    text: "最後を見るまでは、だれをも幸福と呼ぶな。",
    speaker: "ソロン",
    source: "ヘロドトス『歴史』第1巻、クロイソスとの対話"
  },
  {
    id: "pindar-custom",
    text: "習慣は、すべての王である。",
    speaker: "ピンダロス",
    source: "ヘロドトス『歴史』第3巻が伝える語"
  },
  {
    id: "thucydides-melos",
    text: "強者は、なしうることをなし、弱者は、耐えねばならぬことを耐える。",
    speaker: "トゥキディデス",
    source: "『戦史』第5巻（メロス対談）"
  },
  {
    id: "pericles-funeral",
    text: "幸福の秘密は自由であり、自由の秘密は勇気である。",
    speaker: "ペリクレス",
    source: "トゥキディデス『戦史』第2巻、葬送演説"
  },
  {
    id: "sophocles-wonder",
    text: "不思議なものは多い。しかし、人間ほど不思議なものはない。",
    speaker: "ソフォクレス",
    source: "悲劇『アンティゴネ』"
  },
  {
    id: "hippocrates-art",
    text: "人生は短く、技は長い。",
    speaker: "ヒポクラテス",
    source: "『箴言』第1章"
  },
  {
    id: "euclid-road",
    text: "幾何学に、王者のための特別な道はない。",
    speaker: "ユークリッド",
    source: "プロクロス『原論第1巻への注釈』に伝わる、プトレマイオスへの返答"
  },
  {
    id: "archimedes-lever",
    text: "立脚点を与えてくれ。そうすれば、地球を動かしてみせよう。",
    speaker: "アルキメデス",
    source: "パップス『数学集成』に伝わる言葉"
  },
  {
    id: "epicurus-death",
    text: "死は、われわれにとって何ものでもない。われわれがいるあいだ死は来ず、死が来たときには、われわれはもういない。",
    speaker: "エピクロス",
    source: "『メノイケウス宛の手紙』"
  },
  {
    id: "diogenes-sun",
    text: "日光をさえぎらないでくれ。",
    speaker: "ディオゲネス",
    source: "ディオゲネス・ラエルティオス『哲学者列伝』。アレクサンドロスに答えた言葉"
  },
  {
    id: "cicero-history",
    text: "歴史は、人生の教師である。",
    speaker: "キケロ",
    source: "『弁論家について』第2巻"
  },
  {
    id: "vergil-fortune",
    text: "運命は、勇敢な者を助ける。",
    speaker: "ウェルギリウス",
    source: "『アエネイス』第10巻"
  },
  {
    id: "ovid-time",
    text: "時は、すべてのものを食い尽くす。",
    speaker: "オウィディウス",
    source: "『変身物語』第15巻"
  },
  {
    id: "juvenal-mind",
    text: "祈るべきは、健全な身体に、健全な精神が宿ることである。",
    speaker: "ユウェナリス",
    source: "『諷刺詩』第10編"
  },
  {
    id: "calgacus-peace",
    text: "彼らは荒野を作り、それを平和と呼ぶ。",
    speaker: "カルガクス",
    source: "タキトゥス『アグリコラ』30"
  },
  {
    id: "augustine-rest",
    text: "あなたはわれわれを、あなたに向けて創られた。われわれの心は、あなたの内に憩うまで安らぎを得ない。",
    speaker: "アウグスティヌス",
    source: "『告白』第1巻"
  },
  {
    id: "boethius-memory",
    text: "不幸のうちで最も重いのは、かつて幸福であったという記憶である。",
    speaker: "ボエティウス",
    source: "『哲学の慰め』第2巻"
  },
  {
    id: "aquinas-grace",
    text: "恩寵は自然を壊さず、これを完成する。",
    speaker: "トマス・アクィナス",
    source: "『神学大全』第1部"
  },
  {
    id: "kempis-peace",
    text: "まず自分のうちに平和を保て。そうすれば、他の人にも平和をもたらすことができる。",
    speaker: "トマス・ア・ケンピス",
    source: "『キリストに倣いて』"
  },
  {
    id: "machiavelli-prophet",
    text: "武装した予言者はすべて勝利し、武装しない予言者は滅びた。",
    speaker: "ニッコロ・マキャヴェッリ",
    source: "『君主論』第6章"
  },
  {
    id: "more-sheep",
    text: "あなたがたの羊は、かつては穏やかで、わずかしか食べなかった。今では人を食い尽くすほどになった。",
    speaker: "トマス・モア",
    source: "『ユートピア』第1巻"
  },
  {
    id: "erasmus-war",
    text: "戦争は、それを経験したことのない者にこそ、甘美に見える。",
    speaker: "デジデリウス・エラスムス",
    source: "『格言集』"
  },
  {
    id: "galileo-book",
    text: "宇宙という書物は、数学の言語で書かれている。",
    speaker: "ガリレオ・ガリレイ",
    source: "『偽金鑑識官』（1623年）"
  },
  {
    id: "hobbes-life",
    text: "人間の生は、孤独で、貧しく、汚く、残忍で、短い。",
    speaker: "トマス・ホッブズ",
    source: "『リヴァイアサン』第13章"
  },
  {
    id: "locke-paper",
    text: "心は、何も書かれていない白紙のようなものである。",
    speaker: "ジョン・ロック",
    source: "『人間知性論』"
  },
  {
    id: "leibniz-world",
    text: "神の選んだこの世界は、可能な世界のうちで最善の世界である。",
    speaker: "ゴットフリート・ライプニッツ",
    source: "『弁神論』"
  },
  {
    id: "hume-passion",
    text: "理性は情念の奴隷であり、またそうあるべきだ。",
    speaker: "デイヴィッド・ヒューム",
    source: "『人性論』第2巻第3部"
  },
  {
    id: "burke-partnership",
    text: "社会とは、死者と、生きている者と、これから生まれてくる者との共同である。",
    speaker: "エドマンド・バーク",
    source: "『フランス革命の省察』（1790年）"
  },
  {
    id: "paine-crisis",
    text: "今は、人の魂を試す時代である。",
    speaker: "トマス・ペイン",
    source: "『アメリカの危機』（1776年12月23日）"
  },
  {
    id: "madison-ambition",
    text: "野心は、野心をもって対抗させねばならない。",
    speaker: "ジェイムズ・マディソン",
    source: "『ザ・フェデラリスト』第51篇"
  },
  {
    id: "henry-liberty",
    text: "私に自由を与えよ。しからずんば、死を与えよ。",
    speaker: "パトリック・ヘンリー",
    source: "バージニア議会での演説（1775年）。ウィリアム・ワートが証言をもとに再構成"
  },
  {
    id: "abigail-ladies",
    text: "ご婦人方のことを忘れず、祖先の男たちよりも寛大であってください。",
    speaker: "アビゲイル・アダムズ",
    source: "夫ジョン・アダムズ宛の書簡（1776年3月31日）"
  },
  {
    id: "pope-forgive",
    text: "誤るのは人の常であり、許すのは神の業である。",
    speaker: "アレクサンダー・ポープ",
    source: "詩『批評論』（1711年）"
  },
  {
    id: "johnson-patriot",
    text: "愛国心は、ならず者の最後の逃げ込み場所だ。",
    speaker: "サミュエル・ジョンソン",
    source: "ボズウェル『ジョンソン伝』、1775年4月7日の会話"
  },
  {
    id: "smith-dinner",
    text: "われわれが食事にありつけるのは、肉屋やパン屋の博愛からではなく、彼ら自身の利益への配慮からである。",
    speaker: "アダム・スミス",
    source: "『国富論』第1編第2章"
  },
  {
    id: "wollstonecraft-reason",
    text: "私は、女性が理性ある存在として扱われることを願う。そうであって初めて、社会は正しくなる。",
    speaker: "メアリ・ウルストンクラフト",
    source: "『女性の権利の擁護』（1792年）"
  },
  {
    id: "stanton-equal",
    text: "われわれは、これらの真理を自明とする。すべての男女は、平等に創られている。",
    speaker: "エリザベス・キャディ・スタントン",
    source: "「感情の宣言」（1848年、セネカ・フォールズ）"
  },
  {
    id: "anthony-right",
    text: "私は、市民としての権利を行使したまでである。それ以上でも、それ以下でもない。",
    speaker: "スーザン・B・アンソニー",
    source: "投票のかどでの法廷陳述（1873年）"
  },
  {
    id: "tubman-choice",
    text: "私に残された道は、二つに一つだった。自由か、死か。",
    speaker: "ハリエット・タブマン",
    source: "サラ・ブラッドフォード『ハリエット・タブマンの情景』（1869年）に残る言葉"
  },
  {
    id: "elizabeth-heart",
    text: "私は女の弱い体を持つ。しかし、王の心と胃袋を持つ。",
    speaker: "エリザベス1世",
    source: "ティルベリーでの演説（1588年）"
  },
  {
    id: "pizan-learn",
    text: "女が劣っているのではない。学ぶ機会を奪われているのだ。",
    speaker: "クリスティーヌ・ド・ピザン",
    source: "『女の都』（1405年）"
  },
  {
    id: "luther-conscience",
    text: "私の良心は、神の言葉に捉えられている。私は、何も取り消すことができない。",
    speaker: "マルティン・ルター",
    source: "ヴォルムス帝国議会での答弁（1521年）"
  },
  {
    id: "nelson-duty",
    text: "イングランドは、各員がその義務を尽くすことを期待する。",
    speaker: "ホレーショ・ネルソン",
    source: "トラファルガー海戦で掲げた信号（1805年10月21日）"
  },
  {
    id: "hegel-owl",
    text: "ミネルバの梟は、黄昏が来て初めて飛び立つ。",
    speaker: "ゲオルク・ヴィルヘルム・フリードリヒ・ヘーゲル",
    source: "『法の哲学』序文"
  },
  {
    id: "schopenhauer-swing",
    text: "人生は、苦痛と退屈のあいだを、振り子のように揺れる。",
    speaker: "アルトゥル・ショーペンハウアー",
    source: "『幸福について』"
  },
  {
    id: "engels-freedom",
    text: "自由とは、必然性を洞察することである。",
    speaker: "フリードリヒ・エンゲルス",
    source: "『反デューリング論』"
  },
  {
    id: "proudhon-theft",
    text: "所有とは、盗奪である。",
    speaker: "ピエール＝ジョゼフ・プルードン",
    source: "『所有とは何か』（1840年）"
  },
  {
    id: "tocqueville-tyranny",
    text: "多数者の暴政は、君主一人の暴政に劣らず恐るべきものだ。",
    speaker: "アレクシ・ド・トクヴィル",
    source: "『アメリカのデモクラシー』"
  },
  {
    id: "bentham-greatest",
    text: "最大多数の最大幸福こそ、善悪を測る尺度である。",
    speaker: "ジェレミ・ベンサム",
    source: "『道徳および立法の諸原理序説』（1789年）"
  },
  {
    id: "huxley-fact",
    text: "科学の大きな悲劇は、美しい仮説が、一つの醜い事実によって殺されることだ。",
    speaker: "トマス・ヘンリー・ハクスリー",
    source: "講演「生物発生と非発生」（1870年）"
  },
  {
    id: "freud-road",
    text: "夢の解釈は、無意識の心的生活を知るための王道である。",
    speaker: "ジークムント・フロイト",
    source: "『夢判断』（1900年）"
  },
  {
    id: "adler-meaning",
    text: "人は、経験そのものによってではなく、その経験に与える意味によって形づくられる。",
    speaker: "アルフレート・アドラー",
    source: "『人生の意味の心理学』"
  },
  {
    id: "nobel-will",
    text: "私の遺産は、前年に人類へ最大の恩恵をもたらした人々への賞に充てられたい。",
    speaker: "アルフレッド・ノーベル",
    source: "遺言（1895年11月27日）"
  },
  {
    id: "carnegie-rich",
    text: "富を抱えたまま死ぬ者は、不名誉な死に方をする。",
    speaker: "アンドリュー・カーネギー",
    source: "論文「富の福音」（1889年）"
  },
  {
    id: "lovelace-order",
    text: "解析機関は、われわれが命じ方を知っていることは何でもできる。しかし、命じられぬことを自分から生み出すことはない。",
    speaker: "エイダ・ラブレス",
    source: "チャールズ・バベッジの解析機関への注記（1843年）"
  },
  {
    id: "beethoven-fate",
    text: "私は、運命の喉首をつかんでやる。",
    speaker: "ルートヴィヒ・ヴァン・ベートーヴェン",
    source: "フランツ・ヴェーゲラー宛書簡（1801年11月16日）"
  },
  {
    id: "cezanne-geometry",
    text: "自然を、円柱と球と円錐によって扱いなさい。",
    speaker: "ポール・セザンヌ",
    source: "エミール・ベルナール宛書簡（1904年）"
  },
  {
    id: "matisse-calm",
    text: "私が夢見るのは、均衡と純粋さと静けさの芸術である。",
    speaker: "アンリ・マティス",
    source: "「画家のノート」（1908年）"
  },
  {
    id: "kahlo-subject",
    text: "私は自分を描く。しばしば一人だからであり、自分が最もよく知る主題だからだ。",
    speaker: "フリーダ・カーロ",
    source: "画業について述べた言葉"
  },
  {
    id: "okeeffe-flower",
    text: "だれも花を本当に見ようとしない。だから私は大きく描き、見ざるを得なくする。",
    speaker: "ジョージア・オキーフ",
    source: "花を大きく描く理由についての自注"
  },
  {
    id: "sullivan-form",
    text: "形態は、機能に従う。",
    speaker: "ルイス・サリヴァン",
    source: "論文「高層のオフィスビルを芸術的に考察する」（1896年）"
  },
  {
    id: "corbusier-machine",
    text: "住宅は、住むための機械である。",
    speaker: "ル・コルビュジエ",
    source: "『建築をめざして』（1923年）"
  },
  {
    id: "stravinsky-limit",
    text: "課す制約が多いほど、精神を縛る鎖から、それだけ自由になる。",
    speaker: "イーゴリ・ストラヴィンスキー",
    source: "『音楽の詩学』（1942年）"
  },
  {
    id: "ellington-good",
    text: "音楽に種類の差はない。よい音楽と、それ以外があるだけだ。",
    speaker: "デューク・エリントン",
    source: "インタビューで述べた言葉"
  },
  {
    id: "armstrong-ask",
    text: "それを聞かねば分からないのなら、説明しても分からないだろう。",
    speaker: "ルイ・アームストロング",
    source: "ジャズとは何かと問われたときの返答として伝わる"
  },
  {
    id: "milton-mind",
    text: "心は、それ自身のうちに場所を持つ。地獄を天国にも、天国を地獄にも変えうる。",
    speaker: "ジョン・ミルトン",
    source: "『失楽園』第1巻"
  },
  {
    id: "blake-grain",
    text: "一粒の砂に世界を見、一輪の野の花に天国を見る。",
    speaker: "ウィリアム・ブレイク",
    source: "詩「無垢の予兆」"
  },
  {
    id: "wordsworth-child",
    text: "子は、大人の父である。",
    speaker: "ウィリアム・ワーズワース",
    source: "詩「わが心は躍る」"
  },
  {
    id: "keats-urn",
    text: "美は真であり、真は美である。",
    speaker: "ジョン・キーツ",
    source: "詩「ギリシアの壺に寄せるオード」"
  },
  {
    id: "shelley-poets",
    text: "詩人は、世に認められざる立法者である。",
    speaker: "パーシー・ビッシュ・シェリー",
    source: "『詩の擁護』（1821年）"
  },
  {
    id: "byron-stranger",
    text: "真実は、小説よりも奇である。",
    speaker: "ジョージ・ゴードン・バイロン",
    source: "詩『ドン・ジュアン』第14歌"
  },
  {
    id: "dickens-times",
    text: "それは、最良の時代であり、最悪の時代だった。",
    speaker: "チャールズ・ディケンズ",
    source: "小説『二都物語』（1859年）冒頭"
  },
  {
    id: "austen-truth",
    text: "相当の財産を持つ独身の男性には、妻が必要なに違いない。これは、広く認められた真実である。",
    speaker: "ジェーン・オースティン",
    source: "小説『高慢と偏見』（1813年）冒頭"
  },
  {
    id: "bronte-net",
    text: "私は鳥ではない。どんな網にもかからない。私は、独立した意志を持つ自由な人間だ。",
    speaker: "シャーロット・ブロンテ",
    source: "小説『ジェイン・エア』第23章"
  },
  {
    id: "eliot-unhistoric",
    text: "世界がよくなっていくことの一部は、歴史に名を残さない行為にかかっている。",
    speaker: "ジョージ・エリオット",
    source: "小説『ミドルマーチ』（1871年）結末"
  },
  {
    id: "woolf-room",
    text: "女性が小説を書くためには、自分の部屋と、年に五百ポンドがいる。",
    speaker: "ヴァージニア・ウルフ",
    source: "『自分の部屋』（1929年）"
  },
  {
    id: "balzac-fortune",
    text: "原因の見えない大きな財産の秘密は、うまくやられたために忘れられた犯罪である。",
    speaker: "オノレ・ド・バルザック",
    source: "小説『ゴリオ爺さん』"
  },
  {
    id: "baudelaire-intoxication",
    text: "常に酔っていなければいけない。酒に、詩に、徳に、何に酔ってもよい。",
    speaker: "シャルル・ボードレール",
    source: "散文詩「酔え」"
  },
  {
    id: "rimbaud-other",
    text: "私とは、他者である。",
    speaker: "アルチュール・ランボー",
    source: "ジョルジュ・イザンバール宛書簡（1871年5月）"
  },
  {
    id: "proust-eyes",
    text: "真の発見の旅とは、新しい土地を訪れることではない。他者の目を通して、宇宙を見ることである。",
    speaker: "マルセル・プルースト",
    source: "『失われた時を求めて』「囚われの女」"
  },
  {
    id: "ibsen-lonely",
    text: "最も強い人間とは、最も孤独に立つ者のことだ。",
    speaker: "ヘンリック・イプセン",
    source: "戯曲『人民の敵』"
  },
  {
    id: "gogol-mirror",
    text: "顔が曲がっているなら、鏡を責めるな。",
    speaker: "ニコライ・ゴーゴリ",
    source: "戯曲『検察官』題辞"
  },
  {
    id: "zola-accuse",
    text: "私は弾劾する。",
    speaker: "エミール・ゾラ",
    source: "公開書簡「私は弾劾する」（1898年1月13日）"
  },
  {
    id: "solzhenitsyn-heart",
    text: "善と悪を分ける線は、国家のあいだにあるのではない。すべての人間の心のただ中を通っている。",
    speaker: "アレクサンドル・ソルジェニーツィン",
    source: "『収容所群島』"
  },
  {
    id: "borges-library",
    text: "私は常に、楽園とは図書館のかたちをしていると思ってきた。",
    speaker: "ホルヘ・ルイス・ボルヘス",
    source: "詩とエッセイのなかで繰り返した言葉"
  },
  {
    id: "marquez-wish",
    text: "愛が真実であり、幸福がありうる。そのような世界を、私は願う。",
    speaker: "ガブリエル・ガルシア＝マルケス",
    source: "ノーベル賞受賞講演（1982年）"
  },
  {
    id: "weil-attention",
    text: "注意とは、精神の最も純粋な寛大さである。",
    speaker: "シモーヌ・ヴェイユ",
    source: "「学業の正しい用い方についての省察」"
  },
  {
    id: "luxemburg-dissent",
    text: "自由とは、常に、異なる考えを持つ者の自由である。",
    speaker: "ローザ・ルクセンブルク",
    source: "『ロシア革命論』（1918年）"
  },
  {
    id: "brecht-heroes",
    text: "英雄を必要とする国は、不幸な国だ。",
    speaker: "ベルトルト・ブレヒト",
    source: "戯曲『ガリレイの生涯』"
  },
  {
    id: "sima-death",
    text: "人はみな、一度は死ぬ。その死が泰山より重いこともあれば、鴻毛より軽いこともある。",
    speaker: "司馬遷",
    source: "『報任安書』"
  },
  {
    id: "quyuan-search",
    text: "道は遠く長い。私は上へも下へも、求め探そう。",
    speaker: "屈原",
    source: "『楚辞』離騒"
  },
  {
    id: "tao-chrysanthemum",
    text: "東の籬のもとで菊を摘み、悠然として南山を見る。",
    speaker: "陶淵明",
    source: "詩「飲酒」其五"
  },
  {
    id: "dufu-river",
    text: "国は破れても、山河は残る。",
    speaker: "杜甫",
    source: "詩「春望」"
  },
  {
    id: "libai-frost",
    text: "寝床の前に月の光を見る。これは地上の霜かと、疑う。",
    speaker: "李白",
    source: "詩「静夜思」"
  },
  {
    id: "bai-regret",
    text: "天も地も、いつかは尽きる。この恨みだけは、いつまでも尽きない。",
    speaker: "白居易",
    source: "詩「長恨歌」"
  },
  {
    id: "sushi-moon",
    text: "人には悲しみと喜び、別れと出会いがあり、月には陰りと晴れ、満ちと欠けがある。",
    speaker: "蘇軾",
    source: "詞「水調歌頭」"
  },
  {
    id: "caocao-song",
    text: "酒を前に、歌をうたおう。人生は、どれほどの長さであろうか。",
    speaker: "曹操",
    source: "詩「短歌行」"
  },
  {
    id: "wentianxiang-heart",
    text: "古来、死なない人などいない。誠の心を残して、歴史を照らそう。",
    speaker: "文天祥",
    source: "詩「過零丁洋」"
  },
  {
    id: "wang-knowing",
    text: "知ることは行うことの始めであり、行うことは知ることの完成である。",
    speaker: "王陽明",
    source: "『伝習録』"
  },
  {
    id: "zhuxi-spirit",
    text: "精神が一つのことに至れば、何事も成らぬことはない。",
    speaker: "朱熹",
    source: "『朱子語類』"
  },
  {
    id: "hanyu-teacher",
    text: "弟子は必ずしも師に劣らず、師も必ずしも弟子より賢くはない。",
    speaker: "韓愈",
    source: "『師説』"
  },
  {
    id: "mozi-benefit",
    text: "人を愛する者を人も愛し、人を利する者を人も利する。",
    speaker: "墨子",
    source: "『墨子』兼愛"
  },
  {
    id: "sunyatsen-revolution",
    text: "革命は、いまだ成功していない。同志は、なお努力しなければならない。",
    speaker: "孫文",
    source: "遺言（1925年）"
  },
  {
    id: "hushi-problems",
    text: "問題をもっと研究し、主義をあまり語るな。",
    speaker: "胡適",
    source: "論文「問題を多く研究し、主義を少なく語れ」（1919年）"
  },
  {
    id: "saicho-corner",
    text: "一隅を照らす。これすなわち国宝なり。",
    speaker: "最澄",
    source: "『山家学生式』"
  },
  {
    id: "tsurayuki-diary",
    text: "男もすなる日記といふものを、女もしてみむとてするなり。",
    speaker: "紀貫之",
    source: "『土佐日記』冒頭"
  },
  {
    id: "norinaga-cherry",
    text: "しきしまの大和心を人問はば、朝日に匂ふ山桜花。",
    speaker: "本居宣長",
    source: "自詠の歌"
  },
  {
    id: "zeami-shoshin",
    text: "初心、忘るべからず。",
    speaker: "世阿弥",
    source: "『花鏡』"
  },
  {
    id: "takasugi-heart",
    text: "おもしろきこともなき世をおもしろく、すみなすものは心なりけり。",
    speaker: "高杉晋作",
    source: "高杉晋作の歌"
  },
  {
    id: "saigo-needless",
    text: "命もいらず、名もいらず、官位も金もいらぬ人は、始末に困るものなり。",
    speaker: "西郷隆盛",
    source: "『南洲翁遺訓』"
  },
  {
    id: "katsu-conduct",
    text: "行蔵は我に存す。毀誉は他人の主張に任す。",
    speaker: "勝海舟",
    source: "自らの書に残した語"
  },
  {
    id: "hashimoto-childish",
    text: "まず、稚い心を去れ。",
    speaker: "橋本左内",
    source: "『啓発録』"
  },
  {
    id: "sakuma-motto",
    text: "東洋の道徳、西洋の芸術。",
    speaker: "佐久間象山",
    source: "佐久間象山の標語"
  },
  {
    id: "niijima-conscience",
    text: "知識と良心とを兼ね備えて、初めて完全な学問というべきである。",
    speaker: "新島襄",
    source: "「同志社大学設立の旨意」（1888年）の主張"
  },
  {
    id: "raicho-sun",
    text: "元始、女性は太陽であった。",
    speaker: "平塚らいてう",
    source: "『青鞜』創刊の辞（1911年）"
  },
  {
    id: "ogai-name",
    text: "余は、石見人森林太郎として死なんと欲す。",
    speaker: "森鷗外",
    source: "遺言（1922年）"
  },
  {
    id: "dazai-sorry",
    text: "生まれて、すみません。",
    speaker: "太宰治",
    source: "『二十世紀旗手』（1936年）"
  },
  {
    id: "ango-fall",
    text: "生きよ、堕ちよ。",
    speaker: "坂口安吾",
    source: "『堕落論』（1946年）"
  },
  {
    id: "misuzu-all",
    text: "みんなちがって、みんないい。",
    speaker: "金子みすゞ",
    source: "詩「私と小鳥と鈴と」"
  },
  {
    id: "santoka-blue",
    text: "分け入っても、分け入っても、青い山。",
    speaker: "種田山頭火",
    source: "自由律の句"
  },
  {
    id: "hosai-alone",
    text: "せきをしても、一人。",
    speaker: "尾崎放哉",
    source: "自由律の句"
  },
  {
    id: "sakutaro-france",
    text: "ふらんすへ行きたしと思へども、ふらんすはあまりに遠し。",
    speaker: "萩原朔太郎",
    source: "詩「旅上」（『純情小曲集』）"
  },
  {
    id: "ryokan-disaster",
    text: "災難に逢う時節には、災難に逢うがよく候。",
    speaker: "良寛",
    source: "山田杜皐宛の手紙"
  },
  {
    id: "issa-fly",
    text: "やれ打つな、蠅が手をすり、足をする。",
    speaker: "小林一茶",
    source: "小林一茶の句"
  },
  {
    id: "buson-houses",
    text: "さみだれや、大河を前に家二軒。",
    speaker: "与謝蕪村",
    source: "与謝蕪村の句"
  },
  {
    id: "hayashi-flower",
    text: "花の命は短くて、苦しきことのみ多かりき。",
    speaker: "林芙美子",
    source: "『放浪記』（1930年）冒頭"
  },
  {
    id: "makino-weed",
    text: "雑草という草はない。",
    speaker: "牧野富太郎",
    source: "植物を語るなかで繰り返した言葉"
  },
  {
    id: "taro-explosion",
    text: "芸術は爆発だ。",
    speaker: "岡本太郎",
    source: "テレビ出演や著作で繰り返した言葉"
  },
  {
    id: "nagashima-eternal",
    text: "わが巨人軍は、永久に不滅です。",
    speaker: "長嶋茂雄",
    source: "引退セレモニー（1974年10月14日）"
  },
  {
    id: "ichiro-small",
    text: "小さいことを積み重ねることが、とんでもないところへ行くただ一つの道だ。",
    speaker: "イチロー",
    source: "記者会見で述べた言葉"
  },
  {
    id: "wittgenstein-silence",
    text: "語りえぬものについては、沈黙しなければならない。",
    speaker: "ルートヴィヒ・ヴィトゲンシュタイン",
    source: "『論理哲学論考』命題7"
  },
  {
    id: "russell-passions",
    text: "私を動かしてきたのは、愛への渇望と、知識の探求と、人の苦しみへの同情である。",
    speaker: "バートランド・ラッセル",
    source: "『自叙伝』序文"
  },
  {
    id: "popper-falsify",
    text: "科学の理論は、反証できるのでなければならない。",
    speaker: "カール・ポパー",
    source: "『科学的発見の論理』（1934年）"
  },
  {
    id: "turing-game",
    text: "機械は考えることができるか、という問いは、議論に値しないほど意味がない。代わりに、模倣ゲームを考えよう。",
    speaker: "アラン・チューリング",
    source: "論文「計算する機械と知性」（1950年）"
  },
  {
    id: "dijkstra-bugs",
    text: "プログラムのテストは、誤りがあることを示せても、誤りがないことを示すことはできない。",
    speaker: "エドガー・ダイクストラ",
    source: "「構造化プログラミングについてのノート」"
  },
  {
    id: "hopper-always",
    text: "最も危険な言葉は、「うちでは、いつもこうしてきた」である。",
    speaker: "グレース・ホッパー",
    source: "講演で繰り返した言葉"
  },
  {
    id: "kay-invent",
    text: "未来を予測する最良の方法は、それを発明することだ。",
    speaker: "アラン・ケイ",
    source: "1971年頃からの発言"
  },
  {
    id: "berners-everyone",
    text: "これは、すべての人のためのものだ。",
    speaker: "ティム・バーナーズ＝リー",
    source: "ロンドン五輪開会式でのメッセージ（2012年）。ワールドワイドウェブについて"
  },
  {
    id: "fromm-art",
    text: "愛は技術だろうか。もしそうなら、知識と努力とを必要とする。",
    speaker: "エーリヒ・フロム",
    source: "『愛するということ』（1956年）冒頭"
  },
  {
    id: "buber-meeting",
    text: "すべての現実の生は、出会いである。",
    speaker: "マルティン・ブーバー",
    source: "『我と汝』（1923年）"
  },
  {
    id: "levinas-face",
    text: "他者の顔は、殺すな、と呼びかけてくる。",
    speaker: "エマニュエル・レヴィナス",
    source: "『全体性と無限』（1961年）"
  },
  {
    id: "freire-together",
    text: "だれも、他の人を一方的に解放することはできない。人は、共に自らを解放する。",
    speaker: "パウロ・フレイレ",
    source: "『被抑圧者の教育学』（1968年）"
  },
  {
    id: "baldwin-faced",
    text: "直面したことすべてが変わるわけではない。しかし、直面しなければ、何も変わらない。",
    speaker: "ジェイムズ・ボールドウィン",
    source: "エッセイ「耐えうるかぎりの真実」（1962年）"
  },
  {
    id: "morrison-language",
    text: "われわれは死ぬ。それが生の意味かもしれない。しかしわれわれは言葉を紡ぐ。それが、生の尺度かもしれない。",
    speaker: "トニ・モリスン",
    source: "ノーベル賞受賞講演（1993年）"
  },
  {
    id: "dalai-kindness",
    text: "私の宗教は、優しさである。",
    speaker: "ダライ・ラマ14世",
    source: "講話で繰り返してきた言葉"
  },
  {
    id: "thich-step",
    text: "平和は、一歩ごとに、すでにここにある。",
    speaker: "ティク・ナット・ハン",
    source: "著作『歩むごとに平和は訪れる』および説法"
  },
  {
    id: "teresa-smile",
    text: "平和は、微笑みから始まる。",
    speaker: "マザー・テレサ",
    source: "ノーベル賞受賞講演（1979年）などで述べた言葉"
  },
  {
    id: "degaulle-battle",
    text: "フランスは、一つの戦いに敗れた。しかし、戦争に敗れたのではない。",
    speaker: "シャルル・ド・ゴール",
    source: "ロンドンからの呼びかけ（1940年）。ポスターおよび後に公刊したテキスト"
  },
  {
    id: "havel-hope",
    text: "希望とは、うまくいくという確信ではない。意味があるから、それをなすという確信である。",
    speaker: "ヴァーツラフ・ハヴェル",
    source: "インタヴュー集『Disturbing the Peace』"
  },
  {
    id: "nehru-tryst",
    text: "何年も前に、われわれは運命と約束を交わした。今、その誓いを果たす時が来た。",
    speaker: "ジャワハルラール・ネルー",
    source: "独立前夜の演説（1947年8月14日）"
  },
  {
    id: "ambedkar-organize",
    text: "学べ。声を上げよ。組織せよ。",
    speaker: "ビームラーオ・アンベドカル",
    source: "運動のなかで用いた標語"
  },
  {
    id: "yunus-poverty",
    text: "貧困は、貧しい人々が作ったのではない。われわれが仕組んだ制度が、作ったのだ。",
    speaker: "ムハマド・ユヌス",
    source: "ノーベル賞受賞講演（2006年）"
  },
  {
    id: "maathai-seed",
    text: "木を一本植えることは、平和の種を植えることでもある。",
    speaker: "ワンガリ・マータイ",
    source: "ノーベル賞受賞講演（2004年）の趣旨"
  },
  {
    id: "mcclintock-listen",
    text: "見るための時間と、対象が語ることを聞く忍耐とがいる。",
    speaker: "バーバラ・マクリントック",
    source: "ノーベル賞受賞講演（1983年）"
  },
  {
    id: "montessori-child",
    text: "子どもが自分でできることを、その子から奪ってはならない。",
    speaker: "マリア・モンテッソーリ",
    source: "教育論のなかで繰り返した原則"
  },
  {
    id: "sontag-photograph",
    text: "写真を撮ることは、撮られたものを自分のものにすることだ。",
    speaker: "スーザン・ソンタグ",
    source: "『写真論』（1977年）"
  },
  {
    id: "maslow-hammer",
    text: "金槌しか持たない者には、すべてのものが釘に見える。",
    speaker: "エイブラハム・マズロー",
    source: "『科学の心理学』（1966年）"
  },
  {
    id: "bonhoeffer-cheap",
    text: "安価な恵みは、教会の致命的な敵である。",
    speaker: "ディートリヒ・ボンヘッファー",
    source: "『キリストに従う』（1937年）"
  },
  {
    id: "niemoller-left",
    text: "そして彼らが私を連れていったとき、私のために声を上げる者は、もう残っていなかった。",
    speaker: "マルティン・ニーメラー",
    source: "第二次大戦後の講演で語った省察"
  },
  {
    id: "wiesel-indifference",
    text: "愛の反対は、憎しみではない。無関心である。",
    speaker: "エリ・ヴィーゼル",
    source: "講演やインタヴューで述べた言葉"
  },
  {
    id: "ravi-veda",
    text: "真理は一つである。賢者は、それを多くの名で呼ぶ。",
    speaker: "リグ・ヴェーダ",
    source: "『リグ・ヴェーダ』第1巻第164詩"
  },
  {
    id: "krishna-fruit",
    text: "汝に権利があるのは、行為に対してであり、行為の結果に対してではない。",
    speaker: "クリシュナ",
    source: "『バガヴァッド・ギーター』第2章47"
  },
  {
    id: "ibnkhaldun-generations",
    text: "王朝の勢いは、おおむね三代を超えては続かない。",
    speaker: "イブン・ハルドゥーン",
    source: "『歴史序説』"
  },
  {
    id: "buffon-patience",
    text: "天才とは、より大きな忍耐の力にほかならない。",
    speaker: "ジョルジュ＝ルイ・ルクレール・ド・ビュフォン",
    source: "言葉として伝わり、後の自然誌家が記録した語"
  },
  {
    id: "gauss-queen",
    text: "数学は科学の女王であり、数論は数学の女王である。",
    speaker: "カール・フリードリヒ・ガウス",
    source: "ヴォルタースハウゼンによる伝記に残る言葉"
  },
  {
    id: "holdelin-danger",
    text: "危険のあるところ、救うものもまた育つ。",
    speaker: "フリードリヒ・ヘルダーリン",
    source: "詩「パトモス」"
  },
  {
    id: "foucault-sand",
    text: "人間は、海辺の砂に描かれた顔のように、消え去るだろう。",
    speaker: "ミシェル・フーコー",
    source: "『言葉と物』（1966年）結び"
  },
  {
    id: "rawls-justice",
    text: "正義は、社会制度の第一の徳である。",
    speaker: "ジョン・ロールズ",
    source: "『正義論』（1971年）冒頭"
  },
  {
    id: "keynes-long",
    text: "長期的に見れば、われわれはみな死んでいる。",
    speaker: "ジョン・メイナード・ケインズ",
    source: "『貨幣改革論』（1923年）"
  },
  {
    id: "sen-freedom",
    text: "発展とは、人々が実際に享受できる自由を広げることである。",
    speaker: "アマルティア・セン",
    source: "『自由と経済開発』（1999年）"
  },
  {
    id: "marti-humanity",
    text: "祖国とは、人類のことである。",
    speaker: "ホセ・マルティ",
    source: "著作のなかで用いた標語"
  },
  {
    id: "sorjuana-knowledge",
    text: "咎めるなら、女であることではなく、知ろうとしたことを咎めよ。",
    speaker: "ソル・フアナ・イネス・デ・ラ・クルス",
    source: "『ソル・フィロテアへの返答』（1691年）"
  },
  {
    id: "yundongju-shame",
    text: "死ぬ日まで天を仰いで、一点、恥じるところがないように。",
    speaker: "尹東柱",
    source: "詩「序詩」"
  },
  {
    id: "yamanaka-vision",
    text: "ビジョンと、たゆまぬ努力。",
    speaker: "山中伸弥",
    source: "講演で述べる信条"
  },
  {
    id: "achebe-lion",
    text: "狩の話が狩人にしか語られなければ、獅子の側は永久に聞かれない。",
    speaker: "チヌア・アチェベ",
    source: "エッセイで引いたアフリカの諺"
  },
  {
    id: "condorcet-sun",
    text: "太陽が、理性のほかに主人を持たない自由な人々だけを照らす時が、いつか来る。",
    speaker: "ニコラ・ド・コンドルセ",
    source: "『人間精神進歩史』（1795年）"
  },
  {
    id: "picasso-find",
    text: "私は探しているのではない。見つけているのだ。",
    speaker: "パブロ・ピカソ",
    source: "インタビューでの言葉（1920年代以降、繰り返し記録）"
  },
  {
    id: "berlin-two",
    text: "自由には、他者から干渉されない自由と、自らを律して実現する自由とがある。",
    speaker: "アイザイア・バーリン",
    source: "講演「自由の二概念」（1958年）"
  },
  {
    id: "hayek-design",
    text: "経済学の奇妙な課題は、人が設計できると思っていることについて、人がいかに少ししか知らないかを示すことにある。",
    speaker: "フリードリヒ・ハイエク",
    source: "『致命的な思い上がり』"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { QUOTES: QUOTES };
}
