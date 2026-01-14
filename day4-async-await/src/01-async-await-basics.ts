/**
 * Day 4-1: async/awaitの基礎
 *
 * 学習目標:
 * - async関数の定義と戻り値を理解する
 * - awaitの使い方を学ぶ
 * - Promiseチェーンとの違いを理解する
 * - 並列実行のパターンを習得する
 */

console.log("=== async/awaitの基礎 ===\n");

// ============================================
// 1. async関数とは
// ============================================
console.log("--- 1. async関数とは ---");

// async関数は常にPromiseを返す
async function hello(): Promise<string> {
  return "Hello, async!";
}

// 上記は以下と同等
function helloPromise(): Promise<string> {
  return Promise.resolve("Hello, Promise!");
}

// 使い方
hello().then((result) => console.log(result));
helloPromise().then((result) => console.log(result));

// ============================================
// 2. awaitの基本
// ============================================
console.log("\n--- 2. awaitの基本 ---");

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchData(): Promise<string> {
  console.log("データ取得開始...");
  await delay(500); // Promiseが解決するまで待つ
  console.log("データ取得完了");
  return "取得したデータ";
}

// 即時実行関数で呼び出し
(async () => {
  const data = await fetchData();
  console.log(`結果: ${data}`);
})();

// ============================================
// 3. Promiseチェーン vs async/await
// ============================================
setTimeout(async () => {
  console.log("\n--- 3. Promiseチェーン vs async/await ---");

  interface User {
    id: number;
    name: string;
  }

  interface Order {
    id: number;
    userId: number;
    total: number;
  }

  function getUser(id: number): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ id, name: `User${id}` }), 100);
    });
  }

  function getOrders(userId: number): Promise<Order[]> {
    return new Promise((resolve) => {
      setTimeout(
        () =>
          resolve([
            { id: 1, userId, total: 1000 },
            { id: 2, userId, total: 2000 },
          ]),
        100
      );
    });
  }

  // Promiseチェーン版
  console.log("【Promiseチェーン版】");
  getUser(1)
    .then((user) => {
      console.log(`ユーザー: ${user.name}`);
      return getOrders(user.id);
    })
    .then((orders) => {
      const total = orders.reduce((sum, o) => sum + o.total, 0);
      console.log(`注文合計: ${total}円`);
    });

  // async/await版（より読みやすい）
  await delay(300);
  console.log("\n【async/await版】");
  const user = await getUser(1);
  console.log(`ユーザー: ${user.name}`);
  const orders = await getOrders(user.id);
  const total = orders.reduce((sum, o) => sum + o.total, 0);
  console.log(`注文合計: ${total}円`);
}, 800);

// ============================================
// 4. 直列実行
// ============================================
setTimeout(async () => {
  console.log("\n--- 4. 直列実行（順番に処理）---");

  async function processItem(item: string): Promise<string> {
    await delay(200);
    return `処理済み: ${item}`;
  }

  const items = ["A", "B", "C"];
  const startTime = Date.now();

  // 直列実行（順番に1つずつ）
  const results: string[] = [];
  for (const item of items) {
    const result = await processItem(item);
    console.log(result);
    results.push(result);
  }

  console.log(`直列実行時間: ${Date.now() - startTime}ms`);
  // 約600ms（200ms × 3）
}, 1500);

// ============================================
// 5. 並列実行
// ============================================
setTimeout(async () => {
  console.log("\n--- 5. 並列実行（同時に処理）---");

  async function processItem(item: string): Promise<string> {
    await delay(200);
    return `処理済み: ${item}`;
  }

  const items = ["A", "B", "C"];
  const startTime = Date.now();

  // 並列実行（Promise.allを使用）
  const promises = items.map((item) => processItem(item));
  const results = await Promise.all(promises);

  results.forEach((result) => console.log(result));
  console.log(`並列実行時間: ${Date.now() - startTime}ms`);
  // 約200ms（全て同時に開始）
}, 2300);

// ============================================
// 6. async関数の戻り値
// ============================================
setTimeout(async () => {
  console.log("\n--- 6. async関数の戻り値 ---");

  // 値を返すとPromise.resolveでラップされる
  async function getValue(): Promise<number> {
    return 42; // Promise.resolve(42)と同等
  }

  // awaitなしで呼ぶとPromiseが返る
  const promise = getValue();
  console.log(`Promiseオブジェクト: ${promise}`);

  // awaitで値を取り出す
  const value = await getValue();
  console.log(`取り出した値: ${value}`);

  // undefinedを返す場合
  async function noReturn(): Promise<void> {
    console.log("何も返さない");
  }
  await noReturn();
}, 2700);

// ============================================
// 7. トップレベルawait（ES2022+）
// ============================================
setTimeout(() => {
  console.log("\n--- 7. トップレベルawait ---");
  console.log(`
【トップレベルawait】
ES2022以降、モジュールのトップレベルでawaitが使える

// example.mjs (ESモジュール)
const response = await fetch('https://api.example.com/data');
const data = await response.json();
export { data };

【注意点】
- "type": "module" がpackage.jsonに必要
- または .mjs 拡張子を使用
- 現在のtsconfig設定では使用不可
`);
}, 3000);

// ============================================
// 8. よくある間違い
// ============================================
setTimeout(async () => {
  console.log("--- 8. よくある間違い ---");

  // NG: forEachではawaitが効かない
  console.log("\n【NG: forEach + await】");
  const items = [1, 2, 3];
  items.forEach(async (item) => {
    await delay(100);
    // このconsole.logは予期しない順序で実行される
  });
  console.log("forEachは待たずにここに到達");

  // OK: for...of を使う
  console.log("\n【OK: for...of + await】");
  for (const item of items) {
    await delay(50);
    console.log(`処理: ${item}`);
  }
  console.log("全て完了してからここに到達");
}, 3300);

// ============================================
// 完了メッセージ
// ============================================
setTimeout(() => {
  console.log("\n=== プログラム終了 ===");
}, 4000);
