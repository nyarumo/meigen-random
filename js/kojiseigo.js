// 故事成語。origin は出典と、もとになる話の要約。
var KOJISEIGO = [
  {
    id: "koji-i-no-naka",
    kind: "koji",
    text: "井の中の蛙",
    reading: "いのなかのかわず",
    meaning: "狭い世界しか知らず、広い見識がないこと。",
    origin: "『荘子』秋水。井戸の中の蛙は、海の広さを知らない。"
  },
  {
    id: "koji-garyou-tensei",
    kind: "koji",
    text: "画竜点睛",
    reading: "がりょうてんせい",
    meaning: "最後に加える、最も大切な仕上げ。",
    origin: "『歴代名画記』。張僧繇が描いた竜は、瞳を入れると天へ昇った。"
  },
  {
    id: "koji-gashin-shoutan",
    kind: "koji",
    text: "臥薪嘗胆",
    reading: "がしんしょうたん",
    meaning: "悔しさをこらえて、再起のために苦労を重ねること。",
    origin: "『史記』など。越王勾践が呉への復讐を忘れまいと、苦い胆をなめた。薪の上に寝たという話は、後の書が加えたもの。"
  },
  {
    id: "koji-kanpeki",
    kind: "koji",
    text: "完璧",
    reading: "かんぺき",
    meaning: "欠点が一つもないこと。",
    origin: "『史記』藺相如列伝。藺相如が和氏の璧を、傷なく趙へ持ち帰った。"
  },
  {
    id: "koji-kanpou",
    kind: "koji",
    text: "管鮑の交わり",
    reading: "かんぽうのまじわり",
    meaning: "地位や利害をこえた、固い友情。",
    origin: "『史記』管晏列伝。管仲と鮑叔牙の、利害をこえた友情。"
  },
  {
    id: "koji-kiyuu",
    kind: "koji",
    text: "杞憂",
    reading: "きゆう",
    meaning: "無用の心配。とりこし苦労。",
    origin: "『列子』天瑞。杞の人が、天が落ちてこないかと心配して寝食を忘れた。"
  },
  {
    id: "koji-gyofu",
    kind: "koji",
    text: "漁夫の利",
    reading: "ぎょふのり",
    meaning: "争っている二者のすきに、第三者が利益を得ること。",
    origin: "『戦国策』燕策。蛤と鴫が争うすきに、漁夫が両方を捕まえた。"
  },
  {
    id: "koji-gukou",
    kind: "koji",
    text: "愚公移山",
    reading: "ぐこういざん",
    meaning: "たゆまず続ければ、大きなことでも成し遂げられるというたとえ。",
    origin: "『列子』湯問。愚公が家の前の山を、子や孫と掘り移そうとした。"
  },
  {
    id: "koji-kokushuu",
    kind: "koji",
    text: "刻舟求剣",
    reading: "こくしゅうきゅうけん",
    meaning: "状況が変わったのに、古いやり方にこだわること。",
    origin: "『呂氏春秋』察今。舟から剣を落とした者が、落ちた場所を舟べりに刻み、あとからその下を探した。"
  },
  {
    id: "koji-goetsu",
    kind: "koji",
    text: "呉越同舟",
    reading: "ごえつどうしゅう",
    meaning: "仲の悪い者どうしが、同じ場所に居合わせること。",
    origin: "『孫子』九地。仲の悪い呉と越の人も、同じ舟で嵐に遭えば助け合う。"
  },
  {
    id: "koji-gojippo",
    kind: "koji",
    text: "五十歩百歩",
    reading: "ごじっぽひゃっぽ",
    meaning: "わずかな違いだけで、本質は同じであること。",
    origin: "『孟子』梁恵王上。五十歩逃げた者が、百歩逃げた者を臆病だと笑った。"
  },
  {
    id: "koji-saiou",
    kind: "koji",
    text: "塞翁が馬",
    reading: "さいおうがうま",
    meaning: "幸せも不幸も、あとでどう転ぶか分からないというたとえ。",
    origin: "『淮南子』人間訓。辺境の老人の馬が、不幸と幸福を何度も入れ替えた。"
  },
  {
    id: "koji-sanko",
    kind: "koji",
    text: "三顧の礼",
    reading: "さんこのれい",
    meaning: "上位の者が、礼を尽くして人を招くこと。",
    origin: "『三国志』蜀書。劉備が諸葛亮を三度訪ねた。"
  },
  {
    id: "koji-sannin-seiko",
    kind: "koji",
    text: "三人成虎",
    reading: "さんにんせいこ",
    meaning: "根拠のない話でも、多くの人が言うと本当だと思われてしまうこと。",
    origin: "『戦国策』魏策。市に虎が出たと一人が言っても信じないが、三人まで言うと信じてしまう、という話。"
  },
  {
    id: "koji-shika-uma",
    kind: "koji",
    text: "指鹿為馬",
    reading: "しかをさしてうまとなす",
    meaning: "上の者が、間違ったことを力で正しいと言い張ること。",
    origin: "『史記』秦始皇本紀。趙高が鹿を献上して馬だと言い、反対する者を罪に陥れた。"
  },
  {
    id: "koji-shimen-soka",
    kind: "koji",
    text: "四面楚歌",
    reading: "しめんそか",
    meaning: "周りがみな敵で、孤立して助けがないこと。",
    origin: "『史記』項羽本紀。項羽が垓下で、四方から楚の歌が聞こえるのを聞いた。"
  },
  {
    id: "koji-suikou",
    kind: "koji",
    text: "推敲",
    reading: "すいこう",
    meaning: "文章の字句を、何度も練り直すこと。",
    origin: "『唐詩紀事』。賈島が「推す」か「敲く」か迷い、韓愈の助言で「敲く」に決めた。"
  },
  {
    id: "koji-souseki",
    kind: "koji",
    text: "漱石枕流",
    reading: "そうせきちんりゅう",
    meaning: "間違えても、こじつけて自分の非を認めないこと。",
    origin: "『世説新語』排調。孫楚が言い誤り、指摘されてもこじつけて非を認めなかった。"
  },
  {
    id: "koji-soumoku",
    kind: "koji",
    text: "草木皆兵",
    reading: "そうもくかいへい",
    meaning: "恐れのあまり、何もかも敵に見えること。",
    origin: "『晋書』苻堅載記。淝水の戦いで苻堅が、山の草木まで晋の兵に見えた。"
  },
  {
    id: "koji-dasoku",
    kind: "koji",
    text: "蛇足",
    reading: "だそく",
    meaning: "よけいな付け足し。なくてもよいもの。",
    origin: "『戦国策』斉策。蛇の絵を競い、先に終えた者が足を描き足したために負けた。"
  },
  {
    id: "koji-chousan",
    kind: "koji",
    text: "朝三暮四",
    reading: "ちょうさんぼし",
    meaning: "目先の違いにだまされて、結果は同じだと気づかないこと。",
    origin: "『荘子』斉物論。猿に「朝三つ、暮れ四つ」と言うと怒り、「朝四つ、暮れ三つ」と言うと喜んだ。"
  },
  {
    id: "koji-tora",
    kind: "koji",
    text: "虎の威を借る狐",
    reading: "とらのいをかるきつね",
    meaning: "自分に力はないのに、他人の権勢を借りて威張ること。",
    origin: "『戦国策』楚策。狐が虎の威光を借りて、ほかの獣をおどした。"
  },
  {
    id: "koji-tourou",
    kind: "koji",
    text: "螳螂の斧",
    reading: "とうろうのおの",
    meaning: "身のほどを知らず、強い相手に立ち向かうことのたとえ。",
    origin: "『荘子』人間世。カマキリが車のわだちを前足で止めようとした、というたとえ。"
  },
  {
    id: "koji-bashoku",
    kind: "koji",
    text: "泣いて馬謖を斬る",
    reading: "ないてばしょくをきる",
    meaning: "私情を捨て、規律のために厳しい処分をすること。",
    origin: "『三国志』蜀書。街亭で命令に背いた馬謖を、諸葛亮が涙を流して処刑した。"
  },
  {
    id: "koji-haisui",
    kind: "koji",
    text: "背水の陣",
    reading: "はいすいのじん",
    meaning: "退けない状況に身を置き、全力で事に当たること。",
    origin: "『史記』淮陰侯列伝。韓信が川を背に陣を敷き、退けない兵に戦わせた。"
  },
  {
    id: "koji-haichuu",
    kind: "koji",
    text: "杯中の蛇影",
    reading: "はいちゅうのだえい",
    meaning: "疑いから、ないものをあると思い込むこと。",
    origin: "『晋書』楽広伝。杯の酒に蛇が映り、飲んだ人が病んだが、壁に掛けた弓の影だと分かると治った。"
  },
  {
    id: "koji-hyakubun",
    kind: "koji",
    text: "百聞は一見に如かず",
    reading: "ひゃくぶんはいっけんにしかず",
    meaning: "何度聞くよりも、一度自分の目で見るほうが確かだということ。",
    origin: "『漢書』趙充国伝。趙充国が「百聞は一見に如かず」と言い、自ら現地へ向かった。"
  },
  {
    id: "koji-fukusui",
    kind: "koji",
    text: "覆水盆に返らず",
    reading: "ふくすいぼんにかえらず",
    meaning: "一度してしまったことは、元に戻せないということ。",
    origin: "『拾遺記』に伝わる。太公望が別れた妻に、こぼした水は盆に戻せないと示した。"
  },
  {
    id: "koji-moubo",
    kind: "koji",
    text: "孟母三遷",
    reading: "もうぼさんせん",
    meaning: "子どもの教育には、環境を選ぶことが大切だというたとえ。",
    origin: "『列女伝』。孟子の母が、教育のため住まいを三度移した。"
  },
  {
    id: "koji-mujun",
    kind: "koji",
    text: "矛盾",
    reading: "むじゅん",
    meaning: "話や考えのつじつまが合わないこと。",
    origin: "『韓非子』難一。盾と矛を「どちらも無敵」と売った商人が、両方を突き合わせる問いに答えられなかった。"
  },
  {
    id: "koji-gishin-anki",
    kind: "koji",
    text: "疑心暗鬼",
    reading: "ぎしんあんき",
    meaning: "疑いが強すぎて、何でもないことが恐ろしく見えること。",
    origin: "『列子』説符。斧をなくした人が、隣人の仕草をすべて盗んだしるしに見たが、斧が見つかるとそうは見えなくなった。"
  },
  {
    id: "koji-keisetsu",
    kind: "koji",
    text: "蛍雪の功",
    reading: "けいせつのこう",
    meaning: "苦労を重ねて、学問にはげむこと。",
    origin: "『晋書』車胤伝。車胤は蛍を袋に集めた光で夜も書を読んだ。雪明かりで読んだ孫康の話は、後の書が伝える。"
  },
  {
    id: "koji-dancho",
    kind: "koji",
    text: "断腸の思い",
    reading: "だんちょうのおもい",
    meaning: "はらわたを断つほど、深く悲しむこと。",
    origin: "『世説新語』黜免。捕らえられた子猿を追った母猿が、悲しみのあまり腸を断って死んだ。"
  },
  {
    id: "koji-tazan",
    kind: "koji",
    text: "他山の石",
    reading: "たざんのいし",
    meaning: "他人の言行を、自分を磨く手本にすること。",
    origin: "『詩経』小雅・鶴鳴。「他山の石、以て玉を攻むべし。」よその石でも、自分の玉を磨く役に立つ。"
  },
  {
    id: "koji-toryumon",
    kind: "koji",
    text: "登竜門",
    reading: "とうりゅうもん",
    meaning: "立身出世のための、難しい関門。",
    origin: "『後漢書』党錮列伝。黄河の竜門を登った鯉は竜になるといい、李膺に認められることを登竜門と呼んだ。"
  },
  {
    id: "koji-yotou-kunik",
    kind: "koji",
    text: "羊頭狗肉",
    reading: "ようとうくにく",
    meaning: "見かけは立派でも、中身が伴わないこと。",
    origin: "『晏子春秋』内篇雑下に、門へ牛の頭を掲げて内では馬の肉を売る、というたとえがある。後に羊の頭と犬の肉の話として広まった。"
  },
  {
    id: "koji-enboku",
    kind: "koji",
    text: "縁木求魚",
    reading: "えんぼくきゅうぎょ",
    meaning: "方法を誤って、目的を達せられないこと。",
    origin: "『孟子』梁恵王上。木に登って魚を求めるように、やり方が違えば望むものは得られない。"
  },
  {
    id: "koji-gekirin",
    kind: "koji",
    text: "逆鱗に触れる",
    reading: "げきりんにふれる",
    meaning: "目上の人の、怒らせてはならない点に触れること。",
    origin: "『韓非子』説難。竜の喉の下には逆さに生えた鱗があり、これに触れた者は殺されるという。"
  },
  {
    id: "koji-shushu-taito",
    kind: "koji",
    text: "守株待兎",
    reading: "しゅしゅたいと",
    meaning: "一度うまくいった方法に頼り、時の変化に対応できないこと。",
    origin: "『韓非子』五蠹。兎が切り株に当たって死んだのを見た宋人が、また来るのを待って田を耕さなくなった。"
  },
  {
    id: "koji-gabei",
    kind: "koji",
    text: "画餅に帰す",
    reading: "がべいにきす",
    meaning: "計画や骨折りが、役に立たず無駄に終わること。",
    origin: "『三国志』魏書・盧毓伝。名声は地面に描いた餅のようなもので、食べることはできない、と盧毓が言った。"
  },
  {
    id: "koji-shutsuran",
    kind: "koji",
    text: "出藍の誉れ",
    reading: "しゅつらんのほまれ",
    meaning: "教えを受けた者が、師よりも優れること。",
    origin: "『荀子』勧学。藍から採った青は、もとの藍の葉より青い、というたとえから。"
  },
  {
    id: "koji-kunik",
    kind: "koji",
    text: "苦肉の策",
    reading: "くにくのさく",
    meaning: "自分の身を痛め、相手を信じさせて仕掛ける計略。",
    origin: "『三国志演義』。周瑜が黄蓋を打ち、その傷を見せて曹操に偽りの降伏を信じさせた。史書の偽降に、打擲の場面を小説が加えた。"
  },
  {
    id: "koji-suigyo",
    kind: "koji",
    text: "水魚の交わり",
    reading: "すいぎょのまじわり",
    meaning: "切っても切れない、きわめて親しい間柄。",
    origin: "『三国志』蜀書・諸葛亮伝。劉備は、諸葛亮を得たのは魚が水を得たようなものだと言った。"
  },
  {
    id: "koji-hakubi",
    kind: "koji",
    text: "白眉",
    reading: "はくび",
    meaning: "多くの中で、最もすぐれている人や物。",
    origin: "『三国志』蜀書・馬良伝。馬氏の五兄弟のうち、眉に白毛のあった馬良が最も優れていた。"
  },
  {
    id: "koji-hakyo",
    kind: "koji",
    text: "破鏡重円",
    reading: "はきょうちょうえん",
    meaning: "別れた夫婦が、再び一緒になること。",
    origin: "『本事詩』。徐徳言は妻の楽昌公主と鏡を二つに割り、離れても鏡を合わせて再会すると約した。"
  },
  {
    id: "koji-keikou",
    kind: "koji",
    text: "鶏口牛後",
    reading: "けいこうぎゅうご",
    meaning: "大きな集団の末席より、小さい集団の長の方がよいということ。",
    origin: "『戦国策』韓策。「鶏口となるも、牛後となるなかれ。」『史記』蘇秦列伝もこの語を引く。"
  },
  {
    id: "koji-kobun",
    kind: "koji",
    text: "鴻門の会",
    reading: "こうもんのかい",
    meaning: "命に関わる、危険な宴会や会談。",
    origin: "『史記』項羽本紀。劉邦が項羽の陣に赴いた宴で、項荘が剣舞にかこつけて劉邦を討とうとした。"
  },
  {
    id: "koji-dohatsu",
    kind: "koji",
    text: "怒髪天を衝く",
    reading: "どはつてんをつく",
    meaning: "激しく怒って、髪の毛が逆立つこと。",
    origin: "『史記』藺相如列伝。秦王の不実に藺相如が怒り、髪が冠を押し上げるほど逆立った。"
  },
  {
    id: "koji-funkei",
    kind: "koji",
    text: "刎頸の交わり",
    reading: "ふんけいのまじわり",
    meaning: "互いのために命も捨てる、固い友情。",
    origin: "『史記』藺相如列伝。藺相如と廉頗は、互いのために頸を刎ねられてもよいと誓う仲となった。"
  },
  {
    id: "koji-fukei",
    kind: "koji",
    text: "負荊請罪",
    reading: "ふけいせいざい",
    meaning: "自ら罰を受けて、相手に罪をわびること。",
    origin: "『史記』藺相如列伝。廉頗は荊のむちを背負い、藺相如のもとへ出向いて罪を請うた。"
  },
  {
    id: "koji-keimei",
    kind: "koji",
    text: "鶏鳴狗盗",
    reading: "けいめいくとう",
    meaning: "小さな技でも、ときには役に立つということ。また、その技を持つ人。",
    origin: "『史記』孟嘗君列伝。犬の鳴きまねで毛皮を盗み、鶏の鳴きまねで関を開かせた食客が、孟嘗君を秦から救い出した。"
  },
  {
    id: "koji-yakuhou",
    kind: "koji",
    text: "約法三章",
    reading: "やくほうさんしょう",
    meaning: "簡単な決まりを、少数に絞って約束すること。",
    origin: "『史記』高祖本紀。劉邦は関中に入ると、法を殺人・傷害・窃盗の三条に限ると人民と約した。"
  },
  {
    id: "koji-ikin",
    kind: "koji",
    text: "衣錦還郷",
    reading: "いきんかんきょう",
    meaning: "出世して、故郷へ帰ること。",
    origin: "『史記』項羽本紀。項羽は、富貴になって故郷へ帰らないのは、錦を着て夜歩くようなものだと言った。"
  },
  {
    id: "koji-hafuchin",
    kind: "koji",
    text: "破釜沈舟",
    reading: "はふちんしゅう",
    meaning: "退路を断って、決死の覚悟で事に当たること。",
    origin: "『史記』項羽本紀。項羽は河を渡ると釜を破り舟を沈め、退けないまま鉅鹿で戦った。"
  },
  {
    id: "koji-ichiji-senkin",
    kind: "koji",
    text: "一字千金",
    reading: "いちじせんきん",
    meaning: "文章の一語一語が、きわめてすぐれていること。",
    origin: "『史記』呂不韋列伝。呂不韋は『呂氏春秋』を市門に掲げ、一字を改められる者には千金を与えると言った。"
  },
  {
    id: "koji-shuchi",
    kind: "koji",
    text: "酒池肉林",
    reading: "しゅちにくりん",
    meaning: "ぜいたくと遊興の限りを尽くすこと。",
    origin: "『史記』殷本紀。紂王は酒を池に満たし、肉を林のように吊るして、夜も宴会を続けた。"
  },
  {
    id: "koji-monzen-jakura",
    kind: "koji",
    text: "門前雀羅を張る",
    reading: "もんぜんじゃくらをはる",
    meaning: "権勢を失って、訪問する人が絶えること。",
    origin: "『史記』汲鄭列伝。翟公が官を退くと客は絶え、門前に雀を捕る網を張れるほどになった。"
  },
  {
    id: "koji-mosui",
    kind: "koji",
    text: "毛遂自薦",
    reading: "もうすいじせん",
    meaning: "自分から能力を売り込んで、仕事を引き受けること。",
    origin: "『史記』平原君列伝。食客の毛遂は、楚への使いに自ら同行を願い出て、交渉をまとめた。"
  },
  {
    id: "koji-nochuu",
    kind: "koji",
    text: "嚢中の錐",
    reading: "のうちゅうのきり",
    meaning: "才能のある人は、隠れていてもやがて頭角を現すというたとえ。",
    origin: "『史記』平原君列伝。毛遂は、袋の中の錐は先端が外へ出ると言い、自分を用いれば才能が現れると説いた。"
  },
  {
    id: "koji-moubo-danki",
    kind: "koji",
    text: "孟母断機",
    reading: "もうぼだんき",
    meaning: "学問や仕事を、途中でやめてはならないという教え。",
    origin: "『列女伝』母儀。孟子が学をやめて帰ると、母は織りかけの機を断ち、途中でやめるのはこれと同じだと諭した。"
  },
  {
    id: "koji-soushin",
    kind: "koji",
    text: "曾参殺人",
    reading: "そうしんさつじん",
    meaning: "根のない話でも、何度も聞くと信じ込んでしまうこと。",
    origin: "『戦国策』秦策。曾参は人を殺さないが、三人が続けて「殺した」と言うと、母も機を下りて逃げた。"
  },
  {
    id: "koji-hakuroku",
    kind: "koji",
    text: "伯楽一顧",
    reading: "はくろくいっこ",
    meaning: "権威ある人が一度認めると、その価値が急に上がること。",
    origin: "『戦国策』燕策。売れなかった駿馬も、伯楽が振り返って一目見ると、値段が十倍になった。"
  },
  {
    id: "koji-shiba",
    kind: "koji",
    text: "死馬の骨を買う",
    reading: "しばのほねをかう",
    meaning: "まず形から誠意を示せば、本当に求める人材が集まるというたとえ。",
    origin: "『戦国策』燕策。郭隗は、死んだ名馬の骨を高く買った君主のもとへ生きた名馬が集まった話を引き、まず自分を厚く遇するよう説いた。"
  },
  {
    id: "koji-kaden-rika",
    kind: "koji",
    text: "瓜田李下",
    reading: "かでんりか",
    meaning: "疑われるような振る舞いは、避けるべきだということ。",
    origin: "『文選』所収の古楽府「君子行」。瓜畑で靴を履き直さず、李の木の下で冠を直さない。"
  },
  {
    id: "koji-enji",
    kind: "koji",
    text: "掩耳盗鈴",
    reading: "えんじとうれい",
    meaning: "自分だけが知らないふりをしても、悪い行いは隠せないということ。",
    origin: "『呂氏春秋』自知。鐘を盗む者が自分の耳をふさぎ、自分に聞こえなければ人にも知れないと思った。後に鈴の話として広まった。"
  },
  {
    id: "koji-handan-ayumi",
    kind: "koji",
    text: "邯鄲の歩み",
    reading: "かんたんのあゆみ",
    meaning: "人の真似に失敗し、自分の持ち味まで失うこと。",
    origin: "『荘子』秋水。邯鄲の人の歩き方を学ぼうとした少年は、それを覚えられず、元の歩き方まで忘れた。"
  },
  {
    id: "koji-kochou",
    kind: "koji",
    text: "胡蝶の夢",
    reading: "こちょうのゆめ",
    meaning: "現実と夢の区別がつかないこと。また、人生のはかなさ。",
    origin: "『荘子』斉物論。荘周は蝶になる夢を見て、目覚めのあと、自分と蝶のどちらが本物か分からなくなった。"
  },
  {
    id: "koji-mokkei",
    kind: "koji",
    text: "木鶏",
    reading: "もっけい",
    meaning: "修養を積んで、心が少しも動じないこと。",
    origin: "『荘子』達生。鍛えられた闘鶏は木で彫った鶏のように動じず、ほかの鶏は相手にしなくなった。"
  },
  {
    id: "koji-houchou",
    kind: "koji",
    text: "庖丁解牛",
    reading: "ほうちょうかいぎゅう",
    meaning: "熟練して、難しいことを無理なくこなす技。",
    origin: "『荘子』養生主。庖丁は骨のすきまに刃を通して牛を解体し、十九年使った刃も砥石にかけなかった。"
  },
  {
    id: "koji-gogyuu",
    kind: "koji",
    text: "呉牛喘月",
    reading: "ごぎゅうぜんげつ",
    meaning: "一度苦しんだあまり、似たものを見ても過剰に恐れること。",
    origin: "『世説新語』言語。呉の牛は暑さに苦しみ、月を太陽と見誤って喘ぐ、と満奮が言った。"
  },
  {
    id: "koji-shichiho",
    kind: "koji",
    text: "七歩の才",
    reading: "しちほのさい",
    meaning: "歩むあいだに詩を作るほど、文才がすぐれていること。",
    origin: "『世説新語』文学。曹植は七歩歩くあいだに詩を作れと命じられ、豆を煮る詩を詠んだ。"
  },
  {
    id: "koji-rakuyou",
    kind: "koji",
    text: "洛陽の紙価を高める",
    reading: "らくようのしかをたかめる",
    meaning: "著作がもてはやされ、大いに売れること。",
    origin: "『晋書』左思伝。左思の『三都賦』を人々が争って写し、洛陽の紙の値段が上がった。"
  },
  {
    id: "koji-ryoujou",
    kind: "koji",
    text: "梁上の君子",
    reading: "りょうじょうのくんし",
    meaning: "盗人を遠回しに指す語。また、梁の上に隠れる盗人。",
    origin: "『後漢書』陳寔伝。陳寔は梁の上に隠れた盗人を「梁上の君子」と呼び、諭して改心させた。"
  },
  {
    id: "koji-handan-yume",
    kind: "koji",
    text: "邯鄲の夢",
    reading: "かんたんのゆめ",
    meaning: "人生の栄華が、ほんの短い夢にすぎないというたとえ。",
    origin: "『枕中記』。邯鄲の盧生は、粟の飯が炊けるあいだに、一生の栄華を極める夢を見た。"
  },
  {
    id: "koji-nanka",
    kind: "koji",
    text: "南柯の夢",
    reading: "なんかのうち",
    meaning: "はかない栄華の夢。人生の栄えが束の間であること。",
    origin: "『南柯太守伝』。淳于棼は槐安国で栄華を極めた夢を見たが、それは槐の木の下の蟻の国だった。"
  },
  {
    id: "koji-koketsu",
    kind: "koji",
    text: "虎穴に入らずんば虎子を得ず",
    reading: "こけつにいらずんばこじをえず",
    meaning: "危険を冒さなければ、大きな成果は得られないということ。",
    origin: "『後漢書』班超伝。班超は「虎穴に入らずんば虎子を得ず」と言い、匈奴の使者を夜襲した。"
  },
  {
    id: "koji-kouzan",
    kind: "koji",
    text: "高山流水",
    reading: "こうざんりゅうすい",
    meaning: "自分の心を真に理解してくれる、親しい友のたとえ。",
    origin: "『呂氏春秋』本味。伯牙が琴で高山や流水を思うと、鍾子期はそれを聞き分けた。子期の死後、伯牙は弦を断った。"
  },
  {
    id: "koji-hachiku",
    kind: "koji",
    text: "破竹の勢い",
    reading: "はちくのいきおい",
    meaning: "竹を割るように、とどまることなく勢いが進むこと。",
    origin: "『晋書』杜預伝。杜預は、竹を割れば数節のあと刃は自ら進むと言い、呉を攻めた。"
  },
  {
    id: "koji-fuusei",
    kind: "koji",
    text: "風声鶴唳",
    reading: "ふうせいかくれい",
    meaning: "敗残のあまり、わずかな物音にもおびえること。",
    origin: "『晋書』謝玄伝。淝水で敗れた苻堅の兵は、風の音や鶴の鳴き声まで追手が来たと恐れた。"
  },
  {
    id: "koji-touben",
    kind: "koji",
    text: "投鞭断流",
    reading: "とうべんだんりゅう",
    meaning: "兵の数がきわめて多いこと。また、その多さを誇ること。",
    origin: "『晋書』苻堅載記。苻堅は、兵の鞭を川に投げれば流れを断てるほどだと、自軍の多さを誇った。"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { KOJISEIGO: KOJISEIGO };
}
