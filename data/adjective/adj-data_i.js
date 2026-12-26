// 形容詞ゲーム用データ「い」
// 収録：いい・いそがしい・いたい・いろいろな
// 4語、合計20問

export default [
  {
    itemNo: 10,
    adjective: "いい",
    type: "い形容詞",
    lesson: 8,
    stem: "良（よ）",
    questions: [
      {
        no: 1,
        question: "今日は天気が（　）です。",
        hiragana: "きょうはてんきが（　）です。",
        image: "tenki_ii.png",
        imageNote: "太陽が出ていて、空が青い晴れた天気",
        display: "いい",
        speech: "きょうわてんきがいいです。",
        correctChoice: "いい",
        wrongChoices: ["く", "くて", "くない"],
        note: ""
      },
      {
        no: 2,
        question: "今日は天気が（　）です。",
        hiragana: "きょうはてんきが（　）です。",
        image: "tenki_ii.png",
        imageNote: "太陽が出ていて、空が青い晴れた天気・×印",
        display: "良くない（よくない）",
        speech: "きょうわてんきがよくないです。",
        correctChoice: "くない",
        wrongChoices: ["い", "いくない", "くて"],
        note: ""
      },
      {
        no: 3,
        question: "昨日は天気が（　）です。",
        hiragana: "きのうはてんきが（　）です。",
        image: "tenki_ii.png",
        imageNote: "太陽が出ていて、空が青い晴れた天気",
        display: "良かった（よかった）",
        speech: "きのうわてんきがよかったです。",
        correctChoice: "かった",
        wrongChoices: ["い", "くなかった", "くない"],
        note: ""
      },
      {
        no: 4,
        question: "昨日は天気が（　）です。",
        hiragana: "きのうはてんきが（　）です。",
        image: "tenki_ii.png",
        imageNote: "太陽が出ていて、空が青い晴れた天気・×印",
        display: "良くなかった（よくなかった）",
        speech: "きのうわてんきがよくなかったです。",
        correctChoice: "くなかった",
        wrongChoices: ["かった", "いなかった", "くない"],
        note: ""
      },
      {
        no: 5,
        question: "今日は（　）天気です。",
        hiragana: "きょうは（　）てんきです。",
        image: "tenki_ii.png",
        imageNote: "太陽が出ていて、空が青い晴れた天気",
        display: "いい",
        speech: "きょうわいいてんきです。",
        correctChoice: "いい",
        wrongChoices: ["いな", "く", "かった"],
        note: ""
      },
      {
        no: 6,
        question: "今日は天気が（　）、山がきれいです。",
        hiragana: "きょうはてんきが（　）、やまがきれいです。",
        image: "tenki_ii.png",
        imageNote: "太陽が出ていて、空が青い晴れた天気",
        display: "良くて（よくて）",
        speech: "きょうわてんきがよくて、やまがきれいです。",
        correctChoice: "くて",
        wrongChoices: ["い", "かった", "いで"],
        note: ""
      }
    ]
  },

  {
    itemNo: 11,
    adjective: "いそがしい",
    type: "い形容詞",
    lesson: 8,
    stem: "忙（いそが）",
    questions: [
      {
        no: 1,
        question: "この人は（　）です。",
        hiragana: "このひとは（　）です。",
        image: "isogashii.png",
        imageNote: "机に本やノートがたくさんあり、時計を気にしながら汗して作業している人",
        display: "忙しい（いそがしい）",
        speech: "このひとわいそがしいです。",
        correctChoice: "しい",
        wrongChoices: ["しく", "しくて", "しくない"],
        note: ""
      },
      {
        no: 2,
        question: "この人は（　）です。",
        hiragana: "このひとは（　）です。",
        image: "isogashii.png",
        imageNote: "No.1と同じ場面・イラスト全体に大きな×印",
        display: "忙しくない（いそがしくない）",
        speech: "このひとわいそがしくないです。",
        correctChoice: "しくない",
        wrongChoices: ["しいくない", "しいない", "しいじゃない"],
        note: ""
      },
      {
        no: 3,
        question: "昨日、この人は（　）です。",
        hiragana: "きのう、このひとは（　）です。",
        image: "isogashii.png",
        imageNote: "机に本やノートがたくさんあり、時計を気にしながら汗して作業している人",
        display: "忙しかった（いそがしかった）",
        speech: "きのう、このひとわいそがしかったです。",
        correctChoice: "しかった",
        wrongChoices: ["しい", "しくなかった", "しいかった"],
        note: ""
      },
      {
        no: 4,
        question: "昨日、この人は（　）です。",
        hiragana: "きのう、このひとは（　）です。",
        image: "isogashii.png",
        imageNote: "No.3と同じ場面・イラスト全体に大きな×印",
        display: "忙しくなかった（いそがしくなかった）",
        speech: "きのう、このひとわいそがしくなかったです。",
        correctChoice: "しくなかった",
        wrongChoices: ["しいかった", "しいなかった", "しいじゃなかった"],
        note: ""
      },
      {
        no: 5,
        question: "（　）人は、時間がありません。",
        hiragana: "（　）ひとは、じかんがありません。",
        image: "isogashii.png",
        imageNote: "机に本やノートがたくさんあり、時計を気にしながら汗して作業している人",
        display: "忙しい（いそがしい）",
        speech: "いそがしいひとわ、じかんがありません。",
        correctChoice: "しい",
        wrongChoices: ["しいな", "しく", "しいの"],
        note: ""
      },
      {
        no: 6,
        question: "今日は（　）、休む時間がありません。",
        hiragana: "きょうは（　）、やすむじかんがありません。",
        image: "isogashii.png",
        imageNote: "机に本やノートがたくさんあり、時計を気にしながら汗して作業している人",
        display: "忙しくて（いそがしくて）",
        speech: "きょうわいそがしくて、やすむじかんがありません。",
        correctChoice: "しくて",
        wrongChoices: ["しい", "しいで", "しくです"],
        note: ""
      }
    ]
  },

  {
    itemNo: 12,
    adjective: "いたい",
    type: "い形容詞",
    lesson: 17,
    stem: "痛（いた）",
    questions: [
      {
        no: 1,
        question: "歯が（　）です。",
        hiragana: "はが（　）です。",
        image: "itai.png",
        imageNote: "歯が痛くて、頬に手を当てている人。痛そうな表情＋虫歯の絵",
        display: "痛い（いたい）",
        speech: "ハがいたいです。",
        correctChoice: "い",
        wrongChoices: ["く", "くて", "くない"],
        note: ""
      },
      {
        no: 2,
        question: "歯が（　）です。",
        hiragana: "はが（　）です。",
        image: "itai.png",
        imageNote: "No.1と同じ場面・イラスト全体に大きな×印",
        display: "痛くない（いたくない）",
        speech: "ハがいたくないです。",
        correctChoice: "くない",
        wrongChoices: ["いくない", "いない", "いじゃない"],
        note: ""
      },
      {
        no: 3,
        question: "昨日、歯が（　）です。",
        hiragana: "きのう、はが（　）です。",
        image: "itai.png",
        imageNote: "歯が痛くて、頬に手を当てている人。痛そうな表情＋虫歯の絵",
        display: "痛かった（いたかった）",
        speech: "きのう、ハがいたかったです。",
        correctChoice: "かった",
        wrongChoices: ["い", "くなかった", "いかった"],
        note: ""
      },
      {
        no: 4,
        question: "昨日、歯が（　）です。",
        hiragana: "きのう、はが（　）です。",
        image: "itai.png",
        imageNote: "No.3と同じ場面・イラスト全体に大きな×印",
        display: "痛くなかった（いたくなかった）",
        speech: "きのう、ハがいたくなかったです。",
        correctChoice: "くなかった",
        wrongChoices: ["いかった", "いなかった", "いじゃなかった"],
        note: ""
      },
      {
        no: 5,
        question: "（　）歯があります。",
        hiragana: "（　）はがあります。",
        image: "itai.png",
        imageNote: "歯が痛くて、頬に手を当てている人。痛そうな表情＋虫歯の絵",
        display: "痛い（いたい）",
        speech: "いたいハがあります。",
        correctChoice: "い",
        wrongChoices: ["いな", "く", "いの"],
        note: ""
      },
      {
        no: 6,
        question: "歯が（　）、ご飯を食べません。",
        hiragana: "はが（　）、ごはんをたべません。",
        image: "itai.png",
        imageNote: "歯が痛くて、食事ができない人",
        display: "痛くて（いたくて）",
        speech: "ハがいたくて、ごはんをたべません。",
        correctChoice: "くて",
        wrongChoices: ["い", "いで", "くです"],
        note: ""
      }
    ]
  },

  {
    itemNo: 13,
    adjective: "いろいろな",
    type: "な形容詞",
    lesson: 10,
    stem: "色々（いろいろ）",
    questions: [
      {
        no: 5,
        question: "（　）ケーキがあります。",
        hiragana: "（　）けーきがあります。",
        image: "iroiro.png",
        imageNote: "色や形が違う、いろいろな種類のケーキが並んでいる",
        display: "色々な（いろいろな）",
        speech: "いろいろなけーきがあります。",
        correctChoice: "な",
        wrongChoices: ["です", "で", "じゃありません"],
        note: ""
      },
      {
        no: 6,
        question: "この店のケーキは、形も色も（　）、きれいです。",
        hiragana: "このみせのけーきは、かたちもいろも（　）、きれいです。",
        image: "iroiro.png",
        imageNote: "色や形が違う、いろいろな種類のケーキが並んでいる",
        display: "色々で（いろいろで）",
        speech: "このみせのけーきわ、かたちもいろもいろいろで、きれいです。",
        correctChoice: "で",
        wrongChoices: ["です", "な", "くて"],
        note: ""
      }
    ]
  }
];