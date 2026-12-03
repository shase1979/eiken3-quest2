// 英検3級 文法・会話 空欄補充クエスト（全40問）
const GRAMMAR = [
  // 現在完了
  { id: "g1", tag: "現在完了", q: "I have lived in Tokyo (　　) five years.", choices: ["for", "since", "during", "from"], ans: 0, exp: "「〜年間」と期間の長さを表すときは for を使います。" },
  { id: "g2", tag: "現在完了", q: "She has been a teacher (　　) 2020.", choices: ["since", "for", "at", "in"], ans: 0, exp: "「2020年からずっと」と始まりの時点を表すときは since を使います。" },
  { id: "g3", tag: "現在完了", q: "Have you (　　) been to Hokkaido?", choices: ["ever", "already", "yet", "ago"], ans: 0, exp: "「今までに〜したことがありますか？」は Have you ever + 過去分詞〜?" },
  { id: "g4", tag: "現在完了", q: "I have (　　) finished my homework.", choices: ["already", "yet", "ever", "still"], ans: 0, exp: "肯定文で「もう・すでに」は already を使います。" },
  { id: "g5", tag: "現在完了", q: "Ken hasn't arrived at the station (　　).", choices: ["yet", "already", "ever", "just"], ans: 0, exp: "否定文の文末で「まだ〜ない」は yet を使います。" },
  { id: "g6", tag: "現在完了", q: "How long have you (　　) English?", choices: ["studied", "study", "studying", "studies"], ans: 0, exp: "現在完了は have + 過去分詞（studied）の形にします。" },

  // 受動態（受け身）
  { id: "g7", tag: "受け身", q: "English is (　　) in many countries.", choices: ["spoken", "speak", "spoke", "speaking"], ans: 0, exp: "受け身は be動詞 + 過去分詞。speak の過去分詞は spoken です。" },
  { id: "g8", tag: "受け身", q: "This cake was (　　) by my grandmother.", choices: ["made", "make", "making", "makes"], ans: 0, exp: "「作られた」は was made（be動詞の過去形 + 過去分詞）。" },
  { id: "g9", tag: "受け身", q: "That old temple (　　) built 300 years ago.", choices: ["was", "is", "were", "did"], ans: 0, exp: "300 years ago（過去）なので単数主語に合わせて was を使います。" },
  { id: "g10", tag: "受け身", q: "This song is loved (　　) people all over the world.", choices: ["by", "to", "with", "for"], ans: 0, exp: "受け身で「〜によって」を表すときは by を使います。" },
  { id: "g11", tag: "受け身", q: "These books were (　　) by a famous author.", choices: ["written", "wrote", "write", "writing"], ans: 0, exp: "write の過去分詞は written です。" },

  // 関係代名詞
  { id: "g12", tag: "関係代名詞", q: "I have a friend (　　) lives in Australia.", choices: ["who", "which", "whose", "what"], ans: 0, exp: "先行詞が「人（a friend）」なので主格の who を使います。" },
  { id: "g13", tag: "関係代名詞", q: "This is the book (　　) I bought yesterday.", choices: ["which", "who", "where", "when"], ans: 0, exp: "先行詞が「モノ（the book）」なので which（または that）を使います。" },
  { id: "g14", tag: "関係代名詞", q: "The girl (　　) is playing the piano is my sister.", choices: ["who", "which", "whom", "what"], ans: 0, exp: "先行詞が「人（The girl）」で後ろに動詞が続くので who。" },
  { id: "g15", tag: "関係代名詞", q: "I like dogs (　　) are very friendly.", choices: ["that", "who", "what", "where"], ans: 0, exp: "動物・モノが先行詞のときは that または which を使います。" },

  // 不定詞・動名詞
  { id: "g16", tag: "動名詞", q: "My brother enjoys (　　) video games.", choices: ["playing", "to play", "play", "played"], ans: 0, exp: "enjoy の後ろは必ず動名詞（〜ing）が来ます！" },
  { id: "g17", tag: "動名詞", q: "Thank you for (　　) me to the party.", choices: ["inviting", "invite", "to invite", "invited"], ans: 0, exp: "前置詞（for）の後ろに動詞を置くときは 〜ing にします。" },
  { id: "g18", tag: "不定詞", q: "I want (　　) a doctor in the future.", choices: ["to be", "being", "be", "been"], ans: 0, exp: "want の後ろは不定詞（to + 動詞の原形）が来ます。" },
  { id: "g19", tag: "不定詞", q: "It is important (　　) breakfast every morning.", choices: ["to eat", "eat", "eating", "ate"], ans: 0, exp: "It is + 形容詞 + to 動詞の原形「〜することは…だ」の重要構文！" },
  { id: "g20", tag: "不定詞", q: "She went to the library (　　) some books.", choices: ["to borrow", "borrowing", "borrowed", "borrow"], ans: 0, exp: "「本を借りるために」と目的を表すときは to + 動詞の原形。" },
  { id: "g21", tag: "動名詞", q: "Please finish (　　) your room before dinner.", choices: ["cleaning", "to clean", "clean", "cleaned"], ans: 0, exp: "finish の後ろも動名詞（〜ing）をとる定番動詞です！" },
  { id: "g22", tag: "不定詞", q: "Could you tell me how (　　) to the museum?", choices: ["to get", "getting", "get", "got"], ans: 0, exp: "how to + 動詞の原形 で「〜の仕方・行き方」になります。" },

  // 比較
  { id: "g23", tag: "比較", q: "Mt. Fuji is (　　) than any other mountain in Japan.", choices: ["higher", "high", "highest", "more high"], ans: 0, exp: "than があるので比較級 higher を使います。" },
  { id: "g24", tag: "比較", q: "Soccer is the (　　) popular sport in our school.", choices: ["most", "more", "best", "very"], ans: 0, exp: "長い形容詞（popular）の最上級は the most + 形容詞。" },
  { id: "g25", tag: "比較", q: "This bag is (　　) expensive than that one.", choices: ["more", "most", "much", "very"], ans: 0, exp: "expensive の比較級は more expensive + than。" },
  { id: "g26", tag: "比較", q: "Ken can run as (　　) as his older brother.", choices: ["fast", "faster", "fastest", "more fast"], ans: 0, exp: "as 〜 as の間には形容詞・副詞の原級（元の形）を入れます。" },
  { id: "g27", tag: "比較", q: "Which season do you like (　　), spring or fall?", choices: ["better", "best", "good", "well"], ans: 0, exp: "2つ（spring or fall）を比べるときは比較級 better を使います。" },

  // 接続詞・間接疑問文・助動詞
  { id: "g28", tag: "接続詞", q: "If it (　　) sunny tomorrow, we will go on a picnic.", choices: ["is", "will be", "was", "be"], ans: 0, exp: "if（もし〜なら）の節の中では、未来のことでも現在形を使います！" },
  { id: "g29", tag: "接続詞", q: "I couldn't go out (　　) it was raining heavily.", choices: ["because", "so", "but", "if"], ans: 0, exp: "「ひどい雨だったので」と理由をつなぐときは because。" },
  { id: "g30", tag: "間接疑問文", q: "Do you know where (　　)?", choices: ["he lives", "does he live", "lives he", "is he live"], ans: 0, exp: "間接疑問文は「疑問詞 + 主語 + 動詞」の語順（he lives）にします。" },
  { id: "g31", tag: "助動詞", q: "You (　　) not run in the hallway.", choices: ["must", "have", "need", "are"], ans: 0, exp: "must not で「〜してはいけない（禁止）」を表します。" },
  { id: "g32", tag: "助動詞", q: "We (　　) to wear uniforms at school.", choices: ["have", "must", "should", "can"], ans: 0, exp: "後ろに to があるので have to（〜しなければならない）が正解。" },
  { id: "g33", tag: "分詞", q: "Look at the boy (　　) under the tree.", choices: ["sleeping", "sleep", "slept", "to sleep"], ans: 0, exp: "「木の下で眠っている少年」は現在分詞 sleeping で後ろから修飾。" },
  { id: "g34", tag: "分詞", q: "The language (　　) in Brazil is Portuguese.", choices: ["spoken", "speaking", "speak", "spoke"], ans: 0, exp: "「話されている言語」は受け身の意味なので過去分詞 spoken。" },

  // 会話表現
  { id: "g35", tag: "会話", q: "A: (　　) you like some orange juice?\nB: Yes, please.", choices: ["Would", "Do", "Are", "Will"], ans: 0, exp: "Would you like 〜? で「〜はいかがですか？」の丁寧な表現。" },
  { id: "g36", tag: "会話", q: "A: How (　　) going to the movies tonight?\nB: Sounds great!", choices: ["about", "many", "much", "long"], ans: 0, exp: "How about 〜ing? で「〜するのはどう？」と提案します。" },
  { id: "g37", tag: "会話", q: "A: Thank you for helping me.\nB: You're (　　).", choices: ["welcome", "fine", "great", "right"], ans: 0, exp: "Thank you. の返事の定番は You're welcome.（どういたしまして）。" },
  { id: "g38", tag: "会話", q: "A: (　　) I speak to Ken, please?\nB: Speaking.", choices: ["May", "Must", "Will", "Do"], ans: 0, exp: "電話で「〜さんをお願いします」は May I speak to 〜?" },
  { id: "g39", tag: "会話", q: "A: What's the (　　)? You look pale.\nB: I have a headache.", choices: ["matter", "thing", "wrong", "problem"], ans: 0, exp: "What's the matter? で「どうしたの？」（What's wrong? もOK）。" },
  { id: "g40", tag: "会話", q: "A: Excuse me. How can I get to the station?\nB: Go (　　) and turn left at the corner.", choices: ["straight", "right", "long", "near"], ans: 0, exp: "道案内の定番 Go straight（まっすぐ行く）です！" }
];
