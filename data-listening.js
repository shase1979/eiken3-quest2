// 英検3級 リスニングクエスト（全30問）＆ ライティング道場（全10テーマ）
const LISTENING = [
  { id: "l1", audio: "What time does the library open on Sunday? It opens at ten o'clock, one hour later than on weekdays.", ja: "日曜日に図書館は何時に開きますか？平日の1時間遅れの10時に開きます。", q: "日曜日に図書館が開く時間は？", choices: ["10時", "9時", "11時", "8時"], ans: 0 },
  { id: "l2", audio: "Excuse me, how much is this T-shirt? It is two thousand yen, but today it is half price.", ja: "すみません、このTシャツはいくらですか？2000円ですが、今日は半額です。", q: "今日、このTシャツはいくら？", choices: ["1000円", "2000円", "1500円", "500円"], ans: 0 },
  { id: "l3", audio: "Did you go to the beach yesterday? No, it rained all day, so I stayed home and read a book.", ja: "昨日海に行った？いいえ、一日中雨だったので家にいて本を読んだよ。", q: "話者は昨日何をした？", choices: ["家で本を読んだ", "海へ行った", "友達と映画を見た", "買い物に行った"], ans: 0 },
  { id: "l4", audio: "Happy birthday, Amy! I bought a blue scarf for you. Oh, thank you! Blue is my favorite color.", ja: "誕生日おめでとう、エイミー！青いマフラーを買ったよ。わあ、ありがとう！青が一番好きな色なの。", q: "エイミーは何をもらった？", choices: ["青いマフラー", "赤い手袋", "青いバッグ", "白い帽子"], ans: 0 },
  { id: "l5", audio: "How do you usually go to school, Ken? I usually ride my bike, but I took the bus this morning because of the rain.", ja: "ケン、普段どうやって学校へ行くの？普段は自転車だけど、今朝は雨だったのでバスに乗ったよ。", q: "ケンは今朝どうやって学校へ行った？", choices: ["バス", "自転車", "電車", "歩き"], ans: 0 },
  { id: "l6", audio: "I'm looking for my glasses. Did you see them? Yes, they are on the kitchen table next to the cup.", ja: "メガネを探しているんだけど見た？うん、キッチンのテーブルのコップの隣にあるよ。", q: "メガネはどこにある？", choices: ["キッチンのテーブルの上", "ソファの下", "かばんの中", "テレビの前"], ans: 0 },
  { id: "l7", audio: "What would you like to order? I'll have a cheese sandwich and a cup of hot tea, please.", ja: "ご注文は何になさいますか？チーズサンドイッチとホットティーをお願いします。", q: "注文した飲み物は？", choices: ["ホットティー", "アイスコーヒー", "オレンジジュース", "ホットミルク"], ans: 0 },
  { id: "l8", audio: "When is the school music festival? It was planned for Friday, but it was changed to Saturday.", ja: "学校の音楽祭はいつ？金曜日の予定だったけど、土曜日に変更になったよ。", q: "音楽祭はいつ行われる？", choices: ["土曜日", "金曜日", "日曜日", "木曜日"], ans: 0 },
  { id: "l9", audio: "You look tired, Tom. Did you stay up late? Yes, I studied for the math test until midnight.", ja: "トム、疲れて見えるね。夜更かししたの？うん、数学のテストのために真夜中まで勉強したんだ。", q: "トムが夜更かしした理由は？", choices: ["数学のテスト勉強", "ゲームをしていた", "映画を見ていた", "サッカーの練習"], ans: 0 },
  { id: "l10", audio: "Where are you going this summer vacation? My family is going to visit my grandparents in Nagano.", ja: "今年の夏休みはどこへ行くの？家族で長野の祖父母を訪ねる予定だよ。", q: "夏休みにどこへ行く？", choices: ["長野の祖父母の家", "北海道の海", "東京の美術館", "京都のお寺"], ans: 0 },
  { id: "l11", audio: "Can you play the guitar, Yumi? No, I can't, but I have played the piano for six years.", ja: "ユミ、ギターを弾ける？いいえ、でもピアノは6年間弾いているよ。", q: "ユミが6年間続けていることは？", choices: ["ピアノ", "ギター", "バイオリン", "テニス"], ans: 0 },
  { id: "l12", audio: "Excuse me, where is the post office? Go straight down this street and turn right at the second corner.", ja: "すみません、郵便局はどこですか？この通りをまっすぐ行って、2つ目の角を右に曲がってください。", q: "郵便局へ行くには2つ目の角をどうする？", choices: ["右に曲がる", "左に曲がる", "まっすぐ進む", "引き返す"], ans: 0 },
  { id: "l13", audio: "Do you have any pets? Yes, I have a small brown dog named Pochi. I walk him every morning.", ja: "ペットを飼っていますか？はい、ポチという小さな茶色の犬を飼っています。毎朝散歩させます。", q: "ペットについて正しいのは？", choices: ["小さな茶色の犬", "大きな白い犬", "小さな黒い猫", "2匹のうさぎ"], ans: 0 },
  { id: "l14", audio: "What subject do you like best? I used to like science, but now English is my favorite.", ja: "一番好きな教科は何？以前は理科が好きだったけど、今は英語が一番好きだよ。", q: "今一番好きな教科は？", choices: ["英語", "理科", "数学", "歴史"], ans: 0 },
  { id: "l15", audio: "Don't forget to bring your camera tomorrow. Oh, thanks for reminding me. I'll put it in my bag now.", ja: "明日カメラを持ってくるのを忘れないでね。あ、思い出させてくれてありがとう。今かばんに入れておくよ。", q: "明日持っていくものは？", choices: ["カメラ", "傘", "辞書", "お弁当"], ans: 0 },
  { id: "l16", audio: "Have you ever been to Australia? No, never, but I went to Canada last year with my school.", ja: "オーストラリアに行ったことはある？いいえ一度も。でも去年学校の行事でカナダに行ったよ。", q: "話者が去年行った国は？", choices: ["カナダ", "オーストラリア", "アメリカ", "イギリス"], ans: 0 },
  { id: "l17", audio: "This soup is very delicious! Did you make it? No, my older brother cooked it for dinner.", ja: "このスープすごくおいしい！あなたが作ったの？いいえ、兄が夕食に作ってくれたんだ。", q: "スープを作ったのは誰？", choices: ["兄", "母", "姉", "話者本人"], ans: 0 },
  { id: "l18", audio: "What are you going to do after school? I have to go to the dentist at four o'clock.", ja: "放課後は何をする予定？4時に歯医者さんに行かなければならないんだ。", q: "放課後どこへ行く？", choices: ["歯医者", "図書館", "塾", "スーパー"], ans: 0 },
  { id: "l19", audio: "How many people are coming to the party? I invited ten friends, and eight of them can come.", ja: "パーティーには何人来るの？10人の友達を招待して、そのうち8人が来られるよ。", q: "パーティーに来られる友達は何人？", choices: ["8人", "10人", "6人", "12人"], ans: 0 },
  { id: "l20", audio: "Why were you late for class this morning? My alarm clock didn't ring, so I woke up at eight.", ja: "今朝どうして授業に遅刻したの？目覚まし時計が鳴らなくて、8時に起きたんだ。", q: "遅刻した理由は？", choices: ["目覚まし時計が鳴らなかった", "電車が遅れた", "自転車がパンクした", "道に迷った"], ans: 0 },
  { id: "l21", audio: "Let's meet at the station at two thirty. Sorry, I have piano practice until two thirty. How about three o'clock? OK!", ja: "2時30分に駅で会おう。ごめん、2時30分までピアノの練習があるんだ。3時はどう？いいよ！", q: "2人は何時に会うことになった？", choices: ["3時", "2時30分", "2時", "3時30分"], ans: 0 },
  { id: "l22", audio: "Could you help me carry these boxes to the third floor? Sure, no problem!", ja: "これらの箱を3階まで運ぶのを手伝ってくれる？もちろん、いいよ！", q: "箱をどこへ運ぶ？", choices: ["3階", "2階", "1階", "4階"], ans: 0 },
  { id: "l23", audio: "What's the weather like today? It's sunny now, but the forecast says it will snow tonight.", ja: "今日の天気はどう？今は晴れているけど、予報では今夜雪が降るって。", q: "今夜の天気予報は？", choices: ["雪", "晴れ", "大雨", "くもり"], ans: 0 },
  { id: "l24", audio: "I want to buy a present for my mom. How about flowers? Good idea, she loves yellow roses.", ja: "母にプレゼントを買いたいんだ。お花はどう？いい考えだね、黄色いバラが大好きなんだ。", q: "お母さんが大好きな花は？", choices: ["黄色いバラ", "赤いバラ", "白いゆり", "ピンクのチューリップ"], ans: 0 },
  { id: "l25", audio: "Did you enjoy the movie? Yes, it was very exciting, especially the ending!", ja: "映画は楽しかった？うん、すごくワクワクしたよ、特にエンディングが！", q: "映画の感想は？", choices: ["特にエンディングがワクワクした", "少し退屈だった", "長すぎた", "怖かった"], ans: 0 },
  { id: "l26", audio: "What club do you belong to? I'm in the cooking club. We made apple pie yesterday.", ja: "何部に入っているの？料理部だよ。昨日はアップルパイを作ったんだ。", q: "昨日、部活で作ったものは？", choices: ["アップルパイ", "カレー", "クッキー", "チョコレートケーキ"], ans: 0 },
  { id: "l27", audio: "May I borrow your dictionary? Sorry, I left it at home today. You can ask Mike.", ja: "辞書を借りてもいい？ごめん、今日は家に忘れてきちゃった。マイクに聞いてみて。", q: "辞書はどこにある？", choices: ["話者の家", "学校のロッカー", "マイクの机", "図書館"], ans: 0 },
  { id: "l28", audio: "How long does it take to get to the airport by train? It takes about forty-five minutes.", ja: "電車で空港までどのくらいかかりますか？約45分かかります。", q: "電車で空港まで何分かかる？", choices: ["約45分", "約30分", "約1時間", "約15分"], ans: 0 },
  { id: "l29", audio: "Who is that tall boy talking with Mr. Sato? That's David. He came from New Zealand last month.", ja: "佐藤先生と話している背の高い男の子は誰？デイビッドだよ。先月ニュージーランドから来たんだ。", q: "デイビッドはどこから来た？", choices: ["ニュージーランド", "オーストラリア", "アメリカ", "イギリス"], ans: 0 },
  { id: "l30", audio: "Please turn off your cell phones before the concert starts. Thank you for your cooperation.", ja: "コンサートが始まる前に携帯電話の電源をお切りください。ご協力ありがとうございます。", q: "アナウンスでお願いされていることは？", choices: ["携帯電話の電源を切る", "席を移動する", "写真を撮る", "飲み物を買う"], ans: 0 }
];

const WRITING = [
  {
    id: "wr1",
    topic: "What is your favorite season?",
    topicJa: "あなたの一番好きな季節は何ですか？",
    hint: "I like (季節) best. / First, 〜. / Second, 〜.",
    model: "My favorite season is spring. I have two reasons. First, the weather is warm and comfortable. Second, I can see beautiful cherry blossoms with my family. That is why I like spring best.",
    modelJa: "私の一番好きな季節は春です。理由は2つあります。1つ目に、天気が暖かくて快適だからです。2つ目に、家族と美しい桜を見られるからです。だから春が一番好きです。"
  },
  {
    id: "wr2",
    topic: "Do you like to travel to foreign countries?",
    topicJa: "外国へ旅行するのは好きですか？（行ってみたいですか？）",
    hint: "Yes, I do. I have two reasons. First, 〜. Second, 〜.",
    model: "Yes, I do. I have two reasons. First, I can learn about different cultures and languages. Second, I want to eat delicious local food there. So I would like to travel abroad.",
    modelJa: "はい、好きです。理由は2つあります。1つ目に、異なる文化や言語を学べるからです。2つ目に、現地のおいしい食べ物を食べたいからです。だから海外旅行をしたいです。"
  },
  {
    id: "wr3",
    topic: "Which do you like better, reading books or watching movies?",
    topicJa: "本を読むのと映画を見るのでは、どちらが好きですか？",
    hint: "I like (〜ing) better. I have two reasons. First, 〜. Second, 〜.",
    model: "I like watching movies better. I have two reasons. First, it is exciting to see big pictures and hear great music. Second, I can enjoy movies with my friends. That is why I like movies better.",
    modelJa: "私は映画を見る方が好きです。理由は2つあります。1つ目に、大きな映像と素晴らしい音楽を楽しむのがワクワクするからです。2つ目に、友達と一緒に楽しめるからです。"
  },
  {
    id: "wr4",
    topic: "What do you want to do during your next vacation?",
    topicJa: "次の休みに何をしたいですか？",
    hint: "I want to 〜 during my next vacation. First, 〜. Second, 〜.",
    model: "I want to visit Kyoto during my next vacation. First, I am interested in Japanese history and old temples. Second, I want to take many photos and eat matcha ice cream there.",
    modelJa: "次の休みに京都を訪れたいです。1つ目に、日本の歴史や古いお寺に興味があるからです。2つ目に、たくさん写真を撮って抹茶アイスを食べたいからです。"
  },
  {
    id: "wr5",
    topic: "Do you think it is important to study English?",
    topicJa: "英語を勉強することは大切だと思いますか？",
    hint: "Yes, I do. I have two reasons. First, 〜. Second, 〜.",
    model: "Yes, I do. I have two reasons. First, English is spoken all over the world, so we can make friends from many countries. Second, it will be very useful for my future job.",
    modelJa: "はい、そう思います。理由は2つあります。1つ目に、英語は世界中で話されているので多くの国の人と友達になれるからです。2つ目に、将来の仕事にとても役立つからです。"
  },
  {
    id: "wr6",
    topic: "What is your favorite place in your town?",
    topicJa: "あなたの町で一番好きな場所はどこですか？",
    hint: "My favorite place is 〜. First, 〜. Second, 〜.",
    model: "My favorite place in my town is the library. First, it is very quiet, so I can study there comfortably. Second, there are many interesting books and magazines I can borrow for free.",
    modelJa: "私の町で一番好きな場所は図書館です。1つ目に、とても静かなので快適に勉強できるからです。2つ目に、無料で借りられる面白い本や雑誌がたくさんあるからです。"
  },
  {
    id: "wr7",
    topic: "Do you like playing sports?",
    topicJa: "スポーツをするのは好きですか？",
    hint: "Yes, I do. (または No, I don't.) First, 〜. Second, 〜.",
    model: "Yes, I do. I have two reasons. First, playing sports is very good for my health. Second, it is fun to work together with my teammates and make good memories.",
    modelJa: "はい、好きです。理由は2つあります。1つ目に、スポーツをすることは健康にとても良いからです。2つ目に、チームメイトと協力して良い思い出を作るのが楽しいからです。"
  },
  {
    id: "wr8",
    topic: "Which do you like better, dogs or cats?",
    topicJa: "犬と猫ではどちらが好きですか？",
    hint: "I like (dogs/cats) better. First, 〜. Second, 〜.",
    model: "I like dogs better. I have two reasons. First, dogs are very friendly and cute. Second, I can go for a walk with a dog in the park every morning. That is why I like dogs.",
    modelJa: "私は犬の方が好きです。理由は2つあります。1つ目に、犬はとても人懐っこくてかわいいからです。2つ目に、毎朝公園を犬と散歩できるからです。"
  },
  {
    id: "wr9",
    topic: "What do you usually do on weekends?",
    topicJa: "週末は普段何をしますか？",
    hint: "I usually 〜 on weekends. First, 〜. Second, 〜.",
    model: "I usually spend time with my family on weekends. First, we often go shopping together and eat lunch at a restaurant. Second, I sometimes play games or watch TV with my sister at home.",
    modelJa: "週末は普段家族と過ごします。1つ目に、よく一緒に買い物に行ってレストランでランチを食べます。2つ目に、家で妹とゲームをしたりテレビを見たりします。"
  },
  {
    id: "wr10",
    topic: "Do you want to live in a big city in the future?",
    topicJa: "将来、大都会に住みたいですか？",
    hint: "Yes, I do. (または No, I don't.) First, 〜. Second, 〜.",
    model: "Yes, I do. I have two reasons. First, big cities are very convenient because there are many trains and shops. Second, there are many museums and concerts that I want to visit.",
    modelJa: "はい、住みたいです。理由は2つあります。1つ目に、電車やお店がたくさんあってとても便利だからです。2つ目に、行きたい美術館やコンサートがたくさんあるからです。"
  }
];
