/**
 * Day 2 - ジェネリクス深掘り
 *
 * ジェネリクスを使うと、型を「パラメータ」として扱えます
 * 再利用可能で型安全なコードを書くための重要な機能です
 *
 * 実行: npm run generics
 */

console.log('=== ジェネリクス深掘り ===\n');

// ========================================
// 1. 基本的なジェネリック関数
// ========================================
console.log('--- 1. 基本的なジェネリック関数 ---');

// T は型パラメータ（Type Parameter）
// 呼び出し時に具体的な型が決まる
function identity<T>(value: T): T {
  return value;
}

// 明示的に型を指定
const str = identity<string>('hello');
const num = identity<number>(42);

// 型推論で省略も可能
const inferred = identity('world');

console.log(`identity<string>('hello'): ${str}`);
console.log(`identity<number>(42): ${num}`);
console.log(`identity('world'): ${inferred}`);

// ========================================
// 2. 複数の型パラメータ
// ========================================
console.log('\n--- 2. 複数の型パラメータ ---');

function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const result1 = pair('name', 42);
const result2 = pair(true, { id: 1 });

console.log(`pair('name', 42):`, result1);
console.log(`pair(true, { id: 1 }):`, result2);

// キーと値のマップを作る
function toMap<K extends string | number, V>(key: K, value: V): Map<K, V> {
  const map = new Map<K, V>();
  map.set(key, value);
  return map;
}

const userMap = toMap('user1', { name: 'Alice' });
console.log(`toMap result:`, userMap);

// ========================================
// 3. ジェネリック制約（extends）
// ========================================
console.log('\n--- 3. ジェネリック制約 ---');

// T は { length: number } を持つ型に制限
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(value: T): T {
  console.log(`  Length: ${value.length}`);
  return value;
}

logLength('hello');         // 文字列
logLength([1, 2, 3]);       // 配列
logLength({ length: 10, name: 'test' }); // オブジェクト

// ========================================
// 4. keyof と インデックスアクセス型
// ========================================
console.log('\n--- 4. keyof と インデックスアクセス型 ---');

interface Person {
  name: string;
  age: number;
  email: string;
}

// K は Person のキーのいずれか
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person: Person = { name: 'Alice', age: 30, email: 'alice@example.com' };

const name = getProperty(person, 'name');     // string
const age = getProperty(person, 'age');       // number
// const invalid = getProperty(person, 'foo'); // Error!

console.log(`name: ${name}, age: ${age}`);

// ========================================
// 5. ジェネリッククラス
// ========================================
console.log('\n--- 5. ジェネリッククラス ---');

class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.push(3);

console.log('Number Stack:');
console.log(`  peek: ${numberStack.peek()}`);
console.log(`  pop: ${numberStack.pop()}`);
console.log(`  size: ${numberStack.size()}`);

const stringStack = new Stack<string>();
stringStack.push('a');
stringStack.push('b');
console.log('String Stack peek:', stringStack.peek());

// ========================================
// 6. ジェネリックインターフェース
// ========================================
console.log('\n--- 6. ジェネリックインターフェース ---');

// APIレスポンスの汎用型
interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  timestamp: Date;
}

// ページネーション対応のレスポンス
interface PaginatedResponse<T> extends ApiResponse<T[]> {
  page: number;
  totalPages: number;
  totalItems: number;
}

interface User {
  id: number;
  name: string;
}

// 型パラメータを具体化
const userResponse: ApiResponse<User> = {
  success: true,
  data: { id: 1, name: 'Alice' },
  timestamp: new Date(),
};

const usersResponse: PaginatedResponse<User> = {
  success: true,
  data: [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ],
  timestamp: new Date(),
  page: 1,
  totalPages: 5,
  totalItems: 50,
};

console.log('User Response:', userResponse);
console.log('Paginated Response:', usersResponse);

// ========================================
// 7. 条件型（Conditional Types）
// ========================================
console.log('\n--- 7. 条件型 ---');

// T が string なら 'yes'、そうでなければ 'no'
type IsString<T> = T extends string ? 'yes' : 'no';

type Test1 = IsString<string>;     // 'yes'
type Test2 = IsString<number>;     // 'no'
type Test3 = IsString<'hello'>;    // 'yes'

// 配列の要素型を取得
type ElementType<T> = T extends (infer E)[] ? E : T;

type NumArray = ElementType<number[]>;   // number
type StrArray = ElementType<string[]>;   // string
type NotArray = ElementType<boolean>;    // boolean

console.log('条件型は主にコンパイル時に型を変換するために使用します');

// ========================================
// 8. マップ型（Mapped Types）
// ========================================
console.log('\n--- 8. マップ型 ---');

// 全てのプロパティをオプショナルに
type MyPartial<T> = {
  [P in keyof T]?: T[P];
};

// 全てのプロパティを読み取り専用に
type MyReadonly<T> = {
  readonly [P in keyof T]: T[P];
};

// 全てのプロパティを nullable に
type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

interface Todo {
  title: string;
  completed: boolean;
}

type PartialTodo = MyPartial<Todo>;
type ReadonlyTodo = MyReadonly<Todo>;
type NullableTodo = Nullable<Todo>;

const partialTodo: PartialTodo = { title: 'Learn' };
const readonlyTodo: ReadonlyTodo = { title: 'Learn', completed: false };
// readonlyTodo.completed = true;  // Error!

const nullableTodo: NullableTodo = { title: null, completed: true };

console.log('PartialTodo:', partialTodo);
console.log('ReadonlyTodo:', readonlyTodo);
console.log('NullableTodo:', nullableTodo);

// ========================================
// 9. 実践例: 型安全なイベントシステム
// ========================================
console.log('\n--- 9. 実践例: 型安全なイベントシステム ---');

// イベントの型定義
interface EventMap {
  userCreated: { userId: number; name: string };
  userDeleted: { userId: number };
  orderPlaced: { orderId: number; amount: number };
}

// 型安全なイベントエミッター
class TypedEventEmitter<T extends Record<string, unknown>> {
  private listeners: {
    [K in keyof T]?: Array<(data: T[K]) => void>;
  } = {};

  on<K extends keyof T>(event: K, listener: (data: T[K]) => void): void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event]!.push(listener);
  }

  emit<K extends keyof T>(event: K, data: T[K]): void {
    const eventListeners = this.listeners[event];
    if (eventListeners) {
      eventListeners.forEach((listener) => listener(data));
    }
  }
}

const emitter = new TypedEventEmitter<EventMap>();

// 型安全にイベントをリッスン
emitter.on('userCreated', (data) => {
  // data は { userId: number; name: string } と推論される
  console.log(`  User created: ${data.name} (ID: ${data.userId})`);
});

emitter.on('orderPlaced', (data) => {
  // data は { orderId: number; amount: number } と推論される
  console.log(`  Order placed: ${data.orderId}, amount: ${data.amount}`);
});

// 型安全にイベントを発行
emitter.emit('userCreated', { userId: 1, name: 'Alice' });
emitter.emit('orderPlaced', { orderId: 100, amount: 5000 });

// 以下はコンパイルエラー
// emitter.emit('userCreated', { userId: 1 });  // name が足りない
// emitter.emit('unknown', {});                  // イベント名が不正

console.log('\n--- 実行完了 ---');
