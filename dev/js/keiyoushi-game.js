/* =========================================
   File: keiyoushi-game.js
   Purpose: 形容詞ゲーム検証用プレイロジック

   Notes:
   - 形容詞ゲームの表示・動作を検証する
   - 結果保存・結果モーダルは使用しない
========================================= */

// =====================================
// 形容詞データ
// =====================================

import adjectiveData from "../data/adjective/adj-data_a1.js";


// =====================================
// 共通タイマー
// =====================================

import {
    startTimer,
    stopTimer
} from "../../js/timer.js";


// =====================================
// 共通ステータス表示
// =====================================

import {
    updateRemainingDisplay,
    updateMissDisplay
} from "../../js/status.js";


// =====================================
// 出題リスト作成
// =====================================

// 形容詞と問題の組み合わせを作成

let questionList = [];

adjectiveData.forEach((adjective, adjectiveIndex) => {

    adjective.questions.forEach((question, questionIndex) => {

        questionList.push({
            adjectiveIndex: adjectiveIndex,
            questionIndex: questionIndex
        });

    });

});


// =====================================
// 出題順をシャッフル
// =====================================

function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] =
            [array[j], array[i]];

    }

    return array;

}

shuffle(questionList);


// =====================================
// ゲームの状態
// =====================================

let currentQuestionIndex = 0;

let missCount = 0;

let isAnswerLocked = false;


// =====================================
// HTML要素
// =====================================

const timerDisplay =
    document.getElementById("timer-display");

const remainingDisplay =
    document.getElementById("remaining-display");

const missDisplay =
    document.getElementById("miss-display");

const adjectiveImage =
    document.getElementById("adjectiveImage");

const negativeMark =
    document.getElementById("negative-mark");

const questionText =
    document.getElementById("questionText");

const answerDisplay =
    document.getElementById("answer-display");

const choicesContainer =
    document.getElementById("choicesContainer");

const wrongSound =
    document.getElementById("sound-wrong");


// =====================================
// 初期ステータス
// =====================================

updateMissDisplay(missDisplay, missCount);


// =====================================
// 問題文の表示部品
// =====================================



function createSentenceElement(
    sentenceText,
    stemText,
    correctText = null
) {

    const sentence = document.createElement("div");

    const blank = "（　）";
    const blankIndex = sentenceText.indexOf(blank);

    if (blankIndex === -1) {
        sentence.textContent = sentenceText;
        return sentence;
    }

    // 空欄より前の文章
    sentence.append(
        document.createTextNode(
            sentenceText.slice(0, blankIndex)
        )
    );

    // 語幹または正解表示
    const answer = document.createElement("span");

    if (correctText === null) {

        answer.textContent = stemText;
        answer.className = "adjective-blue";

    } else {

        answer.textContent = correctText;
        answer.className = "adjective-red";

    }

    sentence.append(answer);

    // 正解前だけ空欄を表示
    if (correctText === null) {

        sentence.append(
            document.createTextNode(blank)
        );

    }

    // 空欄より後の文章
    sentence.append(
        document.createTextNode(
            sentenceText.slice(blankIndex + blank.length)
        )
    );

    return sentence;
}




// =====================================
// 問題を表示する関数
// =====================================

function showQuestion() {

    isAnswerLocked = false;

    // ---------------------------------
    // 現在の問題を取得
    // ---------------------------------

    const currentItem =
        questionList[currentQuestionIndex];

    const adjective =
        adjectiveData[currentItem.adjectiveIndex];

    const question =
        adjective.questions[currentItem.questionIndex];


    // ---------------------------------
    // 残り問題数
    // ---------------------------------

    const remainingCount =
        questionList.length - currentQuestionIndex;

    updateRemainingDisplay(
        remainingDisplay,
        remainingCount
    );


    // ---------------------------------
    // 語幹の取り出し
    // ---------------------------------

    const stemMatch =
        adjective.stem.match(/^(.*?)（(.*?)）$/);

    const kanjiStem = stemMatch
        ? stemMatch[1]
        : adjective.stem;

    const hiraganaStem = stemMatch
        ? stemMatch[2]
        : adjective.stem;


    // ---------------------------------
    // 独立した正解表示欄は使用しない
    // ---------------------------------

    answerDisplay.style.display = "none";


    // ---------------------------------
    // 問題文
    // ---------------------------------

    questionText.innerHTML = "";

    const sentence = createSentenceElement(
        question.question,
        kanjiStem
    );

    const reading = createSentenceElement(
        `（${question.hiragana}）`,
        hiraganaStem
    );

    reading.className = "question-reading";

    questionText.appendChild(sentence);
    questionText.appendChild(reading);


    // ---------------------------------
    // イラスト
    // ---------------------------------

    adjectiveImage.style.display = "block";

    adjectiveImage.src =
        `images/adjective/${question.image}`;

    adjectiveImage.alt =
        question.imageNote;

    // 画像がまだ存在しない場合は非表示
    adjectiveImage.onerror = () => {

        adjectiveImage.style.display = "none";

    };


    // ---------------------------------
    // 否定を表す×印
    // ---------------------------------

    if (question.imageNote.includes("×印")) {

        negativeMark.classList.remove("hidden");

    } else {

        negativeMark.classList.add("hidden");

    }


    // ---------------------------------
    // 選択肢
    // ---------------------------------

    const choices = [
        question.correctChoice,
        ...question.wrongChoices
    ];

    shuffle(choices);

    choicesContainer.innerHTML = "";


    choices.forEach(choice => {

        const button =
            document.createElement("button");

        button.className = "choice-button";

        button.textContent = choice;

        choicesContainer.appendChild(button);


        // ---------------------------------
        // 選択肢クリック
        // ---------------------------------

        button.addEventListener("click", () => {

            // 連打防止
            if (isAnswerLocked) {
                return;
            }


            // =================================
            // 正解
            // =================================

            if (choice === question.correctChoice) {

                isAnswerLocked = true;

                button.classList.add("correct");

                // 正解後の表示に変更

                questionText.innerHTML = "";

                // displayを漢字部分とひらがな部分に分割
                const displayMatch =
                    question.display.match(/^(.*?)（(.*?)）$/);

                const correctKanji = displayMatch
                    ? displayMatch[1]
                    : question.display;

                const correctHiragana = displayMatch
                    ? displayMatch[2]
                    : question.display;

                // 漢字の問題文
                const correctSentence = createSentenceElement(
                    question.question,
                    kanjiStem,
                    correctKanji
                );

                // ひらがなの問題文
                const correctReading = createSentenceElement(
                    `（${question.hiragana}）`,
                    hiraganaStem,
                    correctHiragana
                );

                correctReading.className = "question-reading";

                questionText.appendChild(correctSentence);
                questionText.appendChild(correctReading);


                // 正解文の音声再生
                const utterance =
                    new SpeechSynthesisUtterance(
                        question.speech
                    );

                utterance.lang = "ja-JP";

                utterance.onend = () => {

                    // 次の問題へ
                    currentQuestionIndex++;

                    if (
                        currentQuestionIndex >=
                        questionList.length
                    ) {

                        finishGame();

                        return;

                    }

                    showQuestion();

                };

                // 音声再生
                speechSynthesis.cancel();

                speechSynthesis.speak(utterance);


                // 音声が再生できない場合の保険
                utterance.onerror = () => {

                    if (!isAnswerLocked) {
                        return;
                    }

                    currentQuestionIndex++;

                    if (
                        currentQuestionIndex >=
                        questionList.length
                    ) {

                        finishGame();

                        return;

                    }

                    showQuestion();

                };


            // =================================
            // 不正解
            // =================================

            } else {

                isAnswerLocked = true;

                // シェイク
                button.style.animation =
                    "shake 0.2s";

                setTimeout(() => {

                    button.style.animation = "";

                }, 200);


                // 不正解音
                wrongSound.volume = 0.3;

                wrongSound.currentTime = 0;

                wrongSound.play();


                // ミス数更新
                missCount++;

                updateMissDisplay(
                    missDisplay,
                    missCount
                );


                // 音声終了後に再び回答可能
                wrongSound.onended = () => {

                    isAnswerLocked = false;

                };

                // 音声再生に失敗した場合
                wrongSound.onerror = () => {

                    isAnswerLocked = false;

                };

            }

        });

    });

}


// =====================================
// ゲーム終了
// =====================================

function finishGame() {

    stopTimer();

    updateRemainingDisplay(
        remainingDisplay,
        0
    );

    questionText.textContent =
        "おわり！";

    adjectiveImage.style.display = "none";

    negativeMark.classList.add("hidden");

    answerDisplay.textContent = "";

    choicesContainer.innerHTML = "";

}


// =====================================
// 戻るボタン
// =====================================

document.getElementById("back-btn")
    .addEventListener("click", () => {

        stopTimer();

        speechSynthesis.cancel();

        window.history.back();

    });


// =====================================
// ゲーム開始
// =====================================

// タイマー開始
startTimer(timerDisplay);

// 最初の問題を表示
showQuestion();