/**
 * Day 4: 実践課題 - async/awaitとエラーハンドリング
 *
 * このファイルは学習計画に記載されている実践課題の実装です。
 * カスタムエラークラスと型安全な設定管理を含みます。
 */

import dotenv from "dotenv";
dotenv.config();

console.log("=== Day 4 実践課題 ===\n");

// ============================================
// Part 1: カスタムエラークラス（src/errors.ts相当）
// ============================================
console.log("--- Part 1: カスタムエラークラス ---");

/**
 * アプリケーション共通のベースエラー
 */
class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "AppError";
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * リソースが見つからない場合のエラー
 */
class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, `${resource} not found`);
    this.name = "NotFoundError";
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

/**
 * バリデーションエラー
 */
class ValidationError extends AppError {
  constructor(message: string) {
    super(400, message);
    this.name = "ValidationError";
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

// エラークラスのテスト
console.log("カスタムエラークラスのテスト:");
const errors = [
  new AppError(500, "Internal server error"),
  new NotFoundError("User"),
  new ValidationError("Email is required"),
];

errors.forEach((error) => {
  console.log(`  ${error.name} [${error.statusCode}]: ${error.message}`);
});

// ============================================
// Part 2: 型安全な設定管理（src/config.ts相当）
// ============================================
console.log("\n--- Part 2: 型安全な設定管理 ---");

/**
 * 設定インターフェース
 */
interface Config {
  port: number;
  nodeEnv: string;
  databaseUrl: string;
}

/**
 * 環境変数から設定を読み込む
 */
const config: Config = {
  port: parseInt(process.env.PORT || "3000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl: process.env.DATABASE_URL || "",
};

console.log("設定内容:");
console.log(`  PORT: ${config.port}`);
console.log(`  NODE_ENV: ${config.nodeEnv}`);
console.log(`  DATABASE_URL: ${config.databaseUrl ? "(設定済み)" : "(未設定)"}`);

// ============================================
// Part 3: 実践的なユースケース
// ============================================
console.log("\n--- Part 3: 実践的なユースケース ---");

// ヘルパー関数
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 型定義
interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

// 模擬データベース
const users: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com", createdAt: new Date() },
  { id: 2, name: "Bob", email: "bob@example.com", createdAt: new Date() },
];

/**
 * ユーザーサービス
 */
class UserService {
  /**
   * ユーザーを取得
   */
  async findById(id: number): Promise<User> {
    // バリデーション
    if (id <= 0) {
      throw new ValidationError("User ID must be a positive integer");
    }

    // 非同期処理をシミュレート
    await delay(100);

    // 検索
    const user = users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundError(`User with id ${id}`);
    }

    return user;
  }

  /**
   * ユーザーを作成
   */
  async create(input: { name: string; email: string }): Promise<User> {
    // バリデーション
    if (!input.name || input.name.trim() === "") {
      throw new ValidationError("Name is required");
    }
    if (!input.email || !input.email.includes("@")) {
      throw new ValidationError("Valid email is required");
    }

    // 重複チェック
    if (users.some((u) => u.email === input.email)) {
      throw new ValidationError("Email already exists");
    }

    await delay(100);

    const newUser: User = {
      id: users.length + 1,
      name: input.name.trim(),
      email: input.email,
      createdAt: new Date(),
    };

    users.push(newUser);
    return newUser;
  }

  /**
   * 全ユーザーを取得
   */
  async findAll(): Promise<User[]> {
    await delay(50);
    return [...users];
  }
}

/**
 * APIレスポンス型
 */
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

/**
 * コントローラ層（APIハンドラ）
 */
class UserController {
  constructor(private userService: UserService) {}

  async getUser(id: number): Promise<ApiResponse<User>> {
    try {
      const user = await this.userService.findById(id);
      return { success: true, data: user };
    } catch (error) {
      return this.handleError(error);
    }
  }

  async createUser(input: {
    name: string;
    email: string;
  }): Promise<ApiResponse<User>> {
    try {
      const user = await this.userService.create(input);
      return { success: true, data: user };
    } catch (error) {
      return this.handleError(error);
    }
  }

  private handleError(error: unknown): ApiResponse<never> {
    if (error instanceof NotFoundError) {
      return {
        success: false,
        error: { code: "NOT_FOUND", message: error.message },
      };
    }
    if (error instanceof ValidationError) {
      return {
        success: false,
        error: { code: "VALIDATION_ERROR", message: error.message },
      };
    }
    if (error instanceof AppError) {
      return {
        success: false,
        error: { code: "APP_ERROR", message: error.message },
      };
    }
    // 予期しないエラー
    console.error("Unexpected error:", error);
    return {
      success: false,
      error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred" },
    };
  }
}

// 実行テスト
(async () => {
  const service = new UserService();
  const controller = new UserController(service);

  console.log("\n【テスト1: 正常なユーザー取得】");
  const result1 = await controller.getUser(1);
  console.log(JSON.stringify(result1, null, 2));

  console.log("\n【テスト2: 存在しないユーザー】");
  const result2 = await controller.getUser(999);
  console.log(JSON.stringify(result2, null, 2));

  console.log("\n【テスト3: 無効なID】");
  const result3 = await controller.getUser(-1);
  console.log(JSON.stringify(result3, null, 2));

  console.log("\n【テスト4: ユーザー作成】");
  const result4 = await controller.createUser({
    name: "Charlie",
    email: "charlie@example.com",
  });
  console.log(JSON.stringify(result4, null, 2));

  console.log("\n【テスト5: バリデーションエラー（空の名前）】");
  const result5 = await controller.createUser({
    name: "",
    email: "test@example.com",
  });
  console.log(JSON.stringify(result5, null, 2));

  console.log("\n【テスト6: バリデーションエラー（重複メール）】");
  const result6 = await controller.createUser({
    name: "Test",
    email: "alice@example.com", // 既存
  });
  console.log(JSON.stringify(result6, null, 2));

  // ============================================
  // Part 4: 複数ユーザーの並列取得
  // ============================================
  console.log("\n--- Part 4: 複数ユーザーの並列取得 ---");

  async function fetchMultipleUsers(ids: number[]): Promise<User[]> {
    const results = await Promise.allSettled(
      ids.map((id) => service.findById(id))
    );

    const successfulUsers: User[] = [];
    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        successfulUsers.push(result.value);
      } else {
        console.log(`  ID ${ids[index]}: ${result.reason.message}`);
      }
    });

    return successfulUsers;
  }

  const userIds = [1, 2, 999, 3]; // 3は存在しない（まだ）
  const fetchedUsers = await fetchMultipleUsers(userIds);
  console.log(`取得成功: ${fetchedUsers.length}件`);
  fetchedUsers.forEach((u) => console.log(`  - ${u.name} (${u.email})`));

  // ============================================
  // 完了メッセージ
  // ============================================
  console.log("\n=== Day 4 実践課題完了 ===");
  console.log(`
【学んだこと】
1. async/awaitで非同期処理を同期的に記述
2. try/catchでエラーをキャッチ
3. カスタムエラークラスで型安全なエラー処理
4. dotenvで環境変数を管理
5. サービス層・コントローラ層の分離
6. APIレスポンスの統一フォーマット

【次のステップ: Day 5】
- HTTPの基礎
- Express.jsのセットアップ
- 実際のAPIサーバー構築
`);
})();
