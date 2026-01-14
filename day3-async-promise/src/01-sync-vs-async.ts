/**
 * Day 3-1: 同期処理 vs 非同期処理
 *
 * 学習目標:
 * - 同期処理と非同期処理の違いを理解する
 * - なぜ非同期処理が重要かを学ぶ
 * - setTimeout/setIntervalの基本を習得する
 */

console.log("=== 同期処理 vs 非同期処理 ===\n");

// ============================================
// 1. 同期処理（Synchronous）
// ============================================
console.log("--- 1. 同期処理の例 ---");

// 同期処理は上から順番に実行される
console.log("1番目");
console.log("2番目");
console.log("3番目");

// 重い処理があると後続の処理がブロックされる
function heavySync(): number {
  console.log("重い処理開始...");
  let sum = 0;
  for (let i = 0; i < 1000000; i++) {
    sum += i;
  }
  console.log("重い処理完了");
  return sum;
}

const result = heavySync();
console.log(`結果: ${result}`);
console.log(""); // 空行

// ============================================
// 2. 非同期処理（Asynchronous）
// ============================================
console.log("--- 2. 非同期処理の例 ---");

// setTimeout: 指定時間後に実行
console.log("A: setTimeoutの前");

setTimeout(() => {
  console.log("B: 1秒後に実行される");
}, 1000);

console.log("C: setTimeoutの後（すぐ実行される）");

// 実行順序: A → C → B
// setTimeoutは非同期なので、待たずに次の処理に進む

// ============================================
// 3. setTimeoutの詳細
// ============================================
console.log("\n--- 3. setTimeoutのパターン ---");

// 基本形
setTimeout(() => {
  console.log("500ms後");
}, 500);

// 0msでも非同期（イベントループの仕組み）
setTimeout(() => {
  console.log("0msでも非同期実行される");
}, 0);

console.log("これが先に出力される");

// ============================================
// 4. setInterval（繰り返し実行）
// ============================================
console.log("\n--- 4. setIntervalの例 ---");

let counter = 0;
const intervalId = setInterval(() => {
  counter++;
  console.log(`カウント: ${counter}`);

  // 3回で停止
  if (counter >= 3) {
    clearInterval(intervalId);
    console.log("インターバル停止");
  }
}, 300);

// ============================================
// 5. なぜ非同期が重要か？
// ============================================
console.log("\n--- 5. なぜ非同期が重要か？ ---");
console.log(`
【同期処理の問題点】
- ファイル読み込み中、他の処理ができない
- API呼び出し中、ユーザーが操作できない
- 重い計算中、画面がフリーズする

【非同期処理のメリット】
- I/O待ち中に他の処理を実行できる
- ユーザー体験が向上する
- サーバーは多数のリクエストを効率的に処理できる

【Node.jsでの重要性】
- Node.jsはシングルスレッド
- 非同期処理でI/O待ちを効率化
- 1つのスレッドで多数の接続を処理できる
`);

// ============================================
// 6. 実行してみよう
// ============================================
console.log("\n--- 実行結果の観察ポイント ---");
console.log("1. 同期処理は順番通りに実行される");
console.log("2. setTimeoutは後から実行される");
console.log("3. 0msのsetTimeoutも同期コードの後に実行される");
console.log("4. setIntervalは停止するまで繰り返す");

// プログラム終了を少し待つ（setIntervalの完了を待つため）
setTimeout(() => {
  console.log("\n=== プログラム終了 ===");
}, 1500);
