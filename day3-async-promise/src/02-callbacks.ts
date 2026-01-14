/**
 * Day 3-2: コールバック関数
 *
 * 学習目標:
 * - コールバック関数の基本を理解する
 * - エラーファーストコールバックを学ぶ
 * - コールバック地獄の問題点を理解する
 */

console.log("=== コールバック関数 ===\n");

// ============================================
// 1. コールバック関数とは
// ============================================
console.log("--- 1. コールバック関数の基本 ---");

// コールバック = 他の関数に引数として渡される関数
// 処理が完了したら呼び出される

// シンプルな例: 配列のforEach
const numbers = [1, 2, 3];
numbers.forEach((num) => {
  console.log(`数値: ${num}`);
});

// ============================================
// 2. 非同期処理とコールバック
// ============================================
console.log("\n--- 2. 非同期処理とコールバック ---");

// 型定義
type UserCallback = (user: { id: number; name: string }) => void;

// データベースからユーザーを取得する（模擬）
function getUser(id: number, callback: UserCallback): void {
  console.log(`ユーザー ${id} を取得中...`);

  // 非同期処理をシミュレート
  setTimeout(() => {
    const user = { id, name: `User${id}` };
    callback(user); // 完了したらコールバックを呼ぶ
  }, 500);
}

getUser(1, (user) => {
  console.log(`取得完了: ${JSON.stringify(user)}`);
});

// ============================================
// 3. エラーファーストコールバック（Node.jsの慣習）
// ============================================
console.log("\n--- 3. エラーファーストコールバック ---");

// Node.jsでは (error, result) の順番が標準
type ErrorFirstCallback<T> = (error: Error | null, result?: T) => void;

function readFile(
  filename: string,
  callback: ErrorFirstCallback<string>
): void {
  console.log(`ファイル "${filename}" を読み込み中...`);

  setTimeout(() => {
    // ファイル名が空ならエラー
    if (!filename) {
      callback(new Error("ファイル名が指定されていません"));
      return;
    }

    // 成功時
    const content = `ファイル "${filename}" の内容です`;
    callback(null, content); // 第1引数がnull = エラーなし
  }, 300);
}

// 成功パターン
readFile("test.txt", (error, content) => {
  if (error) {
    console.error(`エラー: ${error.message}`);
    return;
  }
  console.log(`成功: ${content}`);
});

// エラーパターン
setTimeout(() => {
  readFile("", (error, content) => {
    if (error) {
      console.error(`エラー: ${error.message}`);
      return;
    }
    console.log(`成功: ${content}`);
  });
}, 400);

// ============================================
// 4. コールバック地獄（Callback Hell）
// ============================================
console.log("\n--- 4. コールバック地獄の問題 ---");

// ユーザー → 注文 → 商品 を順番に取得する例
type OrderCallback = (order: { orderId: number; productId: number }) => void;
type ProductCallback = (product: { productId: number; name: string }) => void;

function getOrder(userId: number, callback: OrderCallback): void {
  setTimeout(() => {
    callback({ orderId: 100, productId: 200 });
  }, 200);
}

function getProduct(productId: number, callback: ProductCallback): void {
  setTimeout(() => {
    callback({ productId, name: "TypeScript本" });
  }, 200);
}

// コールバック地獄の例（ネストが深くなる）
getUser(1, (user) => {
  console.log(`ユーザー取得: ${user.name}`);

  getOrder(user.id, (order) => {
    console.log(`注文取得: ${order.orderId}`);

    getProduct(order.productId, (product) => {
      console.log(`商品取得: ${product.name}`);

      // さらにネストが深くなると...
      // エラー処理も加わると...
      // メンテナンス困難になる
    });
  });
});

// ============================================
// 5. コールバック地獄の問題点
// ============================================
setTimeout(() => {
  console.log("\n--- 5. コールバック地獄の問題点 ---");
  console.log(`
【問題点】
1. ネストが深くなり読みにくい
2. エラー処理が複雑になる
3. 順序を変更しにくい
4. テストが困難

【解決策】
→ Promise と async/await を使う（Day 4で学習）

【コールバックの利点】
- シンプルな非同期処理には適している
- イベントリスナーには今でも使われる
- Node.jsの低レベルAPIで使用される
`);

  // ============================================
  // 6. TypeScriptでの型付け
  // ============================================
  console.log("--- 6. TypeScriptでの型付け ---");

  // ジェネリックなコールバック型
  type AsyncCallback<T> = (error: Error | null, result?: T) => void;

  // 使用例
  function fetchData<T>(
    url: string,
    callback: AsyncCallback<T>
  ): void {
    setTimeout(() => {
      // 模擬データ
      const data = { message: `${url}からのデータ` } as T;
      callback(null, data);
    }, 100);
  }

  interface ApiResponse {
    message: string;
  }

  fetchData<ApiResponse>("/api/users", (error, result) => {
    if (error) {
      console.error(error);
      return;
    }
    console.log(`型付きレスポンス: ${result?.message}`);
  });

  console.log("\n=== プログラム終了 ===");
}, 2000);
