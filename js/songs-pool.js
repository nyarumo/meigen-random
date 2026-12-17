// 歌のフルプール（アクティブ集合は js/songs.js）。
// 月次ローテーション用。作者は没後70年以上または古典。世界の詩の訳はこのリポジトリ用。
// kind は shi / waka / haiku / kanshi / sekai。
// 漢詩は text が原文、yomikudashi が書き下し。
// 世界の詩は text が原文、translation が訳、lang が表示用の言語。
var SONGS_POOL = [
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
  },
  {
    id: "song-sekai-verlaine-automne",
    kind: "sekai",
    lang: "フランス語",
    text: "Les sanglots longs\nDes violons\nDe l’automne\nBlessent mon cœur\nD’une langueur\nMonotone.\n\nTout suffocant\nEt blême, quand\nSonne l’heure,\nJe me souviens\nDes jours anciens\nEt je pleure ;\n\nEt je m’en vais\nAu vent mauvais\nQui m’emporte\nDeçà, delà,\nPareil à la\nFeuille morte.",
    translation: "長いすすり泣き、\n秋のヴァイオリンのそれが、\n単調な物憂さで\n私の心を傷つける。\n\n息が詰まり、青ざめて、\n時刻が鳴るとき、\n昔の日々を思い出し、\n私は泣く。\n\nそして私は行く。\n悪い風に運ばれて、\nこちらへ、あちらへ、\n枯れた葉と同じように。",
    speaker: "ポール・ヴェルレーヌ",
    source: "フランス『秋の歌』（Poèmes saturniens、1866年）"
  },
  {
    id: "song-sekai-goethe-nachtlied",
    kind: "sekai",
    lang: "ドイツ語",
    text: "Ueber allen Gipfeln\nIst Ruh’,\nIn allen Wipfeln\nSpürest du\nKaum einen Hauch;\nDie Vögelein schweigen im Walde.\nWarte nur, balde\nRuhest du auch.",
    translation: "すべての峰のうえはしずかだ。\nどの梢にも、おまえは\nほとんどそよぎを感じない。\n小鳥は森で黙っている。\n待て。やがて、おまえも休む。",
    speaker: "ヨハン・ヴォルフガング・フォン・ゲーテ",
    source: "ドイツ『同じ歌』（Wandrers Nachtlied II、1780年。全集最終稿、1827年）"
  },
  {
    id: "song-sekai-sorjuana-necios",
    kind: "sekai",
    lang: "スペイン語",
    text: "Hombres necios que acusáis\na la mujer, sin razón,\nsin ver que sois la ocasión\nde lo mismo que culpáis;",
    translation: "女を、理由もなく咎める\n愚かな男たちよ。\nあなたがたが、その咎めていることの\n原因であることに気づかずに。",
    speaker: "ソル・フアナ・イネス・デ・ラ・クルス",
    source: "メキシコ『愚かな男たちよ』（レッドンディーリャス冒頭、17世紀）"
  },
  {
    id: "song-sekai-dias-exilio",
    kind: "sekai",
    lang: "ポルトガル語",
    text: "Minha terra tem palmeiras,\nOnde canta o Sabiá;\nAs aves, que aqui gorgeião,\nNão gorgeião como lá.\n\n……\n\nNão permitta Deos que eu morra,\nSem que eu volte para lá;\nSem que eu desfructe os primores\nQue não encontro por cá;\nSem qu’inda aviste as palmeiras,\nOnde canta o Sabiá.",
    translation: "私の土地には椰子がある。\nそこでサビアが歌う。\nここでさえずる鳥は、\nあそこのようにさえずらない。\n\n……\n\n神よ、私が死ぬことを許さないでください。\nあそこへ帰るまでは。\nここでは見いだせない美を味わうまでは。\nサビアの歌う椰子を、まだ見ないうちは。",
    speaker: "ゴンサルヴェス・ディアス",
    source: "ブラジル『亡命の歌』（Primeiros Cantos、1846年、冒頭と末節）"
  },
  {
    id: "song-sekai-pushkin-loved",
    kind: "sekai",
    lang: "ロシア語",
    text: "Я вас любил: любовь ещё, быть может,\nВ душе моей угасла не совсем;\nНо пусть она вас больше не тревожит;\nЯ не хочу печалить вас ничем.\nЯ вас любил безмолвно, безнадежно,\nТо робостью, то ревностью томим;\nЯ вас любил так искренно, так нежно,\nКак дай вам Бог любимой быть другим.",
    translation: "私はあなたを愛していた。その愛は、おそらく、\n私の魂のなかで、まだすっかり消えてはいない。\nけれど、それがもうあなたを悩ませませんように。\n私は、なにものによってもあなたを悲しませたくない。\n私はあなたを、黙って、望みなく愛していた。\n気おくれに、また嫉妬に苦しめられながら。\nあれほど真心から、あれほどやさしく愛していた。\n神が、ほかの人に愛されることを、あなたに与えますように。",
    speaker: "アレクサンドル・プーシキン",
    source: "ロシア『私はあなたを愛していた』（1829年、『北方の花』1830年）"
  },
  {
    id: "song-sekai-khayyam-caravan",
    kind: "sekai",
    lang: "ペルシア語",
    text: "این قافلهٔ عمر عجب میگذرد\nدریاب دَمی که با طرب میگذرد\nساقی غم فردای حریفان چه خوری\nپیش آر پیاله را که شب میگذرد",
    translation: "この人生の隊列は、ふしぎな速さで過ぎてゆく。\n歓びとともに過ぎる一瞬を、つかみとれ。\n酌人よ、仲間の明日の愁いを、なぜ飲むのか。\n盃を出せ。夜が過ぎてゆく。",
    speaker: "オマル・ハイヤーム",
    source: "ペルシア『この人生の隊列は』（『ルバイヤート』フォルーギー＝ガニー校訂、第66番）"
  },
  {
    id: "song-sekai-leopardi-infinito",
    kind: "sekai",
    lang: "イタリア語",
    text: "Sempre caro mi fu quest’ermo colle,\nE questa siepe, che da tanta parte\nDe l’ultimo orizzonte il guardo esclude.\nMa sedendo e mirando, interminato\nSpazio di là da quella, e sovrumani\nSilenzi, e profondissima quiete\nIo nel pensier mi fingo; ove per poco\nIl cor non si spaura. E come il vento\nOdo stormir tra queste piante, io quello\nInfinito silenzio a questa voce\nVo comparando: e mi sovvien l’eterno,\nE le morte stagioni, e la presente\nE viva, e ’l suon di lei. Così tra questa\nImmensità s’annega il pensier mio:\nE ’l naufragar m’è dolce in questo mare.",
    translation: "この人里離れた丘は、いつも私に親しかった。\nそしてこの垣根は、最後の地平の\nあまりに多くの部分から、視線を遮る。\nしかし座って眺めていると、その向こうに\n果てしない空間を、人を超えた沈黙を、\nこのうえなく深い静けさを、\n私は思いのなかに描く。そのあまり心はほとんど怯える。\nそして風がこれらの木々のあいだで鳴るのを聞くと、\nその無限の沈黙を、この声と比べる。\nすると永遠が思い出され、死んだ季節が、\nそして今ここにある生きた季節と、その音が。\nこうして、この無限のなかに私の思いは溺れる。\nこの海で難破することは、私に甘い。",
    speaker: "ジャコモ・レオパルディ",
    source: "イタリア『無限』（『カンティ』1831年）"
  },
  {
    id: "song-sekai-hwang-cheongsan",
    kind: "sekai",
    lang: "朝鮮語",
    text: "청산리 벽계수야 수이 감을 자랑 마라\n일도 창해하면 돌아오기 어려우니\n명월이 만공산하니 쉬어 간들 어떠리",
    translation: "青山の碧い渓の水よ、さっさと行くことを誇るな。\nひとたび蒼海に到れば、帰ってくるのは難しい。\n明月が空の山に満ちている。しばらく休んでゆくのも、どうだろう。",
    speaker: "黄真伊",
    source: "朝鮮『青山の碧い渓よ』（『青丘永言』1728年。表記は現代ハングル）"
  },
  {
    id: "song-sekai-shakespeare-18",
    kind: "sekai",
    lang: "英語",
    text: "Shall I compare thee to a summer’s day?\nThou art more lovely and more temperate:\nRough winds do shake the darling buds of May,\nAnd summer’s lease hath all too short a date:\nSometime too hot the eye of heaven shines,\nAnd often is his gold complexion dimm’d,\nAnd every fair from fair sometime declines,\nBy chance, or nature’s changing course untrimm’d:\nBut thy eternal summer shall not fade,\nNor lose possession of that fair thou ow’st,\nNor shall death brag thou wander’st in his shade,\nWhen in eternal lines to time thou grow’st,\nSo long as men can breathe, or eyes can see,\nSo long lives this, and this gives life to thee.",
    translation: "きみを夏の一日にくらべようか。\nきみはもっと美しく、もっとおだやかだ。\n荒い風は五月の蕾を揺らし、\n夏の借りている期間はあまりに短い。\n天の目は、あまりに熱く照ることがあり、\nその黄金の顔はしばしば曇る。\n美しいものはいつか美しさから落ちる、\n偶然によって、あるいは自然の移ろいによって。\nしかしきみの永遠の夏は褪せない。\nきみの持つその美しさを失わない。\n死も、きみがその影をさまようとは誇れない。\n永遠の行のなかで、きみは時とともに伸びるから。\n人が息をし、目が見るかぎり、\nこれは生き、これがきみに命を与える。",
    speaker: "ウィリアム・シェイクスピア",
    source: "イギリス『ソネット』第18番（1609年）"
  },
  {
    id: "song-sekai-liqingzhao-rumeng",
    kind: "sekai",
    lang: "中国語・宋詞",
    text: "昨夜雨疏風驟，\n濃睡不消殘酒。\n試問卷簾人，\n卻道海棠依舊。\n知否，知否，\n應是綠肥紅瘦。",
    translation: "昨夜は雨がまばらに、風が急だった。\n深い眠りでも、残る酒は醒めない。\n簾を捲る人に問うてみると、\n海棠はもとのままだと言う。\n知っているか、知っているか。\n緑は肥え、紅は瘦せているはずだ。",
    speaker: "李清照",
    source: "中国・宋『如夢令』（『漱玉詞』）"
  },
  {
    id: "song-sekai-sappho-moon",
    kind: "sekai",
    lang: "ギリシア語",
    text: "δέδυκε μὲν ἀ σελάννα\nκαὶ Πληΐαδες· μέσαι δὲ\nνύκτες, παρὰ δ’ ἔρχετ’ ὤρα·\nἔγω δὲ μόνα κατεύδω.",
    translation: "月は沈み、\nプレイアデスも沈んだ。夜は真ん中。\n時は過ぎてゆく。\n私はひとりで寝ている。",
    speaker: "サッポー",
    source: "古代ギリシア『月は沈んだ』（断片168B）"
  },
  {
    id: "song-sekai-catullus-vivamus",
    kind: "sekai",
    lang: "ラテン語",
    text: "Vivamus, mea Lesbia, atque amemus,\nrumoresque senum severiorum\nomnes unius aestimemus assis!\nsoles occidere et redire possunt:\nnobis cum semel occidit brevis lux,\nnox est perpetua una dormienda.\nda mi basia mille, deinde centum,\ndein mille altera, dein secunda centum,\ndeinde usque altera mille, deinde centum.\ndein, cum milia multa fecerimus,\nconturbabimus illa, ne sciamus,\naut ne quis malus invidere possit,\ncum tantum sciat esse basiorum.",
    translation: "生きよう、私のレスビアよ、そして愛そう。\n厳しい老人たちの噂は、\nすべて一アスの値もないとしよう。\n太陽は沈み、また昇れる。\n私たちには、短い光がひとたび沈むと、\n眠らねばならない永遠の夜が、ひとつあるだけだ。\n千の口づけをくれ、それから百を。\nそれからもう千を、それから二度目の百を。\nそれからさらに千を、それから百を。\n幾千にもなったなら、それをかき乱そう。\n私たちが数を知らないように。\nまた、悪意のある者が妬めないように、\n口づけがそれほど多いと知っているときには。",
    speaker: "カトゥッルス",
    source: "ローマ『生きよう、レスビアよ』（『詩集』第5歌）"
  },
  {
    id: "song-sekai-imru-muallaqa",
    kind: "sekai",
    lang: "アラビア語",
    text: "قفا نبك من ذِكرى حبيب ومنزل\nبسِقطِ اللِّوى بينَ الدَّخول فحَوْملِ",
    translation: "立ち止まり、愛する人と、かの家の記憶のために泣こう。\nスィクト・アル＝リワー、ダフールとハウマルのあいだで。",
    speaker: "イムルウ・ル＝カイス",
    source: "アラビア『立ち止まり、泣こう』（『ムアッラカ』冒頭）"
  },
  {
    id: "song-shi-toson-komoro",
    kind: "shi",
    text: "小諸なる古城のほとり\n雲白く遊子悲しむ\n緑なす繁縷は萌えず\n若草もしくに短し\nしろがねの衾の岡辺\n日に溶けて淡雪流る",
    speaker: "島崎藤村",
    source: "『藤村詩集』千曲川旅情の歌（1900年頃）"
  },
  {
    id: "song-shi-toson-yashi",
    kind: "shi",
    text: "名も知らぬ遠き島より\n流れ寄る椰子の実一つ\n故郷の岸を\n離れて汝は\n波に漂ひし\n\nわれもまた\n知るも知らぬも\n遠き島の\n一樹の実",
    speaker: "島崎藤村",
    source: "『落梅集』椰子の実（1901年、冒頭）"
  },
  {
    id: "song-shi-chuya-yogore",
    kind: "shi",
    text: "汚れっちまった悲しみに\n今日も小雪の降りかかる\n汚れっちまった悲しみに\n今日も風さえ吹きすぎる\n\n汚れっちまった悲しみは\nたとえば狐の革裘\n汚れっちまった悲しみは\n小雪のかかってちぢこまる",
    speaker: "中原中也",
    source: "『在りし日の歌』汚れっちまった悲しみに（1938年）"
  },
  {
    id: "song-shi-chuya-meruhen",
    kind: "shi",
    text: "秋の夜は、はるかの彼方に、\n小石の天体が、石のように黙って転っていた。\n\n小石の天体は、その表面に、\n小林を有し、田舎を有し、市庁を有し、\nそれから、田舎議員と、羊飼を有っていた。",
    speaker: "中原中也",
    source: "『在りし日の歌』一つのメルヘン（1938年）"
  },
  {
    id: "song-shi-tachihara-yume",
    kind: "shi",
    text: "夢はいつもかへつて行つた\nかの遠い小さな郷士を\n——山の麓の寂かな村を\n爽かな朝の空気に満ちた\n小さな村を",
    speaker: "立原道造",
    source: "『萱草に寄す』夢はいつもかへつて行つた（1937年）"
  },
  {
    id: "song-shi-hakushu-jogashima",
    kind: "shi",
    text: "雨はふるふる\n城ヶ島の磯に\n利休鼠の\n雨がふる\n\n雨はふるふる\n真鶴の沖に\n利休鼠の\n雨がふる",
    speaker: "北原白秋",
    source: "『城ヶ島の雨』（1913年、冒頭）"
  },
  {
    id: "song-shi-hakushu-ringo",
    kind: "shi",
    text: "りんごりんご\n赤いりんご\n赤い赤い\nそのりんご。\n\nりんごりんご\nまるいりんご\nまるいまるい\nそのりんご。",
    speaker: "北原白秋",
    source: "童謡『りんご』（『とんぼの眼玉』1924年）"
  },
  {
    id: "song-shi-chuya-circus",
    kind: "shi",
    text: "いくつものきりんが\nたそがれの空に\n足をかけてのぼってゆく\n\nいくつものきりんが\nたそがれの空に\n足をかけてのぼってゆく",
    speaker: "中原中也",
    source: "『山羊の歌』サーカス（1934年）"
  },
  {
    id: "song-shi-misuzu-kodama",
    kind: "shi",
    text: "「遊ぼう」っていうと\n「遊ぼう」っていう。\n「ばか」っていうと\n「ばか」っていう。\n「もう遊ばない」っていうと\n「遊ばない」っていう。\nそうして、あとで\nさみしくなって、\n「ごめんね」っていうと\n「ごめんね」っていう。\nこだまでしょうか。\nいいえ、誰でも。",
    speaker: "金子みすゞ",
    source: "『こだまでしょうか』"
  },
  {
    id: "song-shi-misuzu-hoshi",
    kind: "shi",
    text: "青いおとこのたんぽぽは、\n白い女のたんぽぽと、\nどうしてこんなにちがうだらう。\n\n白いお星はたんぽぽの、\n種になるんだつてほんとうかしら。\n\nそんなら青いお星はなんになるの。\nあをいあをいお空の底で、\n小さく光つてゐるお星は。",
    speaker: "金子みすゞ",
    source: "『星とたんぽぽ』"
  },
  {
    id: "song-shi-kenji-eiketsu",
    kind: "shi",
    text: "けふのうちに\nとほくへいってしまふわたくしのいもうとよ\nみぞれがふっておもてはへんにあかるいのだ\n（あめゆじゅとてちてけんじゃ）\nうすあかくみぞれはふりづ\n黒い湿った無地のひとみを\nわたくしは二重にぬぐってやり\nまたかなしげにわらってやりたい",
    speaker: "宮沢賢治",
    source: "『春と修羅』永訣の朝（1924年、冒頭）"
  },
  {
    id: "song-shi-sakutaro-tabi",
    kind: "shi",
    text: "ふらんすへ行きたしと思へども\nふらんすはあまりに遠し\nせめては\n新しき背広をきて\nきままなる旅にいでてみん。",
    speaker: "萩原朔太郎",
    source: "『純情小曲集』旅上（1925年）"
  },
  {
    id: "song-shi-hakushu-konomichi",
    kind: "shi",
    text: "この道はいつか来た道\nああそうだよ\nあかしやの花が咲いてる\nああそうだよ\n\nこの道はいつか来た道\nああそうだよ\nぼくのリボンがひらひらよ\nああそうだよ",
    speaker: "北原白秋",
    source: "童謡『この道』（『とんぼの眼玉』1924年）"
  },
  {
    id: "song-shi-bansui-hoshi",
    kind: "shi",
    text: "星落秋風五丈原\n\n祁山悲秋の風更けて\n陣雲暗し五丈原\n草枯れて馬いななき\n鼓角の音すさじ",
    speaker: "土井晩翠",
    source: "『天地有情』星落秋風五丈原（1899年、冒頭）"
  },
  {
    id: "song-waka-kisen-uji",
    kind: "waka",
    text: "わが庵は都のたつみしかぞすむ\n世をうぢ山と人はいふなり",
    speaker: "喜撰法師",
    source: "『小倉百人一首』八（『古今和歌集』雑）"
  },
  {
    id: "song-waka-semimaru-koreya",
    kind: "waka",
    text: "これやこの行くも帰るも別れつつ\n知るも知らぬも逢坂の関",
    speaker: "蝉丸",
    source: "『小倉百人一首』十（『後撰和歌集』雑）"
  },
  {
    id: "song-waka-takamura-wata",
    kind: "waka",
    text: "わたの原八十島かけてこぎ出でぬと\n人には告げよあまのつり舟",
    speaker: "参議篁",
    source: "『小倉百人一首』十一（『古今和歌集』羈旅）"
  },
  {
    id: "song-waka-henjo-amatsukaze",
    kind: "waka",
    text: "天つ風雲の通ひ路吹きとぢよ\n乙女の姿しばしとどめむ",
    speaker: "僧正遍昭",
    source: "『小倉百人一首』十二（『古今和歌集』雑）"
  },
  {
    id: "song-waka-koko-kimi",
    kind: "waka",
    text: "君がため春の野に出でて若菜つむ\nわが衣手に雪はふりつつ",
    speaker: "光孝天皇",
    source: "『小倉百人一首』十五（『古今和歌集』春）"
  },
  {
    id: "song-waka-senri-tsuki",
    kind: "waka",
    text: "月見ればちぢにものこそ悲しけれ\nわが身一つの秋にはあらねど",
    speaker: "大江千里",
    source: "『小倉百人一首』二十三（『古今和歌集』秋）"
  },
  {
    id: "song-waka-kan-ke",
    kind: "waka",
    text: "このたびは幣もとりあへず手向山\n紅葉の錦神のまにまに",
    speaker: "菅原道真",
    source: "『小倉百人一首』二十四（『古今和歌集』離別）"
  },
  {
    id: "song-waka-tsurayuki-hito",
    kind: "waka",
    text: "人はいさ心も知らずふるさとは\n花ぞむかしの香ににほひける",
    speaker: "紀貫之",
    source: "『小倉百人一首』三十五（『古今和歌集』春）"
  },
  {
    id: "song-waka-fukayabu-natsu",
    kind: "waka",
    text: "夏の夜はまだ宵ながら明けぬるを\n雲のいづこに月やどるらむ",
    speaker: "清原深養父",
    source: "『小倉百人一首』三十六（『古今和歌集』夏）"
  },
  {
    id: "song-waka-izumi-arazaran",
    kind: "waka",
    text: "あらざらんこのよのほかの思ひ出に\nいまひとたびの逢ふこともがな",
    speaker: "和泉式部",
    source: "『小倉百人一首』五十六（『後拾遺和歌集』恋）"
  },
  {
    id: "song-waka-ise-no",
    kind: "waka",
    text: "いにしへの奈良の都の八重桜\nけふ九重ににほひぬるかな",
    speaker: "伊勢大輔",
    source: "『小倉百人一首』六十一（『詞花和歌集』春）"
  },
  {
    id: "song-waka-gotoba-hito",
    kind: "waka",
    text: "人も惜し人も恨めしあぢきなく\n世を思ふゆゑにもの思ふ身は",
    speaker: "後鳥羽院",
    source: "『小倉百人一首』九十九（『新古今和歌集』雑）"
  },
  {
    id: "song-waka-juntoku-momoshiki",
    kind: "waka",
    text: "ももしきや古き軒端のしのぶにも\nなほあまりあるむかしなりけり",
    speaker: "順徳院",
    source: "『小倉百人一首』百（『続後撰和歌集』雑）"
  },
  {
    id: "song-waka-hitomaro-aoniyoshi",
    kind: "waka",
    text: "東の野にかぎろひの立つ見えて\nかへり見すれば月かたぶきぬ",
    speaker: "柿本人麻呂",
    source: "『万葉集』巻一・四八"
  },
  {
    id: "song-waka-akahito-fuji",
    kind: "waka",
    text: "天地の分かれし時ゆ神さびて\n高く貴き駿河なる富士の高嶺を",
    speaker: "山部赤人",
    source: "『万葉集』巻三・三一七（富士の山を詠む歌、反歌を略す）"
  },
  {
    id: "song-waka-yakamochi-haru",
    kind: "waka",
    text: "春の野に霞たなびきうら悲し\nこの夕かげに鶯鳴くも",
    speaker: "大伴家持",
    source: "『万葉集』巻十九・四二九〇"
  },
  {
    id: "song-waka-akiko-midare",
    kind: "waka",
    text: "その子二十櫛に流るる黒髪の\nおごりの春のうつくしきかな",
    speaker: "与謝野晶子",
    source: "『みだれ髪』（1901年）"
  },
  {
    id: "song-waka-akiko-yaami",
    kind: "waka",
    text: "やは肌のあつき血汐にふれも見で\nさびしからずや道を説く君",
    speaker: "与謝野晶子",
    source: "『みだれ髪』（1901年）"
  },
  {
    id: "song-waka-mokichi-aka",
    kind: "waka",
    text: "赤いきつね夜の畑に出でて食む\n馬鈴薯の花しろくこぼれぬ",
    speaker: "斎藤茂吉",
    source: "『赤光』（1913年）"
  },
  {
    id: "song-waka-mokichi-shiro",
    kind: "waka",
    text: "死に近き母に添寝のしんしんと\n遠田のかはづ聞こゆる夜の",
    speaker: "斎藤茂吉",
    source: "『赤光』（1913年）"
  },
  {
    id: "song-waka-takuboku-furu",
    kind: "waka",
    text: "ふるさとの山に向ひて\n言ふことなし\nふるさとの山はありがたきかな",
    speaker: "石川啄木",
    source: "『一握の砂』（1910年）"
  },
  {
    id: "song-waka-takuboku-ine",
    kind: "waka",
    text: "いのちなき砂のかなしさよ\nさらさらと\n握れば指のあひだより落つ",
    speaker: "石川啄木",
    source: "『一握の砂』（1910年）"
  },
  {
    id: "song-waka-komachi-omou",
    kind: "waka",
    text: "思ひつつ寝ればや人の見えつらむ\n夢と知りせば覚めざらましを",
    speaker: "小野小町",
    source: "『古今和歌集』恋・五五二"
  },
  {
    id: "song-waka-narihira-tsuki",
    kind: "waka",
    text: "月やあらぬ春やむかしの春ならぬ\nわが身ひとつはもとの身にして",
    speaker: "在原業平",
    source: "『古今和歌集』恋・七四七"
  },
  {
    id: "song-haiku-basho-hatsushigure",
    kind: "haiku",
    text: "初しぐれ\n猿も小蓑を\nほしげなり",
    speaker: "松尾芭蕉",
    source: "『猿蓑』"
  },
  {
    id: "song-haiku-basho-hamaguri",
    kind: "haiku",
    text: "蛤の\nふたみにわかれ\n行秋ぞ",
    speaker: "松尾芭蕉",
    source: "『おくのほそ道』大垣"
  },
  {
    id: "song-haiku-basho-kisagata",
    kind: "haiku",
    text: "象潟や\n雨に西施が\nねぶの花",
    speaker: "松尾芭蕉",
    source: "『おくのほそ道』象潟"
  },
  {
    id: "song-haiku-basho-monoieba",
    kind: "haiku",
    text: "物言へば\n唇寒し\n秋の風",
    speaker: "松尾芭蕉",
    source: "『芭蕉句集』"
  },
  {
    id: "song-haiku-basho-kumo",
    kind: "haiku",
    text: "雲の峰\n幾つ崩れて\n月の山",
    speaker: "松尾芭蕉",
    source: "『芭蕉句集』"
  },
  {
    id: "song-haiku-buson-urei",
    kind: "haiku",
    text: "愁ひつつ\n岡にのぼれば\n花いばら",
    speaker: "与謝蕪村",
    source: "『蕪村句集』"
  },
  {
    id: "song-haiku-buson-osoki",
    kind: "haiku",
    text: "遅き日の\nつもりて遠き\n昔かな",
    speaker: "与謝蕪村",
    source: "『蕪村句集』"
  },
  {
    id: "song-haiku-buson-botan",
    kind: "haiku",
    text: "牡丹散て\n打ちかさなりぬ\n二三片",
    speaker: "与謝蕪村",
    source: "『蕪村句集』"
  },
  {
    id: "song-haiku-buson-toro",
    kind: "haiku",
    text: "なにもなき\nところに出たる\n夏木立",
    speaker: "与謝蕪村",
    source: "『蕪村句集』"
  },
  {
    id: "song-haiku-issa-hae",
    kind: "haiku",
    text: "やれ打つな\n蠅が手をすり\n足をする",
    speaker: "小林一茶",
    source: "『七番日記』"
  },
  {
    id: "song-haiku-issa-suzume-ko",
    kind: "haiku",
    text: "雀の子\nそこのけそこのけ\nお馬が通る",
    speaker: "小林一茶",
    source: "『おらが春』"
  },
  {
    id: "song-haiku-issa-meigetsu",
    kind: "haiku",
    text: "名月を\n取ってくれろと\n泣く子かな",
    speaker: "小林一茶",
    source: "『おらが春』"
  },
  {
    id: "song-haiku-issa-tsuyu",
    kind: "haiku",
    text: "露の世は\n露の世ながら\nさりながら",
    speaker: "小林一茶",
    source: "『おらが春』"
  },
  {
    id: "song-haiku-shiki-yuki",
    kind: "haiku",
    text: "いくたびも\n雪の深さを\n尋ねけり",
    speaker: "正岡子規",
    source: "『子規句集』"
  },
  {
    id: "song-haiku-shiki-kaki-ochi",
    kind: "haiku",
    text: "秋風や\n伊能忠敬の\n墓に掃く",
    speaker: "正岡子規",
    source: "『子規句集』"
  },
  {
    id: "song-haiku-shiki-fuji",
    kind: "haiku",
    text: "柿落つ\n音聞きたし\n法隆寺",
    speaker: "正岡子規",
    source: "『子規句集』"
  },
  {
    id: "song-haiku-basho-yagate",
    kind: "haiku",
    text: "やがて死ぬ\nけしきは見えず\n蝉の声",
    speaker: "松尾芭蕉",
    source: "『芭蕉句集』"
  },
  {
    id: "song-haiku-buson-harusame",
    kind: "haiku",
    text: "春雨や\nもの語りゆく\n蓑と笠",
    speaker: "与謝蕪村",
    source: "『蕪村句集』"
  },
  {
    id: "song-kanshi-libai-lushan",
    kind: "kanshi",
    text: "日照香爐生紫煙\n遙看瀑布掛前川\n飛流直下三千尺\n疑是銀河落九天",
    yomikudashi: "日は香炉を照らして紫煙を生ず\n遥かに看る瀑布の前川に掛るを\n飛流直下すること三千尺\n疑うらくは是れ銀河の九天より落つるかと",
    speaker: "李白",
    source: "『望廬山瀑布』（『李太白集』）"
  },
  {
    id: "song-kanshi-libai-wanglun",
    kind: "kanshi",
    text: "李白乘舟將欲行\n忽聞岸上踏歌聲\n桃花潭水深千尺\n不及汪倫送我情",
    yomikudashi: "李白舟に乗って将に行かんと欲す\n忽ち聞く岸上踏歌の声\n桃花潭水深さ千尺\n及ばず汪倫が我を送るの情",
    speaker: "李白",
    source: "『贈汪倫』（『李太白集』）"
  },
  {
    id: "song-kanshi-libai-yuexia",
    kind: "kanshi",
    text: "花間一壺酒\n獨酌無相親\n舉杯邀明月\n對影成三人",
    yomikudashi: "花間一壺の酒\n独酌すれども相亲む無し\n杯を挙げて明月を邀え\n影に対して三人と成る",
    speaker: "李白",
    source: "『月下独酌』其一（『李太白集』、冒頭）"
  },
  {
    id: "song-kanshi-dufu-denggao",
    kind: "kanshi",
    text: "風急天高猿嘯哀\n渚清沙白鳥飛回\n無邊落木蕭蕭下\n不盡長江滾滾來",
    yomikudashi: "風急に天高くして猿嘯哀し\n渚清く沙白くして鳥飛び回る\n無辺の落木蕭蕭として下り\n不尽の長江滾滾として来る",
    speaker: "杜甫",
    source: "『登高』（『杜工部集』、前半）"
  },
  {
    id: "song-kanshi-dufu-luye",
    kind: "kanshi",
    text: "細草微風岸\n危檣獨夜舟\n星垂平野闊\n月湧大江流",
    yomikudashi: "細草微風の岸\n危檣独夜の舟\n星は平野に垂れて闊く\n月は大江に湧いて流る",
    speaker: "杜甫",
    source: "『旅夜書懐』（『杜工部集』、前半）"
  },
  {
    id: "song-kanshi-baijuyi-cao",
    kind: "kanshi",
    text: "離離原上草\n一歲一枯榮\n野火燒不盡\n春風吹又生",
    yomikudashi: "離離たり原上の草\n一歳に一たび枯れ一たび栄ゆ\n野火も焼き尽くさず\n春風吹きて又生ず",
    speaker: "白居易",
    source: "『賦得古原草送別』（『白氏文集』、冒頭）"
  },
  {
    id: "song-kanshi-hezhizhang-huixiang",
    kind: "kanshi",
    text: "少小離家老大回\n鄉音無改鬢毛衰\n兒童相見不相識\n笑問客從何處來",
    yomikudashi: "少小にして家を離れ老大にして回る\n郷音改むる無く鬢毛衰う\n児童相見て相識らず\n笑って問う客何れの処より来たるかと",
    speaker: "賀知章",
    source: "『回郷偶書』（『全唐詩』）"
  },
  {
    id: "song-kanshi-liuzongyuan-jiangxue",
    kind: "kanshi",
    text: "千山鳥飛絕\n萬徑人蹤滅\n孤舟蓑笠翁\n獨釣寒江雪",
    yomikudashi: "千山鳥の飛ぶこと絶え\n万径人蹤滅す\n孤舟蓑笠の翁\n独り釣る寒江の雪",
    speaker: "柳宗元",
    source: "『江雪』（『柳河東集』）"
  },
  {
    id: "song-kanshi-liuyuxi-wuyi",
    kind: "kanshi",
    text: "朱雀橋邊野草花\n烏衣巷口夕陽斜\n舊時王謝堂前燕\n飛入尋常百姓家",
    yomikudashi: "朱雀橋辺野草花さき\n烏衣巷口夕陽斜めなり\n旧時王謝堂前の燕\n飛び入る尋常百姓の家",
    speaker: "劉禹錫",
    source: "『烏衣巷』（『劉夢得文集』）"
  },
  {
    id: "song-kanshi-wangchangling-furong",
    kind: "kanshi",
    text: "寒雨連江夜入吳\n平明送客楚山孤\n洛陽親友如相問\n一片冰心在玉壺",
    yomikudashi: "寒雨江に連なって夜呉に入る\n平明客を送れば楚山孤なり\n洛陽の親友如し相問わば\n一片の氷心玉壺に在り",
    speaker: "王昌齢",
    source: "『芙蓉楼送辛漸』（『全唐詩』）"
  },
  {
    id: "song-kanshi-dumu-qingming",
    kind: "kanshi",
    text: "清明時節雨紛紛\n路上行人欲斷魂\n借問酒家何處有\n牧童遙指杏花村",
    yomikudashi: "清明時節雨紛紛\n路上の行人魂を断たんと欲す\n借問す酒家何れの処にか有る\n牧童遥かに指す杏花村",
    speaker: "杜牧",
    source: "『清明』（『樊川文集』）"
  },
  {
    id: "song-kanshi-lishangyin-leyou",
    kind: "kanshi",
    text: "向晚意不適\n驅車登古原\n夕陽無限好\n只是近黃昏",
    yomikudashi: "晩に向かって意適わず\n車を駆って古原に登る\n夕陽無限に好し\n只だ是れ黄昏に近し",
    speaker: "李商隠",
    source: "『楽遊原』（『李義山詩集』）"
  },
  {
    id: "song-kanshi-meng-jiande",
    kind: "kanshi",
    text: "移舟泊煙渚\n日暮客愁新\n野曠天低樹\n江清月近人",
    yomikudashi: "舟を移して煙渚に泊す\n日暮客愁新たなり\n野曠うして天樹に低く\n江清くして月人に近し",
    speaker: "孟浩然",
    source: "『宿建徳江』（『孟浩然集』）"
  },
  {
    id: "song-kanshi-wangwei-jiuli",
    kind: "kanshi",
    text: "獨坐幽篁裏\n彈琴復長嘯\n深林人不知\n明月來相照",
    yomikudashi: "独り坐す幽篁の裏\n琴を弾じ復た長嘯す\n深林人知らず\n明月来たりて相照らす",
    speaker: "王維",
    source: "『竹里館』（『輞川集』）"
  },
  {
    id: "song-sekai-mickiewicz-stepy",
    kind: "sekai",
    lang: "ポーランド語",
    text: "Wpłynąłem na suchego przestwór oceanu,\nWóz nurza się w zieloność i jak łódka brodzi,\nŚród fali łąk szumiących, śród kwiatów powodzi,\nOmijam koralowe ostrowy burzanu.",
    translation: "私は乾いた大海原へ乗り出した。\n車は緑に沈み、小舟のように進む。\nざわめく牧草の波、花の洪水のなかを、\n雑草の珊瑚の島々を避けてゆく。",
    speaker: "アダム・ミツキェヴィチ",
    source: "ポーランド『アッケルマンの草原』（『クリミア・ソネット』1826年、冒頭）"
  },
  {
    id: "song-sekai-petofi-szabadsag",
    kind: "sekai",
    lang: "ハンガリー語",
    text: "Szabadság, szerelem!\nE kettő kell nekem.\nSzerelmemért föláldozom\nAz életet,\nSzabadságért föláldozom\nSzerelmemet.",
    translation: "自由と、愛！\nこの二つが私には要る。\n愛のためなら命を捧げる。\n自由のためなら、愛を捧げる。",
    speaker: "ペテーフィ・シャーンドル",
    source: "ハンガリー『自由と愛』（1847年）"
  },
  {
    id: "song-sekai-bellman-vila",
    kind: "sekai",
    lang: "スウェーデン語",
    text: "Vila vid denna källa,\nVår lilla frukost vi framställa;\nSmörgås och vin, och små vänner så glada.\nHör hur det porlar i källan,\nHör hur det kvittrar i träden!",
    translation: "この泉のかたわらで休もう。\nささやかな朝食を並べよう。\nパンと酒、そして楽しげな小さな友よ。\n泉のさらさらを聞け。\n木々のさえずりを聞け。",
    speaker: "カール・ミカエル・ベルマン",
    source: "スウェーデン『この泉のかたわらで』（『フレドマンの書簡』第82番、冒頭）"
  },
  {
    id: "song-sekai-eminescu-steaua",
    kind: "sekai",
    lang: "ルーマニア語",
    text: "La steaua care-a răsărit\nE-o cale-atât de lungă,\nCă mii de ani i-au trebuit\nLuminii să ne-ajungă.",
    translation: "昇ったあの星までは\n道があまりに長いので、\n光が私たちに届くのに\n千年が要った。",
    speaker: "ミハイ・エミネスク",
    source: "ルーマニア『星へ』（『詩集』、1886年頃）"
  },
  {
    id: "song-sekai-macha-maj",
    kind: "sekai",
    lang: "チェコ語",
    text: "Byl pozdní večer – první máj –\nvečerní máj – byl lásky čas.\nHrdliččin zval ku lásce hlas,\nkde borový zaváněl háj.",
    translation: "遅い宵だった——五月の初め——\n五月の宵——愛の季節だった。\n山鳩の声が愛へ招き、\n松の林が香っていた。",
    speaker: "カレル・ヒネク・マーハ",
    source: "チェコ『五月』（『Máj』1836年、冒頭）"
  },
  {
    id: "song-sekai-yunus-gel",
    kind: "sekai",
    lang: "トルコ語",
    text: "Gel gör beni aşk neyledi\nAşk deryasına daldırdı\nAklım başımdan aldırdı\nGel gör beni aşk neyledi",
    translation: "来て見よ、愛が私をどうしたかを。\n愛の海へ沈めた。\n理性を頭から奪った。\n来て見よ、愛が私をどうしたかを。",
    speaker: "ユヌス・エムレ",
    source: "トルコ『来て見よ、愛が』（13–14世紀、伝承詩）"
  },
  {
    id: "song-sekai-shir-hashirim",
    kind: "sekai",
    lang: "ヘブライ語",
    text: "קוּמִי לָךְ רַעְיָתִי יָפָתִי וּלְכִי־לָךְ׃\nכִּי־הִנֵּה הַסְּתָו עָבָר\nהַגֶּשֶׁם חָלַף הָלַךְ לוֹ׃\nהַנִּצָּנִים נִרְאוּ בָאָרֶץ\nעֵת הַזָּמִיר הִגִּיעַ",
    translation: "立て、わが愛する者、美しき者よ、行け。\n見よ、冬は過ぎ、\n雨はやんで去った。\n花は地に現れ、\n歌う時が来た。",
    speaker: "雅歌（伝承）",
    source: "ヘブライ『雅歌』二・十–十二（聖書）"
  },
  {
    id: "song-sekai-kalidasa-megha",
    kind: "sekai",
    lang: "サンスクリット",
    text: "कश्चित् कान्ताविरहगुरुणा स्वाधिकारात् प्रमत्तः\nशापेनास्तंगमितमहिमा वर्षभोग्येण भर्तुः\nयक्षश्चक्रे जनकतनयास्नानपुण्योदकेषु\nस्निग्धच्छायातरुषु वसतिं रामगिर्याश्रमेषु",
    translation: "ある夜叉が、妻との別れの重荷に耐えきれず、\n職務を怠ったため、主の呪いを受けて威光を失い、\n一年のあいだ、ラーマグiriの庵で暮らした——\nジャナカの娘が浴した聖なる水のほとり、木陰の濃いところに。",
    speaker: "カーリダーサ",
    source: "サンスクリット『メーガドゥータ』冒頭"
  },
  {
    id: "song-sekai-burns-redrose",
    kind: "sekai",
    lang: "スコットランド語",
    text: "O my Luve is like a red, red rose\nThat’s newly sprung in June;\nO my Luve is like the melody\nThat’s sweetly played in tune.\n\nAs fair art thou, my bonnie lass,\nSo deep in luve am I;\nAnd I will luve thee still, my dear,\nTill a’ the seas gang dry.",
    translation: "ああ、わが恋は赤く赤い薔薇のよう、\n六月に咲いたばかりの。\nああ、わが恋は調べのように、\n甘く奏でられる旋律のよう。\n\nおまえが美しいほど、かわいい娘よ、\n私の恋も深い。\nそして私はおまえを愛し続ける、\nすべての海が乾くまで。",
    speaker: "ロバート・バーンズ",
    source: "スコットランド『赤く赤い薔薇』（1794年）"
  },
  {
    id: "song-sekai-edda-voluspa",
    kind: "sekai",
    lang: "古ノルド語",
    text: "Hljóðs bið ek allar\nhelgar kindir,\nmeiri ok minni\nmögu Heimdallar;\nvildu at ek, Valföðr,\nvel fyrtelia\nforn spjöll fira,\nþau er fremst um man.",
    translation: "私は聞くことを請う、すべての\n聖なる一族に——\n大も小も、\nヘイムダルの子らに。\n父なる神よ、あなたは望むだろう、\n私がうまく語ることを——\n人々の古い物語、\n私が最もよく覚えるものを。",
    speaker: "古エッダ（伝承）",
    source: "古ノルド語『巫女の予言』（『詩のエッダ』冒頭）"
  },
  {
    id: "song-sekai-bjornson-ja",
    kind: "sekai",
    lang: "ノルウェー語",
    text: "Ja, vi elsker dette landet,\nsom det stiger frem,\nfuret, værbitt over vannet,\nmed de tusen hjem.\nElsker, elsker det og tenker\npå vår far og mor\nog den saganatt som senker\ndrømmer på vår jord.",
    translation: "はい、私たちはこの国を愛する。\n水のうえに立ち上がる、\nしわ寄り、風雨に晒された、\n幾千の家のある国を。\n愛し、愛し、思い浮かべる——\n父と母のこと、\nそしてこの地に夢を下ろす\n物語の夜を。",
    speaker: "ビョルンスティエルネ・ビョルンソン",
    source: "ノルウェー『はい、私たちはこの国を愛する』（国歌歌詞、1859年、第1節）"
  },
  {
    id: "song-sekai-kalevala-open",
    kind: "sekai",
    lang: "フィンランド語",
    text: "Mieleni minun tekevi,\naivoni ajattelevi\nlähteäni laulamahan,\nsaa'ani sanelemahan,\nsukuvirttä suoltamahan,\nlajivirttä laulamahan.",
    translation: "私の心は望む、\n私の思いは考える——\n歌い出すことを、\n語り始めることを、\n一族の歌を紡ぐことを、\n種族の歌を歌うことを。",
    speaker: "エリアス・リョンロート（編）",
    source: "フィンランド『カレワラ』第一詩篇冒頭（1835/1849年）"
  },
  {
    id: "song-sekai-wilhelmus",
    kind: "sekai",
    lang: "オランダ語",
    text: "Wilhelmus van Nassouwe\nben ik, van Duitsen bloed,\nden vaderland getrouwe\nblijf ik tot in den dood.\nEen Prinse van Oranje\nben ik, vrij onverveerd,\nden Koning van Hispanje\nheb ik altijd geëerd.",
    translation: "ナッサウのウィルヘルムス、\n私はドイツの血を引く者。\n祖国に忠実なまま、\n死ぬまで私はあり続ける。\nオラニエの公、\n私は自由で恐れない。\nスペインの王を、\n私は常に敬ってきた。",
    speaker: "伝承（オランダ国歌）",
    source: "オランダ『ウィルヘルムス』（16世紀、第1節）"
  },
  {
    id: "song-sekai-baudelaire-albatros",
    kind: "sekai",
    lang: "フランス語",
    text: "Souvent, pour s’amuser, les hommes d’équipage\nPrennent des albatros, vastes oiseaux des mers,\nQui suivent, indolents compagnons de voyage,\nLe navire glissant sur les gouffres amers.",
    translation: "しばしば、慰みのために、乗組員たちは\nアルバトロスを捕らえる。海の広大な鳥、\n苦い深淵のうえを滑る船に従う、\n怠惰な旅の仲間を。",
    speaker: "シャルル・ボードレール",
    source: "フランス『アルバトロス』（『悪の華』1857年、第1節）"
  },
  {
    id: "song-sekai-holderlin-halfte",
    kind: "sekai",
    lang: "ドイツ語",
    text: "Mit gelben Birnen hänget\nUnd voll mit wilden Rosen\nDas Land in den See,\nIhr holden Schwäne,\nUnd trunken von Küssen\nTunkt ihr das Haupt\nIns heilignüchterne Wasser.",
    translation: "黄色い梨をつけて、\n野薔薇で満ちて、\n陸は湖へ垂れる。\nうつくしい白鳥たちよ、\n口づけに酔い、\nおまえたちは頭を浸す、\n聖く澄んだ水へ。",
    speaker: "フリードリヒ・ヘルダーリン",
    source: "ドイツ『半生』（『半分の生』、冒頭、19世紀）"
  },
  {
    id: "song-sekai-whitman-myself",
    kind: "sekai",
    lang: "英語",
    text: "I celebrate myself, and sing myself,\nAnd what I assume you shall assume,\nFor every atom belonging to me as good belongs to you.\n\nI loafe and invite my soul,\nI lean and loafe at my ease observing a spear of summer grass.",
    translation: "私は私自身を祝い、私自身を歌う。\n私が引き受けるものを、あなたも引き受けるだろう。\n私に属する原子は、同じくあなたにも属するのだから。\n\n私はくつろぎ、魂を招く。\n夏草の穂を眺めながら、楽にくつろぐ。",
    speaker: "ウォルト・ホイットマン",
    source: "アメリカ『自己之歌』（『草の葉』1855年、冒頭）"
  },
  {
    id: "song-sekai-dante-nel",
    kind: "sekai",
    lang: "イタリア語",
    text: "Nel mezzo del cammin di nostra vita\nmi ritrovai per una selva oscura,\nché la diritta via era smarrita.\nAhi quanto a dir qual era è cosa dura\nesta selva selvaggia e aspra e forte\nche nel pensier rinova la paura!",
    translation: "私たちの人生の道の半ばで、\n私は暗い森にいた。\nまっすぐな道を見失っていたからだ。\nああ、それがどんなだったかを言うのは難しい——\nその野生で、険しく、強い森は、\n思い出すだけで恐れが蘇る。",
    speaker: "ダンテ・アリギエーリ",
    source: "イタリア『神曲』地獄篇第一歌冒頭"
  },
  {
    id: "song-sekai-becquer-rima",
    kind: "sekai",
    lang: "スペイン語",
    text: "¿Qué es poesía?, dices mientras clavas\nen mi pupila tu pupila azul.\n¿Qué es poesía? ¿Y tú me lo preguntas?\nPoesía... eres tú.",
    translation: "詩とは何か、とあなたは言う。\n青い瞳を私の瞳に打ちつけながら。\n詩とは何か。それを私に問うのか。\n詩……それは、あなただ。",
    speaker: "グスタボ・アドルフォ・ベッケル",
    source: "スペイン『韻律』XXI（『韻律と伝説』1871年）"
  },
  {
    id: "song-sekai-camoes-amor",
    kind: "sekai",
    lang: "ポルトガル語",
    text: "Amor é um fogo que arde sem se ver;\né ferida que dói e não se sente;\né um contentamento descontente;\né dor que desatina sem doer.",
    translation: "愛は、見えずに燃える火。\n痛みながら感じられない傷。\n不満な満足。\n痛まずに狂わせる痛み。",
    speaker: "ルイス・デ・カモンイス",
    source: "ポルトガル『愛は見えずに燃える火』（ソネット）"
  },
  {
    id: "song-sekai-tyutchev-silentium",
    kind: "sekai",
    lang: "ロシア語",
    text: "Молчи, скрывайся и таи\nИ чувства и мечты свои —\nПускай в душевной глубине\nВстают и заходят оне\nБезмолвно, как звезды в ночи, —\nЛюбуйся ими — и молчи.",
    translation: "黙れ、隠れ、隠せ——\n自分の感情も夢も。\n心の奥で、それらが\n昇り、沈むにまかせよ。\n夜の星のように黙って。\nそれを眺めよ——そして黙れ。",
    speaker: "フョードル・チュッチェフ",
    source: "ロシア『沈黙』（『Silentium!』1830年頃）"
  },
  {
    id: "song-sekai-chenziang-youzhou",
    kind: "sekai",
    lang: "中国語・唐詩",
    text: "前不見古人，\n後不見來者。\n念天地之悠悠，\n獨愴然而涕下。",
    translation: "前に古人を見ず、\n後に来者を見ず。\n天地の悠悠たるを念い、\n独り愴然として涙を下す。",
    speaker: "陳子昂",
    source: "中国・唐『登幽州台歌』（『陳拾遺集』）"
  },
  {
    id: "song-sekai-homer-open",
    kind: "sekai",
    lang: "ギリシア語",
    text: "ἄνδρα μοι ἔννεπε, μοῦσα, πολύτροπον, ὃς μάλα πολλὰ\nπλάγχθη, ἐπεὶ Τροίης ἱερὸν πτολίεθρον ἔπερσε·",
    translation: "ムーサよ、あの多才な男を語れ。\nトロイアの聖なる都を破壊したあと、\n長くさまよい続けた者を。",
    speaker: "ホメロス（伝）",
    source: "古代ギリシア『オデュッセイア』冒頭"
  },
  {
    id: "song-sekai-virgil-arma",
    kind: "sekai",
    lang: "ラテン語",
    text: "Arma virumque cano, Troiae qui primus ab oris\nItaliam, fato profugus, Laviniaque venit\nlitora, multum ille et terris iactatus et alto\nvi superum, saevae memorem Iunonis ob iram.",
    translation: "武具と、ひとりの男を私は歌う。トロイアの岸から\n運命に追われ、初めてイタリアとラウィニアの\n岸へ来た男を。彼は陸でも海でも多く流離った、\n神々の力により、苛烈なユノの忘れぬ怒りゆえに。",
    speaker: "ウェルギリウス",
    source: "ローマ『アエネイス』冒頭"
  },
  {
    id: "song-sekai-hafiz-ghazal",
    kind: "sekai",
    lang: "ペルシア語",
    text: "الا یا ایها الساقی ادر کاسا و ناولها\nکه عشق آسان نمود اول ولی افتاد مشکل‌ها",
    translation: "さあ、酌人よ、盃を巡らせ、手渡せよ。\n愛は初めたやすく見えたが、難問が落ちてきた。",
    speaker: "ハーフェズ",
    source: "ペルシア『ディーワーン』冒頭ガザル"
  },
  {
    id: "song-sekai-jeong-dansim",
    kind: "sekai",
    lang: "朝鮮語",
    text: "이 몸이 죽고 죽어 일백 번 고쳐 죽어\n백골이 진토 되어 넋이라도 있고 없고\n임 향한 일편단심야 가실 줄이 있으랴",
    translation: "この身が死んで死んで、百たび生まれ変わって死んでも、\n白骨が塵土となって、魂があろうがなかろうが、\n主君へ向かう一片の丹心は、消えようか。",
    speaker: "鄭夢周",
    source: "朝鮮『丹心歌』（『青丘永言』系伝承）"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SONGS_POOL: SONGS_POOL };
}
