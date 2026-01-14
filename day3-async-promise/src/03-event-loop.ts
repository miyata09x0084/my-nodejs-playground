/**
 * Day 3-3: イベントループ
 *
 * 学習目標:
 * - Node.jsのイベントループを理解する
 * - 各フェーズの実行順序を学ぶ
 * - process.nextTick と setImmediate の違いを理解する
 */

console.log("=== イベントループ ===\n");

// ============================================
// 1. イベントループの基本概念
// ============================================
console.log("--- 1. イベントループとは ---");
console.log(`
【イベントループの役割】
- Node.jsはシングルスレッドで動作
- イベントループが非同期処理を管理
- コールバックを適切なタイミングで実行

【イベントループのフェーズ】
1. timers: setTimeout, setInterval のコールバック
2. pending callbacks: I/Oコールバック
3. idle, prepare: 内部処理
4. poll: 新しいI/Oイベントを取得
5. check: setImmediate のコールバック
6. close callbacks: close イベント
`);

// ============================================
// 2. 実行順序の確認
// ============================================
console.log("--- 2. 実行順序の確認 ---");
console.log("開始");

// setTimeout (timersフェーズ)
setTimeout(() => {
  console.log("1. setTimeout (0ms)");
}, 0);

// setImmediate (checkフェーズ)
setImmediate(() => {
  console.log("2. setImmediate");
});

// process.nextTick (マイクロタスク - 最優先)
process.nextTick(() => {
  console.log("3. process.nextTick");
});

// Promise (マイクロタスク)
Promise.resolve().then(() => {
  console.log("4. Promise.then");
});

console.log("終了");

// 予想される出力順序:
// 開始 → 終了 → nextTick → Promise → setTimeout/setImmediate

// ============================================
// 3. process.nextTick
// ============================================
setTimeout(() => {
  console.log("\n--- 3. process.nextTick ---");

  // nextTickは現在の操作の直後、他の非同期処理の前に実行
  process.nextTick(() => {
    console.log("nextTick 1");
  });

  process.nextTick(() => {
    console.log("nextTick 2");
  });

  setTimeout(() => {
    console.log("setTimeout (次のループ)");
  }, 0);

  console.log("同期コード");

  // 出力: 同期コード → nextTick 1 → nextTick 2 → setTimeout
}, 100);

// ============================================
// 4. setImmediate vs setTimeout
// ============================================
setTimeout(() => {
  console.log("\n--- 4. setImmediate vs setTimeout ---");

  // I/Oコールバック内では setImmediate が先
  const fs = require("fs");
  fs.readFile(__filename, () => {
    setTimeout(() => {
      console.log("I/O後の setTimeout");
    }, 0);
    setImmediate(() => {
      console.log("I/O後の setImmediate (先に実行)");
    });
  });
}, 200);

// ============================================
// 5. マイクロタスクとマクロタスク
// ============================================
setTimeout(() => {
  console.log("\n--- 5. マイクロタスク vs マクロタスク ---");
  console.log(`
【マイクロタスク】（優先度高）
- process.nextTick
- Promise.then/catch/finally
- queueMicrotask

【マクロタスク】（優先度低）
- setTimeout
- setInterval
- setImmediate
- I/Oコールバック

【実行順序】
1. 同期コードを実行
2. マイクロタスクを全て実行
3. 次のマクロタスクを1つ実行
4. 2に戻る
`);
}, 350);

// ============================================
// 6. 実際の例: マイクロタスクの優先
// ============================================
setTimeout(() => {
  console.log("--- 6. マイクロタスクの優先度 ---");

  setTimeout(() => console.log("macro 1"), 0);
  setTimeout(() => console.log("macro 2"), 0);

  Promise.resolve()
    .then(() => console.log("micro 1"))
    .then(() => console.log("micro 2"));

  console.log("sync");

  // 出力: sync → micro 1 → micro 2 → macro 1 → macro 2
}, 400);

// ============================================
// 7. queueMicrotask
// ============================================
setTimeout(() => {
  console.log("\n--- 7. queueMicrotask ---");

  // Promiseの代わりにqueueMicrotaskを使用可能
  queueMicrotask(() => {
    console.log("queueMicrotask実行");
  });

  Promise.resolve().then(() => {
    console.log("Promise.then実行");
  });

  console.log("同期コード");
  // 出力: 同期コード → queueMicrotask → Promise.then
}, 500);

// ============================================
// 8. 注意点
// ============================================
setTimeout(() => {
  console.log("\n--- 8. 注意点 ---");
  console.log(`
【nextTickの注意】
- 使いすぎるとI/O処理が遅延する（starvation）
- 大量のnextTickは避ける

【ベストプラクティス】
- 通常はPromise/async-awaitを使用
- nextTickは特殊なケースのみ
- setImmediateはI/O後の処理に適している

【デバッグのコツ】
- console.logで実行順序を確認
- 予期しない順序ならイベントループを疑う
`);

  console.log("\n=== プログラム終了 ===");
}, 600);
