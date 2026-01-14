/**
 * Day 3-6: Promise.all / race / allSettled
 *
 * 学習目標:
 * - 複数のPromiseを同時に扱う方法を学ぶ
 * - Promise.all, race, allSettled, anyの違いを理解する
 * - 並列処理のパターンを習得する
 */

console.log("=== Promise.all / race / allSettled ===\n");

// ============================================
// ヘルパー関数
// ============================================

// 遅延を返すPromise
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 成功するPromise（遅延付き）
function successAfter<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

// 失敗するPromise（遅延付き）
function failAfter(message: string, ms: number): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error(message)), ms);
  });
}

// ============================================
// 1. Promise.all - 全て成功を待つ
// ============================================
console.log("--- 1. Promise.all ---");

const promises1 = [
  successAfter("A", 100),
  successAfter("B", 200),
  successAfter("C", 150),
];

Promise.all(promises1).then((results) => {
  console.log(`全て成功: ${results.join(", ")}`);
  // 結果は配列の順番通り: ["A", "B", "C"]
});

// 1つでも失敗すると全体が失敗
const promises2 = [
  successAfter("X", 100),
  failAfter("Yが失敗", 150),
  successAfter("Z", 200),
];

Promise.all(promises2)
  .then((results) => console.log(results))
  .catch((error: Error) => console.log(`all失敗: ${error.message}`));

// ============================================
// 2. Promise.race - 最初の完了を待つ
// ============================================
setTimeout(() => {
  console.log("\n--- 2. Promise.race ---");

  const promises = [
    successAfter("遅い", 300),
    successAfter("速い", 100),
    successAfter("中間", 200),
  ];

  Promise.race(promises).then((result) => {
    console.log(`最初に完了: ${result}`); // "速い"
  });

  // タイムアウトの実装例
  function fetchWithTimeout<T>(
    promise: Promise<T>,
    timeoutMs: number
  ): Promise<T> {
    const timeout = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error("タイムアウト")), timeoutMs);
    });
    return Promise.race([promise, timeout]);
  }

  // 使用例
  fetchWithTimeout(successAfter("データ", 500), 200)
    .then((data) => console.log(`取得: ${data}`))
    .catch((error: Error) => console.log(`race失敗: ${error.message}`));
}, 400);

// ============================================
// 3. Promise.allSettled - 全ての結果を取得
// ============================================
setTimeout(() => {
  console.log("\n--- 3. Promise.allSettled ---");

  const promises = [
    successAfter("成功1", 100),
    failAfter("失敗1", 150),
    successAfter("成功2", 200),
  ];

  Promise.allSettled(promises).then((results) => {
    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        console.log(`${index}: 成功 - ${result.value}`);
      } else {
        console.log(`${index}: 失敗 - ${result.reason.message}`);
      }
    });
  });
}, 800);

// ============================================
// 4. Promise.any - 最初の成功を待つ
// ============================================
setTimeout(() => {
  console.log("\n--- 4. Promise.any ---");

  const promises = [
    failAfter("1番目失敗", 100),
    failAfter("2番目失敗", 150),
    successAfter("3番目成功", 200),
  ];

  Promise.any(promises)
    .then((result) => {
      console.log(`最初の成功: ${result}`);
    })
    .catch((error: AggregateError) => {
      console.log("全て失敗:", error.errors);
    });
}, 1200);

// ============================================
// 5. 実践: 並列API呼び出し
// ============================================
setTimeout(() => {
  console.log("\n--- 5. 実践: 並列API呼び出し ---");

  interface User {
    id: number;
    name: string;
  }

  function fetchUser(id: number): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ id, name: `User${id}` });
      }, 100 + Math.random() * 100);
    });
  }

  // 複数ユーザーを並列で取得
  const userIds = [1, 2, 3, 4, 5];
  const userPromises = userIds.map((id) => fetchUser(id));

  console.log("並列取得開始...");
  const startTime = Date.now();

  Promise.all(userPromises).then((users) => {
    const elapsed = Date.now() - startTime;
    console.log(`${elapsed}msで全員取得完了`);
    users.forEach((user) => console.log(`- ${user.name}`));
  });
}, 1600);

// ============================================
// 6. 比較表
// ============================================
setTimeout(() => {
  console.log("\n--- 6. 比較表 ---");
  console.log(`
| メソッド     | 成功条件           | 失敗条件           | 戻り値                    |
|-------------|-------------------|-------------------|--------------------------|
| all         | 全て成功           | 1つでも失敗        | 結果の配列               |
| race        | 最初の1つが完了    | 最初が失敗なら失敗  | 最初の結果               |
| allSettled  | 常に成功           | なし               | {status, value/reason}[] |
| any         | 1つでも成功        | 全て失敗           | 最初の成功結果           |

【使い分け】
- all: 全データが必要な場合（ダッシュボード表示など）
- race: タイムアウト実装、キャッシュ vs API
- allSettled: 部分的な失敗を許容する場合
- any: 複数ソースから最初の成功を使う場合
`);
}, 2000);

// ============================================
// 7. 実践パターン: 並列 + 直列の組み合わせ
// ============================================
setTimeout(() => {
  console.log("--- 7. 並列 + 直列の組み合わせ ---");

  // ステップ1: 複数のデータを並列取得
  // ステップ2: 集計処理
  // ステップ3: 結果を保存

  function fetchData(id: string): Promise<number> {
    return successAfter(Math.floor(Math.random() * 100), 100);
  }

  function aggregate(values: number[]): Promise<number> {
    return successAfter(values.reduce((a, b) => a + b, 0), 50);
  }

  function saveResult(total: number): Promise<string> {
    return successAfter(`保存完了: ${total}`, 50);
  }

  // 実行
  Promise.all([fetchData("a"), fetchData("b"), fetchData("c")])
    .then((values) => {
      console.log(`取得値: ${values.join(", ")}`);
      return aggregate(values);
    })
    .then((total) => {
      console.log(`合計: ${total}`);
      return saveResult(total);
    })
    .then((message) => {
      console.log(message);
    });

  console.log("\n=== プログラム終了 ===");
}, 2300);
