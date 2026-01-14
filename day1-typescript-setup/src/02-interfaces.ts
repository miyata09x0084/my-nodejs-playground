/**
 * Day 1 - インターフェースと型エイリアス
 *
 * 実行: npm run interfaces
 */

console.log('=== インターフェースと型エイリアス ===\n');

// ========================================
// インターフェース（interface）
// ========================================
console.log('--- インターフェース ---');

// オブジェクトの形を定義
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;           // ?をつけるとオプショナル（省略可能）
  readonly createdAt: Date;  // readonlyは変更不可
}

const user1: User = {
  id: 1,
  name: 'Alice',
  email: 'alice@example.com',
  createdAt: new Date(),
};

const user2: User = {
  id: 2,
  name: 'Bob',
  email: 'bob@example.com',
  age: 30,  // オプショナルなので省略可能
  createdAt: new Date(),
};

console.log('user1:', user1);
console.log('user2:', user2);

// readonlyプロパティは変更できない
// user1.createdAt = new Date();  // Error!

// ========================================
// 型エイリアス（type）
// ========================================
console.log('\n--- 型エイリアス ---');

// 型に名前をつける
type ID = string | number;
type Status = 'pending' | 'approved' | 'rejected';

const userId: ID = 'user_123';
const orderId: ID = 456;
const orderStatus: Status = 'approved';

console.log(`userId: ${userId}, orderId: ${orderId}, status: ${orderStatus}`);

// オブジェクト型も定義できる
type Product = {
  id: number;
  name: string;
  price: number;
};

const product: Product = {
  id: 1,
  name: 'Laptop',
  price: 999,
};
console.log('product:', product);

// ========================================
// interface vs type
// ========================================
console.log('\n--- interface vs type ---');

// interface: 拡張（extends）が可能
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

const dog: Dog = {
  name: 'Buddy',
  breed: 'Golden Retriever',
};
console.log('Dog (interface extends):', dog);

// type: 交差型（&）で結合
type AnimalType = {
  name: string;
};

type CatType = AnimalType & {
  color: string;
};

const cat: CatType = {
  name: 'Whiskers',
  color: 'orange',
};
console.log('Cat (type intersection):', cat);

// ========================================
// ユーティリティ型
// ========================================
console.log('\n--- ユーティリティ型 ---');

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  description: string;
}

// Partial<T>: すべてのプロパティをオプショナルに
type PartialTodo = Partial<Todo>;
const partialTodo: PartialTodo = { title: 'Learn TypeScript' };
console.log('Partial:', partialTodo);

// Required<T>: すべてのプロパティを必須に
// type RequiredTodo = Required<PartialTodo>;

// Pick<T, K>: 特定のプロパティだけを選択
type TodoPreview = Pick<Todo, 'id' | 'title'>;
const todoPreview: TodoPreview = { id: 1, title: 'Learn TypeScript' };
console.log('Pick:', todoPreview);

// Omit<T, K>: 特定のプロパティを除外
type TodoWithoutDescription = Omit<Todo, 'description'>;
const todoWithoutDesc: TodoWithoutDescription = {
  id: 1,
  title: 'Learn TypeScript',
  completed: false,
};
console.log('Omit:', todoWithoutDesc);

// Readonly<T>: すべてのプロパティをreadonlyに
type ReadonlyTodo = Readonly<Todo>;
const readonlyTodo: ReadonlyTodo = {
  id: 1,
  title: 'Learn TypeScript',
  completed: false,
  description: 'Study TypeScript basics',
};
// readonlyTodo.completed = true;  // Error!
console.log('Readonly:', readonlyTodo);

// Record<K, T>: キーと値の型を指定した辞書型
type UserRoles = Record<string, string[]>;
const roles: UserRoles = {
  admin: ['read', 'write', 'delete'],
  user: ['read'],
  guest: [],
};
console.log('Record:', roles);

// ========================================
// 実践例: APIレスポンスの型定義
// ========================================
console.log('\n--- 実践例: APIレスポンス ---');

// APIレスポンスの型
interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

// ユーザー一覧のレスポンス
interface UserListResponse {
  users: User[];
  total: number;
  page: number;
}

const response: ApiResponse<UserListResponse> = {
  success: true,
  data: {
    users: [user1, user2],
    total: 2,
    page: 1,
  },
};

console.log('API Response:', JSON.stringify(response, null, 2));

console.log('\n--- 実行完了 ---');
