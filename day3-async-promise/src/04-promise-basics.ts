/**
 * Day 3-4: Promiseの基礎
 *
 * 学習目標:
 * - Promiseの3つの状態を理解する
 * - new Promise()の使い方を学ぶ
 * - .then(), .catch(), .finally()を使いこなす
 */

console.log("=== Promiseの基礎 ===\n");

// ============================================
// 1. Promiseとは
// ============================================
console.log("--- 1. Promiseとは ---");
console.log(`
【Promiseの3つの状態】
1. pending   : 処理中（初期状態）
2. fulfilled : 成功（resolveが呼ばれた）
3. rejected  : 失敗（rejectが呼ばれた）

【特徴】
- 状態は一度決まると変わらない
- コールバック地獄を解消できる
- 非同期処理を直感的に書ける
`);

// ============================================
// 2. Promiseの作成
// ============================================
console.log("--- 2. Promiseの作成 ---");

// 基本形
const promise1 = new Promise<string>((resolve, reject) => {
  // 非同期処理
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("成功しました！"); // fulfilledに変更
    } else {
      reject(new Error("失敗しました")); // rejectedに変更
    }
  }, 100);
});

// Promiseを使う
promise1.then((result) => {
  console.log(`結果: ${result}`);
});

// ============================================
// 3. resolve と reject
// ============================================
console.log("\n--- 3. resolve と reject ---");

// 成功するPromise
function successPromise(): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(42);
    }, 100);
  });
}

// 失敗するPromise
function failPromise(): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("エラーが発生"));
    }, 100);
  });
}

successPromise().then((value) => {
  console.log(`成功: ${value}`);
});

failPromise().catch((error: Error) => {
  console.log(`失敗: ${error.message}`);
});

// ============================================
// 4. .then() の使い方
// ============================================
setTimeout(() => {
  console.log("\n--- 4. .then() の使い方 ---");

  const promise = new Promise<number>((resolve) => {
    resolve(10);
  });

  // thenは新しいPromiseを返す
  promise
    .then((value) => {
      console.log(`1回目: ${value}`);
      return value * 2; // 次のthenに渡す
    })
    .then((value) => {
      console.log(`2回目: ${value}`);
      return value + 5;
    })
    .then((value) => {
      console.log(`3回目: ${value}`);
    });
}, 200);

// ============================================
// 5. .catch() の使い方
// ============================================
setTimeout(() => {
  console.log("\n--- 5. .catch() の使い方 ---");

  new Promise<string>((_, reject) => {
    reject(new Error("何かがおかしい"));
  })
    .then((value) => {
      console.log(`成功: ${value}`); // 実行されない
    })
    .catch((error: Error) => {
      console.log(`エラーをキャッチ: ${error.message}`);
    });

  // catchはthenのエラーもキャッチする
  new Promise<number>((resolve) => {
    resolve(1);
  })
    .then((value) => {
      throw new Error("then内でエラー");
      return value; // 実行されない
    })
    .catch((error: Error) => {
      console.log(`then内のエラー: ${error.message}`);
    });
}, 400);

// ============================================
// 6. .finally() の使い方
// ============================================
setTimeout(() => {
  console.log("\n--- 6. .finally() の使い方 ---");

  // finallyは成功・失敗に関わらず実行
  function fetchWithCleanup(shouldSucceed: boolean): Promise<string> {
    console.log("処理開始...");

    return new Promise<string>((resolve, reject) => {
      setTimeout(() => {
        if (shouldSucceed) {
          resolve("データ取得成功");
        } else {
          reject(new Error("データ取得失敗"));
        }
      }, 100);
    });
  }

  fetchWithCleanup(true)
    .then((result) => console.log(result))
    .catch((error: Error) => console.log(error.message))
    .finally(() => console.log("クリーンアップ完了（成功時）"));

  fetchWithCleanup(false)
    .then((result) => console.log(result))
    .catch((error: Error) => console.log(error.message))
    .finally(() => console.log("クリーンアップ完了（失敗時）"));
}, 600);

// ============================================
// 7. Promise.resolve() と Promise.reject()
// ============================================
setTimeout(() => {
  console.log("\n--- 7. 即座に解決するPromise ---");

  // 即座にfulfilledになるPromise
  Promise.resolve("すぐに成功").then(console.log);

  // 即座にrejectedになるPromise
  Promise.reject(new Error("すぐに失敗")).catch((e: Error) =>
    console.log(e.message)
  );

  // 値をPromiseでラップ
  const value = 100;
  Promise.resolve(value).then((v) => console.log(`ラップした値: ${v}`));
}, 900);

// ============================================
// 8. TypeScriptでの型付け
// ============================================
setTimeout(() => {
  console.log("\n--- 8. TypeScriptでの型付け ---");

  // 戻り値の型を明示
  function fetchUser(id: number): Promise<{ id: number; name: string }> {
    return new Promise((resolve) => {
      resolve({ id, name: `User${id}` });
    });
  }

  // 型推論が効く
  fetchUser(1).then((user) => {
    console.log(`ユーザー: ${user.name}`); // user.nameが補完される
  });

  // ジェネリクスを使用
  function fetchData<T>(data: T): Promise<T> {
    return Promise.resolve(data);
  }

  fetchData({ message: "Hello" }).then((data) => {
    console.log(data.message);
  });

  console.log("\n=== プログラム終了 ===");
}, 1100);
