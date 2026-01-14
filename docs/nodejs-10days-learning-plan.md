# Node.js 10日間マスタープラン（TypeScript + Express版）

公式ドキュメント（https://nodejs.org/ja/learn）に基づいた学習カリキュラム
**Web API開発**に重点を置き、**TypeScript**と**Express.js**を使用

---

## 前提条件
- ターミナル/コマンドラインの基本操作ができること
- 1日2-3時間の学習時間

---

## Day 0: JavaScript基本構文おさらい

### 学習トピック
1. **変数と定数**
   ```javascript
   // var は使わない（スコープの問題があるため）
   let count = 0;        // 再代入可能
   const name = 'Alice'; // 再代入不可（定数）
   ```

2. **データ型**
   ```javascript
   // プリミティブ型
   const str = 'Hello';           // 文字列
   const num = 42;                // 数値
   const bool = true;             // 真偽値
   const nothing = null;          // null
   const notDefined = undefined;  // undefined

   // 参照型
   const arr = [1, 2, 3];                    // 配列
   const obj = { name: 'Bob', age: 25 };    // オブジェクト
   ```

3. **関数の書き方**
   ```javascript
   // 関数宣言
   function greet(name) {
     return `Hello, ${name}!`;
   }

   // アロー関数（推奨）
   const greet = (name) => {
     return `Hello, ${name}!`;
   };

   // 省略形（1行の場合）
   const greet = (name) => `Hello, ${name}!`;
   ```

4. **テンプレートリテラル**
   ```javascript
   const name = 'Alice';
   const age = 30;

   // バッククォート（`）を使用
   const message = `${name}は${age}歳です`;

   // 複数行もOK
   const html = `
     <div>
       <p>${message}</p>
     </div>
   `;
   ```

5. **配列操作**
   ```javascript
   const numbers = [1, 2, 3, 4, 5];

   // map: 各要素を変換
   const doubled = numbers.map(n => n * 2);  // [2, 4, 6, 8, 10]

   // filter: 条件に合う要素だけ抽出
   const evens = numbers.filter(n => n % 2 === 0);  // [2, 4]

   // find: 条件に合う最初の要素
   const found = numbers.find(n => n > 3);  // 4

   // reduce: 集約
   const sum = numbers.reduce((acc, n) => acc + n, 0);  // 15

   // forEach: 繰り返し（戻り値なし）
   numbers.forEach(n => console.log(n));
   ```

6. **オブジェクト操作**
   ```javascript
   const user = { name: 'Alice', age: 30, city: 'Tokyo' };

   // プロパティアクセス
   console.log(user.name);      // Alice
   console.log(user['age']);    // 30

   // 分割代入（デストラクチャリング）
   const { name, age } = user;
   console.log(name);  // Alice

   // スプレッド構文
   const updatedUser = { ...user, age: 31 };  // ageだけ更新
   ```

7. **条件分岐**
   ```javascript
   // if文
   if (age >= 20) {
     console.log('成人');
   } else if (age >= 13) {
     console.log('ティーン');
   } else {
     console.log('子供');
   }

   // 三項演算子
   const status = age >= 20 ? '成人' : '未成年';

   // Optional chaining（?.）
   const city = user?.address?.city;  // undefinedでもエラーにならない

   // Nullish coalescing（??）
   const displayName = user.nickname ?? user.name;  // nullかundefinedの時だけ右辺
   ```

8. **ループ**
   ```javascript
   // for...of（配列の要素を順番に）
   for (const item of items) {
     console.log(item);
   }

   // for...in（オブジェクトのキーを順番に）
   for (const key in user) {
     console.log(`${key}: ${user[key]}`);
   }

   // 通常のfor
   for (let i = 0; i < 10; i++) {
     console.log(i);
   }
   ```

9. **クラス**
   ```javascript
   class User {
     constructor(name, email) {
       this.name = name;
       this.email = email;
     }

     greet() {
       return `Hello, I'm ${this.name}`;
     }

     static createGuest() {
       return new User('Guest', 'guest@example.com');
     }
   }

   const user = new User('Alice', 'alice@example.com');
   console.log(user.greet());
   ```

10. **モジュール（import/export）**
    ```javascript
    // utils.js - エクスポート
    export const add = (a, b) => a + b;
    export const multiply = (a, b) => a * b;
    export default function greet(name) {
      return `Hello, ${name}`;
    }

    // main.js - インポート
    import greet, { add, multiply } from './utils.js';
    ```

### 実践課題
```javascript
// 以下のコードを理解して実行してみよう
const users = [
  { id: 1, name: 'Alice', age: 25, active: true },
  { id: 2, name: 'Bob', age: 30, active: false },
  { id: 3, name: 'Charlie', age: 35, active: true },
];

// 1. アクティブユーザーだけ抽出
const activeUsers = users.filter(user => user.active);

// 2. 名前だけの配列に変換
const names = users.map(user => user.name);

// 3. 平均年齢を計算
const avgAge = users.reduce((sum, user) => sum + user.age, 0) / users.length;

// 4. 特定のユーザーを検索
const bob = users.find(user => user.name === 'Bob');

// 5. オブジェクトを更新（イミュータブルに）
const updatedUsers = users.map(user =>
  user.id === 2 ? { ...user, active: true } : user
);

console.log({ activeUsers, names, avgAge, bob, updatedUsers });
```

### 学習時間目安：2-3時間

---

## Day 1: Node.js + TypeScript環境構築

### 学習トピック
1. **Node.jsとは何か**
   - https://nodejs.org/ja/learn/getting-started/introduction-to-nodejs
   - サーバーサイドJavaScriptランタイムの概念
   - ブラウザJSとの違い

2. **環境構築**
   - Node.jsのインストール（推奨：LTS版）
   - バージョン確認：`node -v`, `npm -v`
   - VSCode + 拡張機能（ESLint, Prettier, TypeScript）

3. **TypeScriptプロジェクトのセットアップ**
   - https://nodejs.org/ja/learn/typescript/introduction
   - `npm install -D typescript @types/node ts-node`
   - `tsconfig.json` の作成と設定

### 実践課題
```bash
mkdir node-api-practice && cd node-api-practice
npm init -y
npm install -D typescript @types/node ts-node
npx tsc --init
```

```typescript
// src/hello.ts
const greeting: string = 'Hello, Node.js with TypeScript!';
console.log(greeting);
console.log(`Node.js version: ${process.version}`);
console.log(`Platform: ${process.platform}`);
```

### 学習時間目安：2-3時間

---

## Day 2: TypeScript基礎とnpm

### 学習トピック
1. **TypeScriptの型システム**
   - https://nodejs.org/ja/learn/typescript/introduction
   - 基本型（string, number, boolean, array）
   - インターフェースと型エイリアス
   - ジェネリクスの基礎

2. **npmの基礎**
   - https://nodejs.org/ja/learn/getting-started/an-introduction-to-the-npm-package-manager
   - `package.json` の構造理解
   - `dependencies` vs `devDependencies`
   - npm scripts の活用

3. **プロジェクト構成**
   - `src/` ディレクトリ構成
   - ビルドスクリプトの設定

### 実践課題
```typescript
// src/types.ts
interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

type CreateUserInput = Omit<User, 'id' | 'createdAt'>;

// src/users.ts
const users: User[] = [];

function createUser(input: CreateUserInput): User {
  const user: User = {
    id: users.length + 1,
    ...input,
    createdAt: new Date(),
  };
  users.push(user);
  return user;
}
```

### 学習時間目安：2-3時間

---

## Day 3: 非同期処理とPromise

### 学習トピック
1. **JavaScriptの非同期プログラミング**
   - https://nodejs.org/ja/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks
   - 同期 vs 非同期
   - コールバック関数

2. **イベントループ**
   - https://nodejs.org/ja/learn/asynchronous-work/event-loop-timers-and-nexttick
   - Node.jsの実行モデル
   - なぜ非同期が重要か（Web APIのパフォーマンス）

3. **Promiseの理解**
   - https://nodejs.org/ja/learn/asynchronous-work/understanding-javascript-promises
   - Promise の状態（pending, fulfilled, rejected）
   - `.then()`, `.catch()`, `.finally()`

### 実践課題
```typescript
// src/async-demo.ts
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchUserData(id: number): Promise<User | null> {
  console.log(`Fetching user ${id}...`);
  await delay(1000); // API呼び出しをシミュレート
  return { id, name: 'Test User', email: 'test@example.com', createdAt: new Date() };
}

// 並列実行
async function fetchMultipleUsers(ids: number[]): Promise<User[]> {
  const promises = ids.map((id) => fetchUserData(id));
  return Promise.all(promises);
}
```

### 学習時間目安：2-3時間

---

## Day 4: async/awaitとエラーハンドリング

### 学習トピック
1. **async/await**
   - https://nodejs.org/ja/learn/asynchronous-work/modern-asynchronous-javascript-with-async-and-await
   - 非同期コードを同期的に書く
   - TypeScriptでの型付け

2. **エラーハンドリング**
   - try/catch パターン
   - カスタムエラークラス
   - APIでのエラーレスポンス設計

3. **環境変数**
   - https://nodejs.org/ja/learn/command-line/how-to-read-environment-variables-from-nodejs
   - `process.env` の型安全な使い方
   - dotenvパッケージの活用

### 実践課題
```typescript
// src/errors.ts
class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, `${resource} not found`);
    this.name = 'NotFoundError';
  }
}

class ValidationError extends AppError {
  constructor(message: string) {
    super(400, message);
    this.name = 'ValidationError';
  }
}

// src/config.ts
import dotenv from 'dotenv';
dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  databaseUrl: string;
}

export const config: Config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || '',
};
```

### 学習時間目安：2-3時間

---

## Day 5: HTTPの基礎とExpressセットアップ

### 学習トピック
1. **HTTPトランザクションの構造**
   - https://nodejs.org/ja/learn/modules/anatomy-of-an-http-transaction
   - リクエスト/レスポンスの構造
   - HTTPメソッド（GET, POST, PUT, DELETE）
   - ステータスコード

2. **Express.jsの導入**
   - `npm install express @types/express`
   - ルーティングの基礎
   - ミドルウェアの概念

3. **最初のExpressサーバー**
   - 基本的なエンドポイント作成
   - JSONレスポンス

### 実践課題
```typescript
// src/app.ts
import express, { Application, Request, Response, NextFunction } from 'express';

const app: Application = express();

// ミドルウェア
app.use(express.json());

// ルート
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/hello', (req: Request, res: Response) => {
  const name = req.query.name || 'World';
  res.json({ message: `Hello, ${name}!` });
});

// エラーハンドリング
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

### 学習時間目安：2-3時間

---

## Day 6: Express ルーティングとミドルウェア

### 学習トピック
1. **ルーティングの整理**
   - Router を使ったモジュール分割
   - パスパラメータ（`:id`）
   - クエリパラメータ

2. **ミドルウェアの深掘り**
   - リクエストログ
   - 認証ミドルウェア
   - バリデーション

3. **ファイルシステム操作**
   - https://nodejs.org/ja/learn/manipulating-files/reading-files-with-nodejs
   - 設定ファイルの読み込み
   - ログファイルの書き込み

### 実践課題
```typescript
// src/routes/users.ts
import { Router, Request, Response } from 'express';

const router = Router();

interface User {
  id: number;
  name: string;
  email: string;
}

let users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

// GET /api/users
router.get('/', (req: Request, res: Response) => {
  res.json(users);
});

// GET /api/users/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

// POST /api/users
router.post('/', (req: Request, res: Response) => {
  const { name, email } = req.body;
  const newUser: User = {
    id: users.length + 1,
    name,
    email,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

export default router;

// src/middleware/logger.ts
import { Request, Response, NextFunction } from 'express';

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} ${res.statusCode} - ${duration}ms`);
  });
  next();
}
```

### 学習時間目安：2-3時間

---

## Day 7: バリデーションとCRUD操作

### 学習トピック
1. **入力バリデーション**
   - Zod または class-validator の導入
   - リクエストボディの検証
   - 型安全なバリデーション

2. **CRUD操作の実装**
   - Create（POST）, Read（GET）, Update（PUT/PATCH）, Delete（DELETE）
   - RESTful API設計原則

3. **外部API呼び出し**
   - https://nodejs.org/ja/learn/getting-started/fetch
   - `fetch` APIでの外部API呼び出し

### 実践課題
```typescript
// src/schemas/user.schema.ts
import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email format'),
  age: z.number().int().min(0).max(150).optional(),
});

export const updateUserSchema = createUserSchema.partial();

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

// src/middleware/validate.ts
import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

export function validate(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: result.error.errors,
      });
    }
    req.body = result.data;
    next();
  };
}

// routes/users.ts - PUT endpoint
router.put('/:id', validate(updateUserSchema), (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  users[index] = { ...users[index], ...req.body };
  res.json(users[index]);
});
```

### 学習時間目安：2-3時間

---

## Day 8: テストの書き方

### 学習トピック
1. **Node.jsテストランナー**
   - https://nodejs.org/ja/learn/test-runner/introduction
   - 組み込みテストランナーの使用
   - `node --test` での実行

2. **APIテスト**
   - supertest を使ったHTTPテスト
   - テストの構造（Arrange, Act, Assert）

3. **デバッグとプロファイリング**
   - https://nodejs.org/ja/learn/getting-started/debugging
   - VSCodeでのデバッグ設定
   - `node --inspect`

### 実践課題
```typescript
// src/__tests__/users.test.ts
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import app from '../app';

describe('Users API', () => {
  describe('GET /api/users', () => {
    it('should return all users', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect('Content-Type', /json/)
        .expect(200);

      assert.ok(Array.isArray(response.body));
    });
  });

  describe('POST /api/users', () => {
    it('should create a new user', async () => {
      const newUser = { name: 'Test User', email: 'test@example.com' };

      const response = await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(201);

      assert.strictEqual(response.body.name, newUser.name);
      assert.strictEqual(response.body.email, newUser.email);
      assert.ok(response.body.id);
    });

    it('should return 400 for invalid input', async () => {
      const invalidUser = { name: '', email: 'invalid-email' };

      await request(app)
        .post('/api/users')
        .send(invalidUser)
        .expect(400);
    });
  });
});
```

### 学習時間目安：2-3時間

---

## Day 9: セキュリティとベストプラクティス

### 学習トピック
1. **セキュリティベストプラクティス**
   - https://nodejs.org/ja/learn/getting-started/security-best-practices
   - 入力のサニタイズ
   - SQLインジェクション/XSS対策
   - `helmet` パッケージ

2. **認証の基礎**
   - JWTトークンの概念
   - 認証ミドルウェアの実装

3. **依存関係の管理**
   - `npm audit` でセキュリティチェック
   - パッケージの更新

### 実践課題
```typescript
// src/middleware/auth.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface JwtPayload {
  userId: number;
  email: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.slice(7);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// src/app.ts - セキュリティ設定
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

app.use(helmet());
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15分
  max: 100, // 最大100リクエスト
}));
```

### 学習時間目安：2-3時間

---

## Day 10: 総合プロジェクト - Todo API完成

### 学習トピック
1. **本番環境の考慮事項**
   - https://nodejs.org/ja/learn/getting-started/nodejs-the-difference-between-development-and-production
   - 環境変数の管理
   - エラーログ

2. **プロジェクト構成の整理**
   - ディレクトリ構造のベストプラクティス
   - コードの分離（Controller, Service, Repository）

3. **API ドキュメント**
   - 基本的なAPIドキュメントの書き方

### 最終課題: Todo REST API（TypeScript + Express）
```
プロジェクト構成:
todo-api/
├── src/
│   ├── app.ts              # Express設定
│   ├── server.ts           # サーバー起動
│   ├── config/
│   │   └── index.ts        # 環境変数
│   ├── middleware/
│   │   ├── auth.ts         # 認証
│   │   ├── validate.ts     # バリデーション
│   │   └── errorHandler.ts # エラー処理
│   ├── routes/
│   │   ├── index.ts        # ルート集約
│   │   ├── auth.routes.ts  # 認証ルート
│   │   └── todos.routes.ts # Todoルート
│   ├── schemas/
│   │   └── todo.schema.ts  # Zodスキーマ
│   ├── types/
│   │   └── index.ts        # 型定義
│   └── __tests__/
│       └── todos.test.ts   # テスト
├── package.json
├── tsconfig.json
└── .env
```

```typescript
// src/routes/todos.routes.ts
import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate';
import { authenticate } from '../middleware/auth';

const router = Router();

const todoSchema = z.object({
  title: z.string().min(1).max(200),
  completed: z.boolean().optional().default(false),
});

interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

let todos: Todo[] = [];
let nextId = 1;

// 認証が必要なルート
router.use(authenticate);

// GET /api/todos - 自分のTodoのみ取得
router.get('/', (req: Request, res: Response) => {
  const userTodos = todos.filter((t) => t.userId === req.user!.userId);
  res.json(userTodos);
});

// POST /api/todos
router.post('/', validate(todoSchema), (req: Request, res: Response) => {
  const todo: Todo = {
    id: nextId++,
    userId: req.user!.userId,
    title: req.body.title,
    completed: req.body.completed,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  todos.push(todo);
  res.status(201).json(todo);
});

// PUT /api/todos/:id
router.put('/:id', validate(todoSchema.partial()), (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const index = todos.findIndex((t) => t.id === id && t.userId === req.user!.userId);

  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todos[index] = {
    ...todos[index],
    ...req.body,
    updatedAt: new Date(),
  };
  res.json(todos[index]);
});

// DELETE /api/todos/:id
router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const index = todos.findIndex((t) => t.id === id && t.userId === req.user!.userId);

  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todos.splice(index, 1);
  res.status(204).send();
});

export default router;
```

### 学習時間目安：3-4時間

---

## 学習のコツ

### 毎日のルーティン
1. **理論学習（30%）**: 公式ドキュメントを読む
2. **写経（30%）**: サンプルコードを手で入力して動かす
3. **実践（40%）**: 自分でアレンジして課題を解く

### 推奨ツール
- **エディタ**: VSCode + ESLint + Prettier + TypeScript拡張
- **バージョン管理**: nvm（Node Version Manager）
- **HTTP確認**: curl, Postman, または Thunder Client（VSCode拡張）
- **TypeScript**: ts-node（開発時）、tsc（ビルド時）

### インストールするnpmパッケージ（全体）
```bash
# 本番依存
npm install express zod dotenv jsonwebtoken helmet express-rate-limit

# 開発依存
npm install -D typescript @types/node @types/express ts-node
npm install -D @types/jsonwebtoken supertest @types/supertest
npm install -D eslint prettier
```

### つまずいた時
- Node.js公式ドキュメント（https://nodejs.org/docs/）
- Express公式ドキュメント（https://expressjs.com/）
- TypeScript Handbook（https://www.typescriptlang.org/docs/）
- MDN Web Docs
- Stack Overflow

---

## 10日後の到達目標

- [ ] Node.jsの基本概念（イベント駆動、ノンブロッキングI/O）を説明できる
- [ ] TypeScriptで型安全なコードが書ける
- [ ] npm でパッケージ管理ができる
- [ ] async/await を使った非同期処理が書ける
- [ ] Express.jsでREST APIを構築できる
- [ ] ルーティングとミドルウェアを適切に設計できる
- [ ] Zodでリクエストバリデーションができる
- [ ] 基本的なAPIテストを書ける
- [ ] JWT認証を実装できる
- [ ] セキュリティの基本を理解している（helmet, rate-limit等）

---

## 参考リンク集

### 公式ドキュメント
- Node.js Learn: https://nodejs.org/ja/learn
- Express.js: https://expressjs.com/
- TypeScript: https://www.typescriptlang.org/docs/
- Zod: https://zod.dev/

### 各日の主要リンク
| Day | 公式ドキュメント |
|-----|-----------------|
| 1 | https://nodejs.org/ja/learn/getting-started/introduction-to-nodejs |
| 1-2 | https://nodejs.org/ja/learn/typescript/introduction |
| 2 | https://nodejs.org/ja/learn/getting-started/an-introduction-to-the-npm-package-manager |
| 3 | https://nodejs.org/ja/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks |
| 4 | https://nodejs.org/ja/learn/asynchronous-work/modern-asynchronous-javascript-with-async-and-await |
| 5-6 | https://nodejs.org/ja/learn/modules/anatomy-of-an-http-transaction |
| 8 | https://nodejs.org/ja/learn/test-runner/introduction |
| 9 | https://nodejs.org/ja/learn/getting-started/security-best-practices |
| 10 | https://nodejs.org/ja/learn/getting-started/nodejs-the-difference-between-development-and-production |
