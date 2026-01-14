# Day 1: Node.js + TypeScript 環境構築

TypeScriptの基本を学び、Node.jsプロジェクトで使えるようにします。

## セットアップ内容

```bash
# インストール済みパッケージ
npm install -D typescript @types/node ts-node
```

## ファイル一覧

| ファイル | トピック | 実行コマンド |
|---------|----------|-------------|
| hello.ts | 最初のTypeScript | `npm run hello` |
| 01-basic-types.ts | 基本型 | `npm run types` |
| 02-interfaces.ts | インターフェースと型エイリアス | `npm run interfaces` |
| 03-functions.ts | 関数の型付け | `npm run functions` |
| index.ts | 総合例（UserManager） | `npm run dev` |

## コマンド

```bash
# 開発時（ts-nodeで直接実行）
npm run dev        # index.ts を実行
npm run hello      # hello.ts を実行

# ビルド
npm run build      # TypeScript → JavaScript にコンパイル

# ビルド後の実行
npm run start      # dist/index.js を実行
```

## 学習ポイント

### 1. 基本型 (01-basic-types.ts)

```typescript
// プリミティブ型
const name: string = 'Alice';
const age: number = 30;
const isActive: boolean = true;

// 配列
const numbers: number[] = [1, 2, 3];
const names: Array<string> = ['Alice', 'Bob'];

// Union型
let id: string | number;
id = 'abc123';
id = 12345;

// リテラル型
type Status = 'pending' | 'approved' | 'rejected';
```

### 2. インターフェースと型エイリアス (02-interfaces.ts)

```typescript
// インターフェース
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;  // オプショナル
  readonly createdAt: Date;  // 読み取り専用
}

// 型エイリアス
type ID = string | number;
type CreateUserInput = Omit<User, 'id' | 'createdAt'>;

// ユーティリティ型
type PartialUser = Partial<User>;     // 全てオプショナル
type UserPreview = Pick<User, 'id' | 'name'>;  // 一部だけ
```

### 3. 関数の型付け (03-functions.ts)

```typescript
// 基本的な関数
function add(a: number, b: number): number {
  return a + b;
}

// アロー関数
const multiply = (a: number, b: number): number => a * b;

// ジェネリクス
function identity<T>(value: T): T {
  return value;
}

// 関数の型定義
type MathOperation = (a: number, b: number) => number;
```

## tsconfig.json の重要設定

```json
{
  "compilerOptions": {
    "target": "ES2022",          // 出力するJSのバージョン
    "module": "NodeNext",        // モジュールシステム
    "strict": true,              // 厳格な型チェック
    "outDir": "./dist",          // 出力先ディレクトリ
    "rootDir": "./src"           // ソースディレクトリ
  }
}
```

## 次のステップ

Day 1が完了したら、Day 2（TypeScript基礎とnpm）に進みましょう！

```bash
cd ../day2-typescript-basics
```
