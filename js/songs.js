// 歌。詩・和歌・俳句・漢詩。作者は没後長く、本文はパブリックドメインのもの。
// kind は shi / waka / haiku / kanshi。漢詩は text が原文、yomikudashi が書き下し。
// ネット側の語彙はないので、出し方はストック固定（app.js が source を stock として覚える）。
var SONGS = [
  {
    id: "song-shi-toson-hatsukoi",
    kind: "shi",
    text: "まだあげ初めし前髪の\n林檎のもとに見えしとき\n前にさしたる花櫛の\n花ある君と思ひけり\n\nやさしく白き手をのべて\n林檎をわれにあたへしは\n薄紅の秋の実に\n人こひ初めしはじめなり\n\nわがこゝろなきためいきの\nその髪の毛にかゝるとき\nたのしき恋の盃を\n君が情に酌みしかな\n\n林檎畑の樹の下に\nおのづからなる細道は\n誰が踏みそめしかたみぞと\n問ひたまふこそこひしけれ",
    speaker: "島崎藤村",
    source: "『若菜集』初恋（1897年）"
  },
  {
    id: "song-shi-bansui-kojo",
    kind: "shi",
    text: "春高楼の花の宴\nめぐる盃影さして\n千代の松が枝わけ出でし\nむかしの光いまいづこ。\n\n秋陣営の霜の色\n鳴き行く雁の数見せて\n植うるつるぎに照りそひし\nむかしの光今いづこ。\n\nいま荒城のよはの月\n変らぬ光たがためぞ\n垣に残るはただかづら\n松に歌ふはただあらし。\n\n天上影は変らねど\n栄枯は移る世の姿\n写さんとてか今もなほ\nあゝ荒城の夜半の月。",
    speaker: "土井晩翠",
    source: "『天地有情』荒城の月（1899年）"
  },
  {
    id: "song-shi-sakutaro-take",
    kind: "shi",
    text: "光る地面に竹が生え、\n青竹が生え、\n地下には竹の根が生え、\n根がしだいにほそらみ、\n根の先より繊毛が生え、\nかすかにけぶる繊毛が生え、\nかすかにふるえ。\n\nかたき地面に竹が生え、\n地上にするどく竹が生え、\nまつしぐらに竹が生え、\n凍れる節節りんりんと、\n青空のもとに竹が生え、\n竹、竹、竹が生え。",
    speaker: "萩原朔太郎",
    source: "『月に吠える』竹（1917年）"
  },
  {
    id: "song-shi-sakutaro-tenkei",
    kind: "shi",
    text: "しづかにきしれ四輪馬車、\nほのかに海はあかるみて、\n麦は遠きにながれたり、\nしづかにきしれ四輪馬車。\n光る魚鳥の天景を、\nまた窓青き建築を、\nしづかにきしれ四輪馬車。",
    speaker: "萩原朔太郎",
    source: "『月に吠える』天景（1917年）"
  },
  {
    id: "song-shi-sakutaro-neko",
    kind: "shi",
    text: "まつくろけの猫が二疋、\nなやましいよるの家根のうへで、\nぴんとたてた尻尾のさきから、\n糸のやうなみかづきがかすんでゐる。\n『おわあ、こんばんは』\n『おわあ、こんばんは』\n『おぎやあ、おぎやあ、おぎやあ』\n『おわああ、ここの家の主人は病気です』",
    speaker: "萩原朔太郎",
    source: "『月に吠える』猫（1917年）"
  },
  {
    id: "song-shi-bocho-fukei",
    kind: "shi",
    text: "いちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nかすかなるむぎぶえ\nいちめんのなのはな\n\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nひばりのおしやべり\nいちめんのなのはな\n\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nいちめんのなのはな\nやめるはひるのつき\nいちめんのなのはな",
    speaker: "山村暮鳥",
    source: "『聖三稜玻璃』風景（1915年）"
  },
  {
    id: "song-shi-jugo-koto",
    kind: "shi",
    text: "この明るさのなかへ\nひとつの素朴な琴をおけば\n秋の美くしさに耐えかね\n琴はしずかに鳴りいだすだろう",
    speaker: "八木重吉",
    source: "『貧しき信徒』素朴な琴"
  },
  {
    id: "song-shi-jugo-hana",
    kind: "shi",
    text: "花がふってくると思う\n花がふってくるとおもう\nこの　てのひらにうけとろうとおもう",
    speaker: "八木重吉",
    source: "『貧しき信徒』花がふってくると思う"
  },
  {
    id: "song-shi-kenji-ame",
    kind: "shi",
    text: "雨ニモマケズ\n風ニモマケズ\n雪ニモ夏ノ暑サニモマケヌ\n丈夫ナカラダヲモチ\n慾ハナク\n決シテ瞋ラズ\nイツモシヅカニワラッテヰル\n一日ニ玄米四合ト\n味噌ト少シノ野菜ヲタベ\nアラユルコトヲ\nジブンヲカンジョウニ入レズニ\nヨクミキキシワカリ\nソシテワスレズ\n野原ノ松ノ林ノ蔭ノ\n小サナ萱ブキノ小屋ニヰテ\n東ニ病気ノコドモアレバ\n行ッテ看病シテヤリ\n西ニツカレタ母アレバ\n行ッテソノ稲ノ束ヲ負ヒ\n南ニ死ニサウナ人アレバ\n行ッテコハガラナクテモイヽトイヒ\n北ニケンクヮヤソショウガアレバ\nツマラナイカラヤメロトイヒ\nヒドリノトキハナミダヲナガシ\nサムサノナツハオロオロアルキ\nミンナニデクノボートヨバレ\nホメラレモセズ\nクニモサレズ\nサウイフモノニ\nワタシハナリタイ",
    speaker: "宮沢賢治",
    source: "手帳の詩『雨ニモマケズ』（1931年頃）"
  },
  {
    id: "song-shi-hakushu-karatachi",
    kind: "shi",
    text: "からたちの花が咲いたよ。\n白い白い花が咲いたよ。\n\nからたちのとげはいたいよ。\n青い青い針のとげだよ。\n\nからたちは畑の垣根よ。\nいつもいつもとおる道だよ。\n\nからたちも秋はみのるよ。\nまろいまろい金のたまだよ。\n\nからたちのそばで泣いたよ。\nみんなみんなやさしかつたよ。\n\nからたちの花が咲いたよ。\n白い白い花が咲いたよ。",
    speaker: "北原白秋",
    source: "童謡『からたちの花』（1924年『赤い鳥』、詩集は1926年）"
  },
  {
    id: "song-shi-misuzu-suzuto",
    kind: "shi",
    text: "私が両手をひろげても、\nお空はちっとも飛べないが、\n飛べる小鳥は私のように、\n地面を速くは走れない。\n\n私がからだをゆすっても、\nきれいな音は出ないけど、\nあの鳴る鈴は私のように、\nたくさんな唄は知らないよ。\n\n鈴と、小鳥と、それから私、\nみんなちがって、みんないい。",
    speaker: "金子みすゞ",
    source: "『私と小鳥と鈴と』"
  },
  {
    id: "song-shi-misuzu-tairyo",
    kind: "shi",
    text: "朝焼小焼だ\n大漁だ\n大羽鰮の\n大漁だ。\n\n浜はまつりの\nようだけど\n海のなかでは\n何万の\n鰮のとむらい\nするだろう。",
    speaker: "金子みすゞ",
    source: "『美しい町』大漁"
  },
  {
    id: "song-waka-tenchi-aki",
    kind: "waka",
    text: "秋の田のかりほの庵の苫をあらみ\nわが衣手は露にぬれつつ",
    speaker: "天智天皇",
    source: "『小倉百人一首』一（『後撰和歌集』秋）"
  },
  {
    id: "song-waka-jito-haru",
    kind: "waka",
    text: "春過ぎて夏来にけらし白妙の\n衣ほすてふ天の香具山",
    speaker: "持統天皇",
    source: "『小倉百人一首』二（『新古今和歌集』夏）"
  },
  {
    id: "song-waka-hitomaro-ashi",
    kind: "waka",
    text: "あしびきの山鳥の尾のしだり尾の\nながながし夜をひとりかもねむ",
    speaker: "柿本人麻呂",
    source: "『小倉百人一首』三（『拾遺和歌集』恋）"
  },
  {
    id: "song-waka-akahito-tago",
    kind: "waka",
    text: "田子の浦にうち出でて見れば白妙の\n富士の高嶺に雪は降りつつ",
    speaker: "山部赤人",
    source: "『小倉百人一首』四（『新古今和歌集』冬）"
  },
  {
    id: "song-waka-yakamochi-kasasagi",
    kind: "waka",
    text: "かささぎの渡せる橋に置く霜の\n白きを見れば夜ぞふけにける",
    speaker: "大伴家持",
    source: "『小倉百人一首』六（『新古今和歌集』冬）"
  },
  {
    id: "song-waka-nakamaro-ama",
    kind: "waka",
    text: "天の原ふりさけ見れば春日なる\n三笠の山に出でし月かも",
    speaker: "阿倍仲麻呂",
    source: "『小倉百人一首』七（『古今和歌集』羈旅）"
  },
  {
    id: "song-waka-komachi-hana",
    kind: "waka",
    text: "花の色はうつりにけりないたづらに\nわが身世にふるながめせしまに",
    speaker: "小野小町",
    source: "『小倉百人一首』九（『古今和歌集』春）"
  },
  {
    id: "song-waka-yukihira-tachi",
    kind: "waka",
    text: "立ち別れいなばの山の峰に生ふる\nまつとし聞かば今かへりこむ",
    speaker: "在原行平",
    source: "『小倉百人一首』十六（『古今和歌集』離別）"
  },
  {
    id: "song-waka-narihira-chiha",
    kind: "waka",
    text: "ちはやぶる神代も聞かず龍田川\nからくれなゐに水くくるとは",
    speaker: "在原業平",
    source: "『小倉百人一首』十七（『古今和歌集』秋）"
  },
  {
    id: "song-waka-murasaki-tsuki",
    kind: "waka",
    text: "めぐりあひて見しやそれともわかぬ間に\n雲がくれにし夜半の月かな",
    speaker: "紫式部",
    source: "『小倉百人一首』五十七（『新古今和歌集』雑）"
  },
  {
    id: "song-waka-sei-yowokomete",
    kind: "waka",
    text: "夜をこめて鳥のそらねははかるとも\nよに逢坂の関はゆるさじ",
    speaker: "清少納言",
    source: "『小倉百人一首』六十二（『後拾遺和歌集』雑）"
  },
  {
    id: "song-waka-teika-konu",
    kind: "waka",
    text: "来ぬ人をまつほの浦の夕なぎに\n焼くやもしほの身もこがれつつ",
    speaker: "藤原定家",
    source: "『小倉百人一首』九十七（『新勅撰和歌集』恋）"
  },
  {
    id: "song-waka-takuboku-tokai",
    kind: "waka",
    text: "東海の小島の磯の白砂に\nわれ泣きぬれて\n蟹とたはむる",
    speaker: "石川啄木",
    source: "『一握の砂』（1910年）"
  },
  {
    id: "song-waka-takuboku-hatarake",
    kind: "waka",
    text: "はたらけど\nはたらけど猶わが生活楽にならざり\nぢっと手を見る",
    speaker: "石川啄木",
    source: "『一握の砂』（1910年）"
  },
  {
    id: "song-waka-takuboku-haha",
    kind: "waka",
    text: "たはむれに母を背負ひて\nそのあまり軽きに泣きて\n三歩あゆまず",
    speaker: "石川啄木",
    source: "『一握の砂』（1910年）"
  },
  {
    id: "song-waka-takuboku-yanagi",
    kind: "waka",
    text: "やはらかに柳あをめる\n北上の岸辺目に見ゆ\n泣けとごとくに",
    speaker: "石川啄木",
    source: "『一握の砂』（1910年）"
  },
  {
    id: "song-haiku-basho-furuike",
    kind: "haiku",
    text: "古池や\n蛙飛こむ\n水の音",
    speaker: "松尾芭蕉",
    source: "『春の日』（貞享三年）"
  },
  {
    id: "song-haiku-basho-shizukasa",
    kind: "haiku",
    text: "閑さや\n岩にしみ入\n蝉の声",
    speaker: "松尾芭蕉",
    source: "『おくのほそ道』立石寺"
  },
  {
    id: "song-haiku-basho-natsukusa",
    kind: "haiku",
    text: "夏草や\n兵どもが\n夢の跡",
    speaker: "松尾芭蕉",
    source: "『おくのほそ道』平泉"
  },
  {
    id: "song-haiku-basho-samidare",
    kind: "haiku",
    text: "五月雨を\nあつめて早し\n最上川",
    speaker: "松尾芭蕉",
    source: "『おくのほそ道』最上川"
  },
  {
    id: "song-haiku-basho-araumi",
    kind: "haiku",
    text: "荒海や\n佐渡によこたふ\n天河",
    speaker: "松尾芭蕉",
    source: "『おくのほそ道』越後路"
  },
  {
    id: "song-haiku-basho-tabi",
    kind: "haiku",
    text: "旅に病んで\n夢は枯野を\nかけ廻る",
    speaker: "松尾芭蕉",
    source: "辞世（『笈日記』に見える句）"
  },
  {
    id: "song-haiku-buson-nanohana",
    kind: "haiku",
    text: "菜の花や\n月は東に\n日は西に",
    speaker: "与謝蕪村",
    source: "『蕪村句集』"
  },
  {
    id: "song-haiku-buson-haru-no-umi",
    kind: "haiku",
    text: "春の海\nひねもすのたり\nのたりかな",
    speaker: "与謝蕪村",
    source: "『蕪村句集』"
  },
  {
    id: "song-haiku-buson-samidare",
    kind: "haiku",
    text: "さみだれや\n大河を前に\n家二軒",
    speaker: "与謝蕪村",
    source: "『蕪村句集』"
  },
  {
    id: "song-haiku-issa-kaeru",
    kind: "haiku",
    text: "やせ蛙\n負けるな一茶\nこれにあり",
    speaker: "小林一茶",
    source: "『七番日記』"
  },
  {
    id: "song-haiku-issa-suzume",
    kind: "haiku",
    text: "我と来て\n遊べや親の\nない雀",
    speaker: "小林一茶",
    source: "『一茶発句集』"
  },
  {
    id: "song-haiku-issa-yuki",
    kind: "haiku",
    text: "雪とけて\n村一ぱいの\n子ども哉",
    speaker: "小林一茶",
    source: "『おらが春』"
  },
  {
    id: "song-haiku-shiki-kaki",
    kind: "haiku",
    text: "柿くへば\n鐘が鳴るなり\n法隆寺",
    speaker: "正岡子規",
    source: "『子規句集』（明治二十八年、奈良にて）"
  },
  {
    id: "song-haiku-shiki-keito",
    kind: "haiku",
    text: "鶏頭の\n十四五本も\nありぬべし",
    speaker: "正岡子規",
    source: "『子規句集』（明治三十三年）"
  },
  {
    id: "song-kanshi-libai-jingye",
    kind: "kanshi",
    text: "床前看月光\n疑是地上霜\n舉頭望山月\n低頭思故鄉",
    yomikudashi: "床前月光を看る\n疑うらくは是れ地上の霜かと\n頭を挙げて山月を望み\n頭を低れて故郷を思う",
    speaker: "李白",
    source: "『静夜思』（『唐詩選』の本文）"
  },
  {
    id: "song-kanshi-libai-baidi",
    kind: "kanshi",
    text: "朝辭白帝彩雲間\n千里江陵一日還\n兩岸猿聲啼不住\n輕舟已過萬重山",
    yomikudashi: "朝に辞す白帝彩雲の間\n千里の江陵一日にして還る\n両岸の猿声啼いて住まらず\n軽舟已に過ぐ万重の山",
    speaker: "李白",
    source: "『早発白帝城』（『唐詩三百首』では「下江陵」）"
  },
  {
    id: "song-kanshi-libai-huanghe",
    kind: "kanshi",
    text: "故人西辭黃鶴樓\n煙花三月下揚州\n孤帆遠影碧空盡\n唯見長江天際流",
    yomikudashi: "故人西のかた黄鶴楼を辞し\n煙花三月揚州に下る\n孤帆の遠影碧空に尽き\n唯だ見る長江の天際に流るるを",
    speaker: "李白",
    source: "『黄鶴楼送孟浩然之広陵』（『唐詩三百首』）"
  },
  {
    id: "song-kanshi-dufu-chunwang",
    kind: "kanshi",
    text: "國破山河在\n城春草木深\n感時花濺淚\n恨別鳥驚心\n烽火連三月\n家書抵萬金\n白頭搔更短\n渾欲不勝簪",
    yomikudashi: "国破れて山河在り\n城春にして草木深し\n時に感じては花にも涙を濺ぎ\n別れを恨んでは鳥にも心を驚かす\n烽火三月に連なり\n家書万金に抵る\n白頭掻けば更に短く\n渾て簪に勝えざらんと欲す",
    speaker: "杜甫",
    source: "『春望』（『杜工部集』）"
  },
  {
    id: "song-kanshi-dufu-jueju",
    kind: "kanshi",
    text: "兩個黃鸝鳴翠柳\n一行白鷺上青天\n窗含西嶺千秋雪\n門泊東吳萬里船",
    yomikudashi: "兩個の黄鸝翠柳に鳴き\n一行の白鷺青天に上る\n窓は含む西嶺千秋の雪\n門に泊す東呉万里の船",
    speaker: "杜甫",
    source: "『絶句』（『杜工部集』）"
  },
  {
    id: "song-kanshi-wangwei-luzhai",
    kind: "kanshi",
    text: "空山不見人\n但聞人語響\n返景入深林\n復照青苔上",
    yomikudashi: "空山人を見ず\n但だ人語の響を聞く\n返景深林に入り\n復た青苔の上を照らす",
    speaker: "王維",
    source: "『鹿柴』（『輞川集』）"
  },
  {
    id: "song-kanshi-wangwei-weicheng",
    kind: "kanshi",
    text: "渭城朝雨浥輕塵\n客舍青青柳色新\n勸君更盡一杯酒\n西出陽關無故人",
    yomikudashi: "渭城の朝雨軽塵を浥し\n客舎青青柳色新たなり\n君に勧む更に尽くせ一杯の酒\n西のかた陽関を出づれば故人無からん",
    speaker: "王維",
    source: "『送元二使安西』（『王右丞集』）"
  },
  {
    id: "song-kanshi-meng-chunxiao",
    kind: "kanshi",
    text: "春眠不覺曉\n處處聞啼鳥\n夜來風雨聲\n花落知多少",
    yomikudashi: "春眠暁を覚えず\n処処啼鳥を聞く\n夜来風雨の声\n花落つること知る多少",
    speaker: "孟浩然",
    source: "『春暁』（『孟浩然集』）"
  },
  {
    id: "song-kanshi-zhangji-fengqiao",
    kind: "kanshi",
    text: "月落烏啼霜滿天\n江楓漁火對愁眠\n姑蘇城外寒山寺\n夜半鐘聲到客船",
    yomikudashi: "月落ち烏啼いて霜天に満つ\n江楓の漁火愁眠に対す\n姑蘇城外寒山寺\n夜半の鐘声客船に到る",
    speaker: "張継",
    source: "『楓橋夜泊』（『全唐詩』）"
  },
  {
    id: "song-kanshi-dumu-shanxing",
    kind: "kanshi",
    text: "遠上寒山石徑斜\n白雲生處有人家\n停車坐愛楓林晚\n霜葉紅於二月花",
    yomikudashi: "遠く上る寒山石径斜めなり\n白雲生ずる処人家有り\n車を停めて坐ろに愛す楓林の晩\n霜葉は二月の花よりも紅なり",
    speaker: "杜牧",
    source: "『山行』（『樊川文集』）"
  },
  {
    id: "song-kanshi-wangzhihuan-guanque",
    kind: "kanshi",
    text: "白日依山盡\n黃河入海流\n欲窮千里目\n更上一層樓",
    yomikudashi: "白日山に依りて尽き\n黄河海に入りて流る\n千里の目を窮めんと欲せば\n更に上る一層の楼",
    speaker: "王之渙",
    source: "『登鸛雀楼』（『全唐詩』）"
  },
  {
    id: "song-kanshi-tao-yinjiu",
    kind: "kanshi",
    text: "結廬在人境\n而無車馬喧\n問君何能爾\n心遠地自偏\n採菊東籬下\n悠然見南山\n山氣日夕佳\n飛鳥相與還\n此中有真意\n欲辨已忘言",
    yomikudashi: "廬を結んで人境に在り\n而も車馬の喧しき無し\n君に問う何ぞ能く爾ると\n心遠ければ地自ずから偏なり\n菊を採る東籬の下\n悠然として南山を見る\n山気日夕に佳し\n飛鳥相与に還る\nこの中に真意有り\n辨ぜんと欲して已に言を忘る",
    speaker: "陶淵明",
    source: "『飲酒』其五（『陶淵明集』）"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SONGS: SONGS };
}
