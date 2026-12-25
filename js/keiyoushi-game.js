/* =========================================
   File: keiyoushi-game.js
   Purpose: 形容詞ゲームのプレイロジック
   Author: やぎさん
   Created: 2026-12-25

   Notes:
   - い形容詞・な形容詞の活用を練習する
   - normal / random の出題モードに対応
   - 結果保存・共通結果モーダルに対応
========================================= */


// =====================================
// URLパラメータ
// =====================================

const params = new URLSearchParams(location.search);

const mode =
    params.get("mode") === "random"
        ? "random"
        : "normal";

const kana = params.get("kana");


// =====================================
// 共通機能
// =====================================

import {
    saveScore,
    getScore
} from "../js/storage.js";

import {
    showResultModal,
    hideResultModal
} from "../js/result-modal.js";

import {
    startTimer,
    stopTimer
} from "./timer.js";

import {
    updateRemainingDisplay,
    updateMissDisplay
} from "./status.js";


// =====================================
// ゲームの状態
// =====================================

let adjectiveData = [];

let questionList = [];

let currentQuestionIndex = 0;

let missCount = 0;

let isAnswerLocked = false;

let isGameActive = true;

// 間違えた問題
let wrongQuestions = [];


// =====================================
// シャッフル
// =====================================

function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] =
            [array[j], array[i]];

    }

    return array;

}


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
// 出題リスト作成
// =====================================

function createQuestionList() {

    questionList = [];

    adjectiveData.forEach((adjective, adjectiveIndex) => {

        adjective.questions.forEach((question, questionIndex) => {

            questionList.push({
                adjectiveIndex,
                questionIndex
            });

        });

    });


    // randomモードだけ出題順をシャッフル
    if (mode === "random") {

        shuffle(questionList);

    }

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

    // 画像が存在しない場合は非表示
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
            if (isAnswerLocked || !isGameActive) {

                return;

            }


            // =================================
            // 正解
            // =================================

            if (choice === question.correctChoice) {

                isAnswerLocked = true;

                button.classList.add("correct");


                // ---------------------------------
                // 正解後の表示に変更
                // ---------------------------------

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


                // ---------------------------------
                // 正解文の音声再生
                // ---------------------------------

                const utterance =
                    new SpeechSynthesisUtterance(
                        question.speech
                    );

                utterance.lang = "ja-JP";


                // 次の問題へ進む
                let hasAdvanced = false;

                function advanceQuestion() {

                    if (hasAdvanced || !isGameActive) {

                        return;

                    }

                    hasAdvanced = true;

                    currentQuestionIndex++;

                    if (
                        currentQuestionIndex >=
                        questionList.length
                    ) {

                        finishGame();

                        return;

                    }

                    showQuestion();

                }


                utterance.onend = () => {

                    advanceQuestion();

                };


                utterance.onerror = () => {

                    advanceQuestion();

                };


                // 音声再生
                speechSynthesis.cancel();

                speechSynthesis.speak(utterance);


            // =================================
            // 不正解
            // =================================

            } else {

                isAnswerLocked = true;


                // ---------------------------------
                // シェイク
                // ---------------------------------

                button.style.animation =
                    "shake 0.2s";

                setTimeout(() => {

                    button.style.animation = "";

                }, 200);


                // ---------------------------------
                // 不正解音
                // ---------------------------------

                wrongSound.volume = 0.3;

                wrongSound.currentTime = 0;

                const playPromise = wrongSound.play();


                // ---------------------------------
                // ミス数更新
                // ---------------------------------

                missCount++;

                updateMissDisplay(
                    missDisplay,
                    missCount
                );


                // ---------------------------------
                // 間違えた問題を記録
                // ---------------------------------

                wrongQuestions.push({

                    question: question.question,

                    answer: question.display

                });


                // 音声終了後に再び回答可能
                wrongSound.onended = () => {

                    isAnswerLocked = false;

                };


                // 音声再生に失敗した場合
                wrongSound.onerror = () => {

                    isAnswerLocked = false;

                };


                // play()が失敗した場合
                if (playPromise !== undefined) {

                    playPromise.catch(() => {

                        isAnswerLocked = false;

                    });

                }

            }

        });

    });

}


// =====================================
// ゲーム終了
// =====================================

function finishGame() {

    isGameActive = false;

    const time = Number(stopTimer());

    const date = new Date().toLocaleString();

    // 残り問題数
    updateRemainingDisplay(
        remainingDisplay,
        0
    );


    questionText.textContent = "おわり！";

    adjectiveImage.style.display = "none";

    negativeMark.classList.add("hidden");

    answerDisplay.textContent = "";

    choicesContainer.innerHTML = "";


    // =================================
    // 結果保存
    // =================================

    const category = `keiyoushi_${mode}`;


    const updated = saveScore(
        category,
        kana,
        {
            time,
            miss: missCount,
            date
        }
    );


    // ベスト記録取得
    const best = getScore(
        category,
        kana
    );


    // =================================
    // 結果モーダル
    // =================================

    const gameType =
        mode === "normal"
            ? "ふつう"
            : "ランダム";


    const resultData = {

        gameName: "けいようしゲーム",

        gameType,

        category,

        gameKey: kana,

        date,

        time,

        missCount,

        bestUpdated: updated,

        bestRecord: best
            ? {
                date: best.date,
                miss: best.miss,
                time: best.time
            }
            : null,

        wrongQuestions: wrongQuestions.map(item => ({

            question: item.question,

            answer: item.answer

        }))

    };


    showResultModal(resultData, {

        onRestart: () => {

            hideResultModal();

            location.reload();

        },

        onMenu: () => {

            goMenu();

        }

    });

}


// =====================================
// メニューへ戻る
// =====================================

function goMenu() {

    isGameActive = false;

    stopTimer();

    speechSynthesis.cancel();

    location.href =
        `keiyoushi-subindex.html?mode=${mode}`;

}


// =====================================
// リスタート・メニュー
// =====================================

window.restartGame = function () {

    hideResultModal();

    location.reload();

};


window.goMenu = function () {

    goMenu();

};


// =====================================
// 戻るボタン
// =====================================

document.getElementById("back-btn")
    .addEventListener("click", () => {

        goMenu();

    });


// =====================================
// ゲーム開始
// =====================================

async function initGame() {

    // ---------------------------------
    // 文字キーの確認
    // ---------------------------------

    if (!kana || !/^[a-z]+\d*$/.test(kana)) {

        alert("文字の指定が正しくありません。");

        goMenu();

        return;

    }


    // ---------------------------------
    // データ読み込み
    // ---------------------------------

    try {

        const module = await import(
            `../data/adjective/adj-data_${kana}.js`
        );

        adjectiveData = module.default;


    } catch (error) {

        console.error("形容詞データの読み込みに失敗しました。", error);

        alert("問題データを読み込めませんでした。");

        goMenu();

        return;

    }


    // ---------------------------------
    // 出題リスト作成
    // ---------------------------------

    createQuestionList();


    if (questionList.length === 0) {

        alert("問題データがありません。");

        goMenu();

        return;

    }


    // ---------------------------------
    // タイマー開始
    // ---------------------------------

    startTimer(timerDisplay);


    // ---------------------------------
    // 最初の問題を表示
    // ---------------------------------

    showQuestion();

}


// ゲーム開始
initGame();