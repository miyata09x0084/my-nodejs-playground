/**
 * Day 3-5: Promiseチェーン
 *
 * 学習目標:
 * - Promiseチェーンのパターンを理解する
 * - エラー伝播の仕組みを学ぶ
 * - 実践的なチェーンパターンを習得する
 */

console.log("=== Promiseチェーン ===\n");

// ============================================
// 1. 基本的なチェーン
// ============================================
console.log("--- 1. 基本的なチェーン ---");

function step1(): Promise<number> {
  return new Promise((resolve) => {
    console.log("Step 1 実行中...");
    setTimeout(() => resolve(1), 100);
  });
}

function step2(value: number): Promise<number> {
  return new Promise((resolve) => {
    console.log(`Step 2 実行中... (入力: ${value})`);
    setTimeout(() => resolve(value + 10), 100);
  });
}

function step3(value: number): Promise<string> {
  return new Promise((resolve) => {
    console.log(`Step 3 実行中... (入力: ${value})`);
    setTimeout(() => resolve(`結果: ${value * 2}`), 100);
  });
}

step1()
  .then((result) => step2(result))
  .then((result) => step3(result))
  .then((result) => console.log(result));

// ============================================
// 2. thenの戻り値
// ============================================
setTimeout(() => {
  console.log("\n--- 2. thenの戻り値 ---");

  Promise.resolve(5)
    // 値を返す → 次のthenにその値が渡る
    .then((x) => {
      console.log(`値を返す: ${x}`);
      return x * 2;
    })
    // Promiseを返す → そのPromiseの結果が次に渡る
    .then((x) => {
      console.log(`Promiseを返す: ${x}`);
      return Promise.resolve(x + 100);
    })
    // 何も返さない → undefined
    .then((x) => {
      console.log(`何も返さない: ${x}`);
    })
    .then((x) => {
      console.log(`undefined: ${x}`);
    });
}, 500);

// ============================================
// 3. エラー伝播
// ============================================
setTimeout(() => {
  console.log("\n--- 3. エラー伝播 ---");

  Promise.resolve(1)
    .then((x) => {
      console.log(`正常: ${x}`);
      return x + 1;
    })
    .then((x) => {
      console.log(`正常: ${x}`);
      throw new Error("途中でエラー!");
    })
    .then((x) => {
      console.log(`これはスキップされる: ${x}`);
      return x + 1;
    })
    .then((x) => {
      console.log(`これもスキップされる: ${x}`);
      return x + 1;
    })
    .catch((error: Error) => {
      console.log(`エラーをキャッチ: ${error.message}`);
      return "エラー回復"; // ここでチェーンを継続可能
    })
    .then((result) => {
      console.log(`回復後: ${result}`);
    });
}, 700);

// ============================================
// 4. 複数のcatch
// ============================================
setTimeout(() => {
  console.log("\n--- 4. 複数のcatch ---");

  function riskyOperation(shouldFail: boolean): Promise<string> {
    return new Promise((resolve, reject) => {
      if (shouldFail) {
        reject(new Error("操作失敗"));
      } else {
        resolve("操作成功");
      }
    });
  }

  riskyOperation(true)
    .catch((error: Error) => {
      console.log(`1番目のcatch: ${error.message}`);
      throw new Error("回復に失敗"); // 新しいエラーを投げる
    })
    .catch((error: Error) => {
      console.log(`2番目のcatch: ${error.message}`);
      return "最終的に回復";
    })
    .then((result) => {
      console.log(`最終結果: ${result}`);
    });
}, 900);

// ============================================
// 5. 実践的なパターン: API呼び出しチェーン
// ============================================
setTimeout(() => {
  console.log("\n--- 5. 実践的なパターン ---");

  // 型定義
  interface User {
    id: number;
    name: string;
  }

  interface Order {
    id: number;
    userId: number;
    total: number;
  }

  interface OrderDetail {
    order: Order;
    user: User;
    message: string;
  }

  // API呼び出しをシミュレート
  function fetchUser(id: number): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (id <= 0) {
          reject(new Error("無効なユーザーID"));
        } else {
          resolve({ id, name: `User${id}` });
        }
      }, 100);
    });
  }

  function fetchOrders(userId: number): Promise<Order[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, userId, total: 1000 },
          { id: 2, userId, total: 2000 },
        ]);
      }, 100);
    });
  }

  // チェーンで処理
  fetchUser(1)
    .then((user) => {
      console.log(`ユーザー取得: ${user.name}`);
      return fetchOrders(user.id).then((orders) => ({ user, orders }));
    })
    .then(({ user, orders }) => {
      const total = orders.reduce((sum, o) => sum + o.total, 0);
      console.log(`${user.name}の注文合計: ${total}円`);
    })
    .catch((error: Error) => {
      console.log(`エラー: ${error.message}`);
    });
}, 1100);

// ============================================
// 6. よくある間違い
// ============================================
setTimeout(() => {
  console.log("\n--- 6. よくある間違い ---");

  // NG: ネストしてしまう（コールバック地獄と同じ問題）
  Promise.resolve(1).then((a) => {
    return Promise.resolve(2).then((b) => {
      return Promise.resolve(3).then((c) => {
        console.log(`NG例（ネスト）: ${a}, ${b}, ${c}`);
      });
    });
  });

  // OK: フラットなチェーン
  Promise.resolve(1)
    .then((a) => {
      return Promise.resolve(2).then((b) => ({ a, b }));
    })
    .then(({ a, b }) => {
      return Promise.resolve(3).then((c) => ({ a, b, c }));
    })
    .then(({ a, b, c }) => {
      console.log(`OK例（フラット）: ${a}, ${b}, ${c}`);
    });

  // ベスト: async/await（Day 4で学習）
  console.log("→ async/awaitを使うとより簡潔に書ける");
}, 1400);

// ============================================
// 7. finally との組み合わせ
// ============================================
setTimeout(() => {
  console.log("\n--- 7. finallyとの組み合わせ ---");

  let isLoading = true;

  Promise.resolve("データ")
    .then((data) => {
      console.log(`取得: ${data}`);
      return data;
    })
    .finally(() => {
      isLoading = false;
      console.log(`ローディング状態: ${isLoading}`);
    })
    .then((data) => {
      // finallyの後もチェーン継続可能
      console.log(`最終データ: ${data}`);
    });

  console.log("\n=== プログラム終了 ===");
}, 1600);
