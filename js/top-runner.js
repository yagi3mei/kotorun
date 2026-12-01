
/* =========================================
   File: top-runner.js
   Purpose: トップ画面のランナーアニメーションと音声
   Created: 2026-11-20：ランナーのアニメーションとクリック時の音声（シークレット機能）
========================================= */

// ランナー画像を取得
const runners = document.querySelectorAll(".top-runner");

// アニメーションのフレーム番号
let runnerFrame = 1;

// 500ミリ秒ごとに画像を切り替える
setInterval(() => {

    runnerFrame = runnerFrame === 1 ? 2 : 1;

    const runnerImage =
        `images/badges/runner/runner_0${runnerFrame}.png`;

    // すべてのランナーの画像を切り替える
    runners.forEach(runner => {
        runner.src = runnerImage;
    });

}, 500);



// ランナーをクリックしたときの音声
runners.forEach(runner => {

    runner.addEventListener("click", () => {

        // 前の発話が残っていたら停止
        speechSynthesis.cancel();

        // 上のランナー：学習メニューの提案
        const upperMessages = [
            "学習の記録でバッジを確認しよう！",
            "言葉のたんごかるたは面白いよ！",
            "数を勉強しませんか？",
            "時間の勉強はどうですか？",
            "文法で動詞活用をやってみよう！",
            "カタカナの練習もしてみよう！",
            "からだのことばを勉強してみよう！",
            "家族のことばを勉強しよう！",
            "数え方知っているかな？",
            "日付や曜日の勉強も面白いよ！"
        ];

        // 下のランナー：応援・励まし
        const lowerMessages = [
            "がんばって！",
            "いいちょうし！",
            "あせらずいこう！",
            "たのしくれんしゅうしよう！",
            "そのちょうし！"
        ];

        // クリックしたランナーに応じてセリフを選ぶ
        const messages = runner.classList.contains("upper-runner")
            ? upperMessages
            : lowerMessages;

        // セリフをランダムに選択
        const message =
            messages[Math.floor(Math.random() * messages.length)];

        // 音声を作成
        const speech = new SpeechSynthesisUtterance(message);

        // 日本語で発音
        speech.lang = "ja-JP";

        // 話す速度
        speech.rate = 1.0;

        // 発話
        speechSynthesis.speak(speech);

    });

});
