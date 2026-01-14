/**
 * Day 4-2: エラーハンドリング
 *
 * 学習目標:
 * - try/catch/finallyの使い方を理解する
 * - async/awaitでのエラー処理を学ぶ
 * - エラーの再スローを理解する
 * - 実践的なエラーハンドリングパターンを習得する
 */

console.log("=== エラーハンドリング ===\n");

// ============================================
// ヘルパー関数
// ============================================
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ============================================
// 1. try/catch の基本
// ============================================
console.log("--- 1. try/catch の基本 ---");

async function fetchData(shouldFail: boolean): Promise<string> {
  await delay(100);
  if (shouldFail) {
    throw new Error("データ取得に失敗しました");
  }
  return "取得したデータ";
}

// 基本的なtry/catch
(async () => {
  try {
    const data = await fetchData(false);
    console.log(`成功: ${data}`);
  } catch (error) {
    if (error instanceof Error) {
      console.log(`エラー: ${error.message}`);
    }
  }

  try {
    const data = await fetchData(true);
    console.log(`成功: ${data}`);
  } catch (error) {
    if (error instanceof Error) {
      console.log(`エラー: ${error.message}`);
    }
  }
})();

// ============================================
// 2. finally の使い方
// ============================================
setTimeout(async () => {
  console.log("\n--- 2. finally の使い方 ---");

  let isLoading = false;

  async function fetchWithLoading(): Promise<string> {
    isLoading = true;
    console.log(`ローディング開始: ${isLoading}`);

    try {
      await delay(200);
      throw new Error("取得失敗");
    } catch (error) {
      if (error instanceof Error) {
        console.log(`エラー発生: ${error.message}`);
      }
      throw error; // 再スロー
    } finally {
      // 成功でも失敗でも必ず実行される
      isLoading = false;
      console.log(`ローディング終了: ${isLoading}`);
    }
  }

  try {
    await fetchWithLoading();
  } catch {
    console.log("外側でキャッチ");
  }
}, 300);

// ============================================
// 3. 複数のawaitでのエラー処理
// ============================================
setTimeout(async () => {
  console.log("\n--- 3. 複数のawaitでのエラー処理 ---");

  async function step1(): Promise<string> {
    await delay(50);
    return "step1完了";
  }

  async function step2(): Promise<string> {
    await delay(50);
    throw new Error("step2でエラー");
  }

  async function step3(): Promise<string> {
    await delay(50);
    return "step3完了";
  }

  // 1つのtry/catchで複数のawaitを囲む
  try {
    const result1 = await step1();
    console.log(result1);

    const result2 = await step2(); // ここでエラー
    console.log(result2);

    const result3 = await step3(); // 実行されない
    console.log(result3);
  } catch (error) {
    if (error instanceof Error) {
      console.log(`エラー発生: ${error.message}`);
    }
  }
}, 700);

// ============================================
// 4. 個別のエラー処理
// ============================================
setTimeout(async () => {
  console.log("\n--- 4. 個別のエラー処理 ---");

  async function riskyOperation(name: string): Promise<string> {
    await delay(50);
    if (Math.random() < 0.5) {
      throw new Error(`${name}が失敗`);
    }
    return `${name}成功`;
  }

  // 各操作を個別にハンドリング
  let result1: string;
  try {
    result1 = await riskyOperation("操作1");
    console.log(result1);
  } catch (error) {
    result1 = "デフォルト値1";
    console.log(`操作1失敗、デフォルト値を使用`);
  }

  let result2: string;
  try {
    result2 = await riskyOperation("操作2");
    console.log(result2);
  } catch (error) {
    result2 = "デフォルト値2";
    console.log(`操作2失敗、デフォルト値を使用`);
  }

  console.log(`最終結果: ${result1}, ${result2}`);
}, 1000);

// ============================================
// 5. エラーの再スロー
// ============================================
setTimeout(async () => {
  console.log("\n--- 5. エラーの再スロー ---");

  async function innerFunction(): Promise<void> {
    throw new Error("内部エラー");
  }

  async function middleFunction(): Promise<void> {
    try {
      await innerFunction();
    } catch (error) {
      console.log("middleFunctionでログ記録");
      throw error; // 上位に伝播
    }
  }

  async function outerFunction(): Promise<void> {
    try {
      await middleFunction();
    } catch (error) {
      if (error instanceof Error) {
        console.log(`outerFunctionでキャッチ: ${error.message}`);
      }
    }
  }

  await outerFunction();
}, 1300);

// ============================================
// 6. エラーのラップ
// ============================================
setTimeout(async () => {
  console.log("\n--- 6. エラーのラップ ---");

  class DatabaseError extends Error {
    constructor(
      message: string,
      public originalError: Error
    ) {
      super(message);
      this.name = "DatabaseError";
    }
  }

  async function queryDatabase(): Promise<void> {
    throw new Error("Connection refused");
  }

  async function getUserFromDb(id: number): Promise<void> {
    try {
      await queryDatabase();
    } catch (error) {
      if (error instanceof Error) {
        // 詳細を隠しつつ、元のエラーを保持
        throw new DatabaseError(
          `ユーザー${id}の取得に失敗しました`,
          error
        );
      }
      throw error;
    }
  }

  try {
    await getUserFromDb(123);
  } catch (error) {
    if (error instanceof DatabaseError) {
      console.log(`エラー: ${error.message}`);
      console.log(`原因: ${error.originalError.message}`);
    }
  }
}, 1600);

// ============================================
// 7. Promise.allSettled でのエラー処理
// ============================================
setTimeout(async () => {
  console.log("\n--- 7. Promise.allSettled でのエラー処理 ---");

  async function fetchItem(id: number): Promise<string> {
    await delay(50);
    if (id === 2) {
      throw new Error(`ID ${id} の取得失敗`);
    }
    return `Item ${id}`;
  }

  const results = await Promise.allSettled([
    fetchItem(1),
    fetchItem(2), // 失敗
    fetchItem(3),
  ]);

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`${index}: 成功 - ${result.value}`);
    } else {
      console.log(`${index}: 失敗 - ${result.reason.message}`);
    }
  });
}, 1900);

// ============================================
// 8. エラーログのベストプラクティス
// ============================================
setTimeout(() => {
  console.log("\n--- 8. エラーログのベストプラクティス ---");
  console.log(`
【エラーログに含めるべき情報】
1. エラーメッセージ
2. スタックトレース
3. 発生時刻
4. コンテキスト（ユーザーID、リクエストID等）

【例】
try {
  await someOperation();
} catch (error) {
  console.error({
    timestamp: new Date().toISOString(),
    error: error instanceof Error ? error.message : 'Unknown error',
    stack: error instanceof Error ? error.stack : undefined,
    context: { userId, requestId }
  });
  throw error;
}

【避けるべきこと】
- 空のcatch: catch (error) { }
- エラーを握りつぶす
- 機密情報をログに出力
`);

  console.log("\n=== プログラム終了 ===");
}, 2200);
