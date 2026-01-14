/**
 * Day 4-5: 実践的なパターン
 *
 * 学習目標:
 * - リトライパターンを習得する
 * - タイムアウトパターンを理解する
 * - 並列 vs 直列の使い分けを学ぶ
 * - クリーンアップ処理を習得する
 */

console.log("=== 実践的なパターン ===\n");

// ============================================
// ヘルパー関数
// ============================================
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ============================================
// 1. リトライパターン
// ============================================
console.log("--- 1. リトライパターン ---");

interface RetryOptions {
  maxRetries: number;
  delayMs: number;
  backoff?: boolean; // 指数バックオフ
}

async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions
): Promise<T> {
  const { maxRetries, delayMs, backoff = false } = options;
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`  試行 ${attempt}/${maxRetries}`);
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.log(`  失敗: ${lastError.message}`);

      if (attempt < maxRetries) {
        const waitTime = backoff ? delayMs * Math.pow(2, attempt - 1) : delayMs;
        console.log(`  ${waitTime}ms 待機中...`);
        await delay(waitTime);
      }
    }
  }

  throw new Error(
    `${maxRetries}回の試行後も失敗: ${lastError?.message}`
  );
}

// 使用例
(async () => {
  let callCount = 0;

  async function unreliableApi(): Promise<string> {
    callCount++;
    if (callCount < 3) {
      throw new Error("一時的なエラー");
    }
    return "成功！";
  }

  try {
    const result = await withRetry(unreliableApi, {
      maxRetries: 5,
      delayMs: 100,
      backoff: true,
    });
    console.log(`結果: ${result}`);
  } catch (error) {
    if (error instanceof Error) {
      console.log(`最終エラー: ${error.message}`);
    }
  }
})();

// ============================================
// 2. タイムアウトパターン
// ============================================
setTimeout(async () => {
  console.log("\n--- 2. タイムアウトパターン ---");

  class TimeoutError extends Error {
    constructor(ms: number) {
      super(`操作が${ms}msでタイムアウトしました`);
      this.name = "TimeoutError";
    }
  }

  async function withTimeout<T>(
    promise: Promise<T>,
    ms: number
  ): Promise<T> {
    const timeout = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new TimeoutError(ms)), ms);
    });

    return Promise.race([promise, timeout]);
  }

  async function slowOperation(): Promise<string> {
    await delay(1000);
    return "完了";
  }

  // タイムアウトする場合
  try {
    await withTimeout(slowOperation(), 500);
  } catch (error) {
    if (error instanceof TimeoutError) {
      console.log(`タイムアウト: ${error.message}`);
    }
  }

  // 時間内に完了する場合
  try {
    const result = await withTimeout(slowOperation(), 1500);
    console.log(`成功: ${result}`);
  } catch (error) {
    console.log(`エラー: ${error}`);
  }
}, 800);

// ============================================
// 3. 並列実行の制御（同時実行数制限）
// ============================================
setTimeout(async () => {
  console.log("\n--- 3. 並列実行の制御 ---");

  async function processWithConcurrency<T, R>(
    items: T[],
    fn: (item: T) => Promise<R>,
    concurrency: number
  ): Promise<R[]> {
    const results: R[] = [];
    const executing: Promise<void>[] = [];

    for (const item of items) {
      const promise = fn(item).then((result) => {
        results.push(result);
      });

      executing.push(promise);

      if (executing.length >= concurrency) {
        await Promise.race(executing);
        // 完了したPromiseを除去
        const completed = executing.findIndex(
          (p) => p === promise
        );
        if (completed !== -1) {
          executing.splice(completed, 1);
        }
      }
    }

    await Promise.all(executing);
    return results;
  }

  // 使用例: 同時に2つまで処理
  async function processItem(id: number): Promise<string> {
    console.log(`  開始: ${id}`);
    await delay(200);
    console.log(`  完了: ${id}`);
    return `Result-${id}`;
  }

  const items = [1, 2, 3, 4, 5];
  console.log("同時実行数: 2");
  const results = await processWithConcurrency(items, processItem, 2);
  console.log(`結果: ${results.join(", ")}`);
}, 2500);

// ============================================
// 4. クリーンアップ処理（リソース管理）
// ============================================
setTimeout(async () => {
  console.log("\n--- 4. クリーンアップ処理 ---");

  // リソースを表す型
  interface Resource {
    name: string;
    close(): Promise<void>;
  }

  class DatabaseConnection implements Resource {
    name = "DatabaseConnection";
    private connected = false;

    async connect(): Promise<void> {
      console.log("  DB接続中...");
      await delay(100);
      this.connected = true;
      console.log("  DB接続完了");
    }

    async query(sql: string): Promise<string[]> {
      if (!this.connected) throw new Error("未接続");
      await delay(50);
      return [`Result for: ${sql}`];
    }

    async close(): Promise<void> {
      console.log("  DB切断中...");
      await delay(50);
      this.connected = false;
      console.log("  DB切断完了");
    }
  }

  // try/finallyでリソース管理
  async function executeQuery(sql: string): Promise<string[]> {
    const db = new DatabaseConnection();

    try {
      await db.connect();
      const results = await db.query(sql);
      return results;
    } finally {
      // 成功でも失敗でも必ずクリーンアップ
      await db.close();
    }
  }

  // 使用例
  const results = await executeQuery("SELECT * FROM users");
  console.log(`クエリ結果: ${results}`);
}, 3500);

// ============================================
// 5. キャンセル可能な処理
// ============================================
setTimeout(async () => {
  console.log("\n--- 5. キャンセル可能な処理 ---");

  class CancellationToken {
    private _cancelled = false;

    get cancelled(): boolean {
      return this._cancelled;
    }

    cancel(): void {
      this._cancelled = true;
    }

    throwIfCancelled(): void {
      if (this._cancelled) {
        throw new Error("処理がキャンセルされました");
      }
    }
  }

  async function longRunningTask(token: CancellationToken): Promise<string> {
    for (let i = 1; i <= 5; i++) {
      token.throwIfCancelled();
      console.log(`  ステップ ${i}/5`);
      await delay(100);
    }
    return "完了";
  }

  // 途中でキャンセル
  const token = new CancellationToken();

  setTimeout(() => {
    console.log("  → キャンセル要求");
    token.cancel();
  }, 250);

  try {
    const result = await longRunningTask(token);
    console.log(`結果: ${result}`);
  } catch (error) {
    if (error instanceof Error) {
      console.log(`キャンセル: ${error.message}`);
    }
  }
}, 4200);

// ============================================
// 6. デバウンス・スロットル
// ============================================
setTimeout(() => {
  console.log("\n--- 6. デバウンス・スロットル ---");
  console.log(`
【デバウンス】
連続した呼び出しの最後だけ実行

function debounce<T extends (...args: any[]) => any>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), ms);
  };
}

【スロットル】
一定間隔で最大1回実行

function throttle<T extends (...args: any[]) => any>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let lastRun = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastRun >= ms) {
      lastRun = now;
      fn(...args);
    }
  };
}

【使い分け】
- デバウンス: 検索入力、ウィンドウリサイズ
- スロットル: スクロールイベント、API呼び出し制限
`);
}, 5000);

// ============================================
// 完了メッセージ
// ============================================
setTimeout(() => {
  console.log("\n=== プログラム終了 ===");
}, 5500);
