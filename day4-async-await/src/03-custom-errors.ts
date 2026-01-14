/**
 * Day 4-3: カスタムエラークラス
 *
 * 学習目標:
 * - カスタムエラークラスの作成方法を学ぶ
 * - エラー階層の設計を理解する
 * - APIエラーレスポンスの設計を習得する
 * - instanceofでのエラー判定を学ぶ
 */

console.log("=== カスタムエラークラス ===\n");

// ============================================
// 1. 基本的なカスタムエラー
// ============================================
console.log("--- 1. 基本的なカスタムエラー ---");

// アプリケーション共通のベースエラー
class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "AppError";

    // プロトタイプチェーンを正しく設定
    Object.setPrototypeOf(this, AppError.prototype);
  }

  // エラーをJSON形式で出力
  toJSON() {
    return {
      name: this.name,
      statusCode: this.statusCode,
      message: this.message,
    };
  }
}

const appError = new AppError(500, "サーバーエラー");
console.log(`AppError: ${appError.message}`);
console.log(`Status: ${appError.statusCode}`);
console.log(`JSON: ${JSON.stringify(appError.toJSON())}`);

// ============================================
// 2. 派生エラークラス
// ============================================
console.log("\n--- 2. 派生エラークラス ---");

// 404 Not Found
class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, `${resource} not found`);
    this.name = "NotFoundError";
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

// 400 Bad Request（バリデーションエラー）
class ValidationError extends AppError {
  constructor(
    message: string,
    public field?: string
  ) {
    super(400, message);
    this.name = "ValidationError";
    Object.setPrototypeOf(this, ValidationError.prototype);
  }

  toJSON() {
    return {
      ...super.toJSON(),
      field: this.field,
    };
  }
}

// 401 Unauthorized
class UnauthorizedError extends AppError {
  constructor(message = "認証が必要です") {
    super(401, message);
    this.name = "UnauthorizedError";
    Object.setPrototypeOf(this, UnauthorizedError.prototype);
  }
}

// 403 Forbidden
class ForbiddenError extends AppError {
  constructor(message = "アクセス権限がありません") {
    super(403, message);
    this.name = "ForbiddenError";
    Object.setPrototypeOf(this, ForbiddenError.prototype);
  }
}

// 使用例
const notFound = new NotFoundError("User");
const validation = new ValidationError("メールアドレスが無効です", "email");
const unauthorized = new UnauthorizedError();

console.log(JSON.stringify(notFound.toJSON(), null, 2));
console.log(JSON.stringify(validation.toJSON(), null, 2));
console.log(JSON.stringify(unauthorized.toJSON(), null, 2));

// ============================================
// 3. instanceofでのエラー判定
// ============================================
console.log("\n--- 3. instanceofでのエラー判定 ---");

function handleError(error: Error): void {
  if (error instanceof NotFoundError) {
    console.log(`[404] リソースが見つかりません: ${error.message}`);
  } else if (error instanceof ValidationError) {
    console.log(`[400] バリデーションエラー: ${error.message}`);
    if (error.field) {
      console.log(`  フィールド: ${error.field}`);
    }
  } else if (error instanceof UnauthorizedError) {
    console.log(`[401] 認証エラー: ${error.message}`);
  } else if (error instanceof ForbiddenError) {
    console.log(`[403] 権限エラー: ${error.message}`);
  } else if (error instanceof AppError) {
    console.log(`[${error.statusCode}] アプリエラー: ${error.message}`);
  } else {
    console.log(`[500] 予期しないエラー: ${error.message}`);
  }
}

handleError(new NotFoundError("Product"));
handleError(new ValidationError("数量は1以上を指定してください", "quantity"));
handleError(new UnauthorizedError("トークンが無効です"));
handleError(new Error("何かがおかしい"));

// ============================================
// 4. APIエラーレスポンス
// ============================================
console.log("\n--- 4. APIエラーレスポンス ---");

interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

function createErrorResponse(error: Error): ApiErrorResponse {
  if (error instanceof ValidationError) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: error.message,
        details: error.field ? { field: error.field } : undefined,
      },
    };
  }

  if (error instanceof NotFoundError) {
    return {
      success: false,
      error: {
        code: "NOT_FOUND",
        message: error.message,
      },
    };
  }

  if (error instanceof UnauthorizedError) {
    return {
      success: false,
      error: {
        code: "UNAUTHORIZED",
        message: error.message,
      },
    };
  }

  if (error instanceof AppError) {
    return {
      success: false,
      error: {
        code: "APP_ERROR",
        message: error.message,
      },
    };
  }

  // 予期しないエラーは詳細を隠す
  return {
    success: false,
    error: {
      code: "INTERNAL_ERROR",
      message: "内部エラーが発生しました",
    },
  };
}

console.log("ValidationError Response:");
console.log(
  JSON.stringify(
    createErrorResponse(new ValidationError("無効な値", "price")),
    null,
    2
  )
);

console.log("\nInternal Error Response:");
console.log(
  JSON.stringify(createErrorResponse(new Error("DB接続エラー")), null, 2)
);

// ============================================
// 5. 実践的なサービス層での使用
// ============================================
console.log("\n--- 5. 実践的なサービス層での使用 ---");

interface User {
  id: number;
  name: string;
  email: string;
}

// 模擬データベース
const users: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
];

class UserService {
  async findById(id: number): Promise<User> {
    if (id <= 0) {
      throw new ValidationError("IDは正の整数である必要があります", "id");
    }

    const user = users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundError(`User with id ${id}`);
    }

    return user;
  }

  async create(data: { name: string; email: string }): Promise<User> {
    if (!data.name || data.name.trim() === "") {
      throw new ValidationError("名前は必須です", "name");
    }

    if (!data.email || !data.email.includes("@")) {
      throw new ValidationError("有効なメールアドレスを入力してください", "email");
    }

    if (users.some((u) => u.email === data.email)) {
      throw new ValidationError("このメールアドレスは既に使用されています", "email");
    }

    const newUser: User = {
      id: users.length + 1,
      name: data.name.trim(),
      email: data.email,
    };
    users.push(newUser);
    return newUser;
  }
}

// 使用例
(async () => {
  const service = new UserService();

  // 正常系
  try {
    const user = await service.findById(1);
    console.log(`取得成功: ${user.name}`);
  } catch (error) {
    handleError(error as Error);
  }

  // 存在しないユーザー
  try {
    await service.findById(999);
  } catch (error) {
    handleError(error as Error);
  }

  // バリデーションエラー
  try {
    await service.create({ name: "", email: "test@example.com" });
  } catch (error) {
    handleError(error as Error);
  }
})();

// ============================================
// 6. エラーコードの定義
// ============================================
setTimeout(() => {
  console.log("\n--- 6. エラーコードの定義（ベストプラクティス）---");
  console.log(`
【エラーコードを使う理由】
- クライアント側で機械的に処理できる
- 多言語対応が容易
- ログ分析がしやすい

【エラーコードの例】
const ErrorCodes = {
  // 認証系
  AUTH_INVALID_TOKEN: 'AUTH_INVALID_TOKEN',
  AUTH_TOKEN_EXPIRED: 'AUTH_TOKEN_EXPIRED',
  AUTH_UNAUTHORIZED: 'AUTH_UNAUTHORIZED',

  // バリデーション系
  VALIDATION_REQUIRED: 'VALIDATION_REQUIRED',
  VALIDATION_INVALID_FORMAT: 'VALIDATION_INVALID_FORMAT',
  VALIDATION_OUT_OF_RANGE: 'VALIDATION_OUT_OF_RANGE',

  // リソース系
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  RESOURCE_ALREADY_EXISTS: 'RESOURCE_ALREADY_EXISTS',

  // システム系
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
} as const;
`);

  console.log("\n=== プログラム終了 ===");
}, 300);
