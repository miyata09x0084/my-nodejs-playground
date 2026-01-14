/**
 * Day 4-4: 環境変数の管理
 *
 * 学習目標:
 * - process.envの使い方を理解する
 * - dotenvパッケージの活用方法を学ぶ
 * - 型安全な設定管理を習得する
 * - 環境ごとの設定切り替えを理解する
 */

import dotenv from "dotenv";

// .envファイルを読み込む
dotenv.config();

console.log("=== 環境変数の管理 ===\n");

// ============================================
// 1. process.env の基本
// ============================================
console.log("--- 1. process.env の基本 ---");

// process.envは string | undefined を返す
const port = process.env.PORT;
console.log(`PORT: ${port}`);
console.log(`PORT type: ${typeof port}`);

// 存在しない環境変数
const notExists = process.env.NOT_EXISTS;
console.log(`NOT_EXISTS: ${notExists}`);

// システム環境変数も取得可能
console.log(`HOME: ${process.env.HOME}`);
console.log(`NODE_ENV: ${process.env.NODE_ENV}`);

// ============================================
// 2. 型安全な設定インターフェース
// ============================================
console.log("\n--- 2. 型安全な設定インターフェース ---");

interface Config {
  // アプリケーション設定
  port: number;
  nodeEnv: "development" | "production" | "test";

  // データベース設定
  databaseUrl: string;

  // API設定
  apiKey: string;
  apiTimeout: number;

  // ログ設定
  logLevel: "debug" | "info" | "warn" | "error";
}

// 環境変数から設定を構築
function loadConfig(): Config {
  return {
    port: parseInt(process.env.PORT || "3000", 10),
    nodeEnv: (process.env.NODE_ENV as Config["nodeEnv"]) || "development",
    databaseUrl: process.env.DATABASE_URL || "",
    apiKey: process.env.API_KEY || "",
    apiTimeout: parseInt(process.env.API_TIMEOUT || "5000", 10),
    logLevel: (process.env.LOG_LEVEL as Config["logLevel"]) || "info",
  };
}

const config = loadConfig();
console.log("設定内容:");
console.log(JSON.stringify(config, null, 2));

// ============================================
// 3. 必須環境変数のバリデーション
// ============================================
console.log("\n--- 3. 必須環境変数のバリデーション ---");

class ConfigError extends Error {
  constructor(
    public missingVars: string[]
  ) {
    super(`必須の環境変数が設定されていません: ${missingVars.join(", ")}`);
    this.name = "ConfigError";
  }
}

function validateConfig(): void {
  const required = ["PORT", "NODE_ENV"];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new ConfigError(missing);
  }
}

try {
  validateConfig();
  console.log("設定のバリデーション: OK");
} catch (error) {
  if (error instanceof ConfigError) {
    console.log(`バリデーションエラー: ${error.message}`);
  }
}

// ============================================
// 4. 環境別の設定
// ============================================
console.log("\n--- 4. 環境別の設定 ---");

interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  ssl: boolean;
}

function getDatabaseConfig(): DatabaseConfig {
  const env = process.env.NODE_ENV || "development";

  switch (env) {
    case "production":
      return {
        host: "prod-db.example.com",
        port: 5432,
        database: "myapp_prod",
        ssl: true,
      };
    case "test":
      return {
        host: "localhost",
        port: 5432,
        database: "myapp_test",
        ssl: false,
      };
    case "development":
    default:
      return {
        host: "localhost",
        port: 5432,
        database: "myapp_dev",
        ssl: false,
      };
  }
}

console.log(`現在の環境: ${process.env.NODE_ENV}`);
console.log("データベース設定:");
console.log(JSON.stringify(getDatabaseConfig(), null, 2));

// ============================================
// 5. シングルトンパターンでの設定管理
// ============================================
console.log("\n--- 5. シングルトンパターンでの設定管理 ---");

class AppConfig {
  private static instance: AppConfig;

  public readonly port: number;
  public readonly nodeEnv: string;
  public readonly apiKey: string;

  private constructor() {
    this.port = parseInt(process.env.PORT || "3000", 10);
    this.nodeEnv = process.env.NODE_ENV || "development";
    this.apiKey = process.env.API_KEY || "";
  }

  static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }

  isDevelopment(): boolean {
    return this.nodeEnv === "development";
  }

  isProduction(): boolean {
    return this.nodeEnv === "production";
  }
}

const appConfig = AppConfig.getInstance();
console.log(`ポート: ${appConfig.port}`);
console.log(`開発モード: ${appConfig.isDevelopment()}`);
console.log(`本番モード: ${appConfig.isProduction()}`);

// ============================================
// 6. 環境変数のマスキング
// ============================================
console.log("\n--- 6. 環境変数のマスキング ---");

function maskSensitive(value: string, visibleChars = 4): string {
  if (value.length <= visibleChars) {
    return "*".repeat(value.length);
  }
  return value.slice(0, visibleChars) + "*".repeat(value.length - visibleChars);
}

function printConfig(config: Config): void {
  console.log({
    port: config.port,
    nodeEnv: config.nodeEnv,
    databaseUrl: maskSensitive(config.databaseUrl, 20),
    apiKey: maskSensitive(config.apiKey, 4),
    apiTimeout: config.apiTimeout,
    logLevel: config.logLevel,
  });
}

console.log("マスキングされた設定:");
printConfig(config);

// ============================================
// 7. 型安全なgetEnv関数
// ============================================
console.log("\n--- 7. 型安全なgetEnv関数 ---");

function getEnvString(key: string, defaultValue: string): string {
  return process.env[key] ?? defaultValue;
}

function getEnvNumber(key: string, defaultValue: number): number {
  const value = process.env[key];
  if (value === undefined) return defaultValue;
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultValue : parsed;
}

function getEnvBoolean(key: string, defaultValue: boolean): boolean {
  const value = process.env[key];
  if (value === undefined) return defaultValue;
  return value.toLowerCase() === "true";
}

function getEnvRequired(key: string): string {
  const value = process.env[key];
  if (value === undefined) {
    throw new Error(`環境変数 ${key} は必須です`);
  }
  return value;
}

console.log(`STRING: ${getEnvString("NOT_SET", "default")}`);
console.log(`NUMBER: ${getEnvNumber("PORT", 8080)}`);
console.log(`BOOLEAN: ${getEnvBoolean("DEBUG", false)}`);

try {
  getEnvRequired("REQUIRED_VAR");
} catch (error) {
  if (error instanceof Error) {
    console.log(`必須チェック: ${error.message}`);
  }
}

// ============================================
// 8. ベストプラクティス
// ============================================
console.log("\n--- 8. ベストプラクティス ---");
console.log(`
【環境変数のベストプラクティス】

1. .envファイルはGitにコミットしない
   → .gitignoreに追加
   → .env.exampleをコミット

2. 本番環境では.envを使わない
   → コンテナの環境変数を使用
   → シークレット管理サービスを使用

3. 型安全に扱う
   → インターフェースを定義
   → バリデーションを行う

4. 機密情報をログに出力しない
   → マスキング関数を使用

5. デフォルト値は開発環境向けに
   → 本番で未設定はエラーに

6. 環境変数の命名規則
   → 大文字 + アンダースコア
   → プレフィックスを付ける（APP_*, DB_*等）
`);

console.log("\n=== プログラム終了 ===");
