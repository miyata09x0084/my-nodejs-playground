/**
 * Day 3: 実践課題 - 非同期処理とPromise
 *
 * このファイルは学習計画に記載されている実践課題の実装です。
 * 非同期処理の基礎からPromiseの並列実行まで含んでいます。
 */

console.log("=== Day 3 実践課題 ===\n");

// ============================================
// 型定義
// ============================================
interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

// ============================================
// ユーティリティ関数
// ============================================

/**
 * 指定ミリ秒待機するPromise
 */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ============================================
// 課題1: ユーザーデータ取得のシミュレーション
// ============================================
console.log("--- 課題1: 単一ユーザー取得 ---");

/**
 * ユーザーデータを取得する（API呼び出しをシミュレート）
 */
async function fetchUserData(id: number): Promise<User | null> {
  console.log(`Fetching user ${id}...`);
  await delay(1000); // API呼び出しをシミュレート

  // IDが0以下の場合はnullを返す
  if (id <= 0) {
    console.log(`User ${id} not found`);
    return null;
  }

  const user: User = {
    id,
    name: `User${id}`,
    email: `user${id}@example.com`,
    createdAt: new Date(),
  };

  console.log(`User ${id} fetched successfully`);
  return user;
}

// 単一ユーザー取得の実行
fetchUserData(1).then((user) => {
  if (user) {
    console.log(`取得結果: ${JSON.stringify(user)}`);
  }
});

// ============================================
// 課題2: 複数ユーザーの並列取得
// ============================================
setTimeout(() => {
  console.log("\n--- 課題2: 複数ユーザー並列取得 ---");

  /**
   * 複数ユーザーを並列で取得する
   */
  async function fetchMultipleUsers(ids: number[]): Promise<User[]> {
    console.log(`${ids.length}人のユーザーを並列取得開始...`);
    const startTime = Date.now();

    // 全てのPromiseを同時に開始
    const promises = ids.map((id) => fetchUserData(id));

    // 全ての結果を待つ
    const results = await Promise.all(promises);

    const elapsed = Date.now() - startTime;
    console.log(`並列取得完了: ${elapsed}ms`);

    // nullを除外
    return results.filter((user): user is User => user !== null);
  }

  // 実行
  fetchMultipleUsers([1, 2, 3]).then((users) => {
    console.log(`取得したユーザー数: ${users.length}`);
    users.forEach((user) => {
      console.log(`- ${user.name} (${user.email})`);
    });
  });
}, 1500);

// ============================================
// 課題3: エラーハンドリング付きの取得
// ============================================
setTimeout(() => {
  console.log("\n--- 課題3: エラーハンドリング ---");

  /**
   * ランダムに失敗するユーザー取得
   */
  function fetchUserWithError(id: number): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // 30%の確率で失敗
        if (Math.random() < 0.3) {
          reject(new Error(`User ${id} の取得に失敗しました`));
        } else {
          resolve({
            id,
            name: `User${id}`,
            email: `user${id}@example.com`,
            createdAt: new Date(),
          });
        }
      }, 500);
    });
  }

  /**
   * 失敗しても他のユーザーは取得する
   */
  async function fetchUsersWithFallback(
    ids: number[]
  ): Promise<{ users: User[]; errors: string[] }> {
    const results = await Promise.allSettled(
      ids.map((id) => fetchUserWithError(id))
    );

    const users: User[] = [];
    const errors: string[] = [];

    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        users.push(result.value);
      } else {
        errors.push(`ID ${ids[index]}: ${result.reason.message}`);
      }
    });

    return { users, errors };
  }

  // 実行
  fetchUsersWithFallback([1, 2, 3, 4, 5]).then(({ users, errors }) => {
    console.log(`成功: ${users.length}件`);
    users.forEach((u) => console.log(`  ✓ ${u.name}`));

    if (errors.length > 0) {
      console.log(`失敗: ${errors.length}件`);
      errors.forEach((e) => console.log(`  ✗ ${e}`));
    }
  });
}, 5000);

// ============================================
// 課題4: シーケンシャル vs 並列の比較
// ============================================
setTimeout(() => {
  console.log("\n--- 課題4: シーケンシャル vs 並列 ---");

  const userIds = [1, 2, 3];

  // シーケンシャル（順次実行）
  async function fetchSequential(ids: number[]): Promise<User[]> {
    const users: User[] = [];
    for (const id of ids) {
      const user = await fetchUserData(id);
      if (user) users.push(user);
    }
    return users;
  }

  // 並列実行
  async function fetchParallel(ids: number[]): Promise<User[]> {
    const results = await Promise.all(ids.map((id) => fetchUserData(id)));
    return results.filter((u): u is User => u !== null);
  }

  // 比較実行
  console.log("【シーケンシャル実行】");
  const seqStart = Date.now();
  fetchSequential(userIds).then((users) => {
    console.log(`シーケンシャル完了: ${Date.now() - seqStart}ms`);
    console.log(`取得数: ${users.length}`);

    // シーケンシャルの後に並列を実行
    console.log("\n【並列実行】");
    const parStart = Date.now();
    fetchParallel(userIds).then((users) => {
      console.log(`並列完了: ${Date.now() - parStart}ms`);
      console.log(`取得数: ${users.length}`);
    });
  });
}, 7000);

// ============================================
// 課題5: タイムアウト付きの取得
// ============================================
setTimeout(() => {
  console.log("\n--- 課題5: タイムアウト実装 ---");

  /**
   * タイムアウト付きのPromiseラッパー
   */
  function withTimeout<T>(
    promise: Promise<T>,
    timeoutMs: number,
    errorMessage = "タイムアウトしました"
  ): Promise<T> {
    const timeout = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error(errorMessage)), timeoutMs);
    });
    return Promise.race([promise, timeout]);
  }

  // 遅いAPI呼び出しをシミュレート
  function slowFetch(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => resolve("データ取得成功"), 2000);
    });
  }

  // タイムアウト500msで試す（失敗するはず）
  console.log("タイムアウト500msで実行...");
  withTimeout(slowFetch(), 500)
    .then((result) => console.log(`成功: ${result}`))
    .catch((error: Error) => console.log(`失敗: ${error.message}`));

  // タイムアウト3000msで試す（成功するはず）
  console.log("タイムアウト3000msで実行...");
  withTimeout(slowFetch(), 3000)
    .then((result) => console.log(`成功: ${result}`))
    .catch((error: Error) => console.log(`失敗: ${error.message}`));
}, 14000);

// ============================================
// 完了メッセージ
// ============================================
setTimeout(() => {
  console.log("\n=== Day 3 実践課題完了 ===");
  console.log(`
【学んだこと】
1. delay関数でPromiseを作成
2. 単一の非同期操作（fetchUserData）
3. Promise.allで並列取得
4. Promise.allSettledでエラーを許容
5. シーケンシャル vs 並列の性能差
6. Promise.raceでタイムアウト実装

【次のステップ: Day 4】
- async/await構文
- try/catchでのエラーハンドリング
- より実践的なパターン
`);
}, 18000);
