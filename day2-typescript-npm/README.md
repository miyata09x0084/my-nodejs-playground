# Day 2: TypeScript基礎とnpm

ジェネリクス、ユーティリティ型、npmの使い方を学びます。

## ファイル一覧

| ファイル | トピック | 実行コマンド |
|---------|----------|-------------|
| 01-generics-deep.ts | ジェネリクス深掘り | `npm run generics` |
| 02-utility-types.ts | ユーティリティ型 | `npm run utility` |
| 03-npm-basics.ts | npmの基礎 | `npm run npm-basics` |
| practice.ts | 実践課題（リポジトリパターン） | `npm run practice` |

## 学習ポイント

### 1. ジェネリクス（01-generics-deep.ts）

```typescript
// 基本的なジェネリック関数
function identity<T>(value: T): T {
  return value;
}

// 制約付きジェネリクス
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// ジェネリッククラス
class Stack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
}
```

### 2. ユーティリティ型（02-utility-types.ts）

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

// 全てオプショナル
type PartialUser = Partial<User>;

// 全て必須
type RequiredUser = Required<User>;

// 特定のプロパティを選択
type UserPreview = Pick<User, 'id' | 'name'>;

// 特定のプロパティを除外
type CreateUserInput = Omit<User, 'id'>;

// 読み取り専用
type ReadonlyUser = Readonly<User>;

// キーと値の型を指定
type UserMap = Record<string, User>;
```

### 3. npmの基礎（03-npm-basics.ts）

```bash
# パッケージのインストール
npm install express          # dependencies に追加
npm install -D typescript    # devDependencies に追加

# バージョン指定
"express": "^4.18.0"  # 4.x.x の最新（推奨）
"express": "~4.18.0"  # 4.18.x の最新
"express": "4.18.0"   # 完全一致

# スクリプト実行
npm run dev
npm run build
npm start  # run 省略可
npm test   # run 省略可
```

### 4. 実践課題（practice.ts）

ジェネリックなリポジトリパターンの実装：

```typescript
// 基本エンティティ
interface Entity {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

// ジェネリックリポジトリ
class Repository<T extends Entity> {
  create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): T;
  findById(id: number): T | undefined;
  findAll(): T[];
  update(id: number, data: Partial<...>): T | undefined;
  delete(id: number): boolean;
}
```

## コマンド

```bash
cd day2-typescript-npm

npm run generics     # ジェネリクス
npm run utility      # ユーティリティ型
npm run npm-basics   # npm解説
npm run practice     # 実践課題
npm run all          # 全て実行
```

## 重要な概念まとめ

| 概念 | 説明 |
|-----|------|
| `<T>` | 型パラメータ |
| `T extends U` | 型制約 |
| `keyof T` | オブジェクトのキーをUnion型で取得 |
| `T[K]` | インデックスアクセス型 |
| `Partial<T>` | 全プロパティをオプショナルに |
| `Required<T>` | 全プロパティを必須に |
| `Pick<T, K>` | 指定したプロパティのみ選択 |
| `Omit<T, K>` | 指定したプロパティを除外 |
| `Record<K, T>` | キーと値の型を指定 |
| `ReturnType<T>` | 関数の戻り値の型を取得 |

## 次のステップ

Day 2が完了したら、Day 3（非同期処理とPromise）に進みましょう！

```bash
cd ../day3-async
```
