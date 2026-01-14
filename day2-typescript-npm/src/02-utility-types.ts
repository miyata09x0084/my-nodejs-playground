/**
 * Day 2 - ユーティリティ型
 *
 * TypeScriptには便利な組み込みユーティリティ型があります
 * これらを使いこなすと、型定義がとてもシンプルになります
 *
 * 実行: npm run utility
 */

console.log('=== ユーティリティ型 ===\n');

// 基準となる型
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  isAdmin: boolean;
  createdAt: Date;
}

// ========================================
// 1. Partial<T> - 全てオプショナルに
// ========================================
console.log('--- 1. Partial<T> ---');

// 更新時に一部のフィールドだけ変更したい場合に便利
type UpdateUser = Partial<User>;

function updateUser(id: number, updates: Partial<User>): void {
  console.log(`  Updating user ${id} with:`, updates);
}

updateUser(1, { name: 'New Name' });
updateUser(2, { email: 'new@example.com', age: 31 });

// ========================================
// 2. Required<T> - 全て必須に
// ========================================
console.log('\n--- 2. Required<T> ---');

interface Config {
  host?: string;
  port?: number;
  debug?: boolean;
}

// 全てのオプショナルを必須に
type RequiredConfig = Required<Config>;

const config: RequiredConfig = {
  host: 'localhost',
  port: 3000,
  debug: true,
};

console.log('  Required config:', config);

// ========================================
// 3. Readonly<T> - 全て読み取り専用に
// ========================================
console.log('\n--- 3. Readonly<T> ---');

type ImmutableUser = Readonly<User>;

const immutableUser: ImmutableUser = {
  id: 1,
  name: 'Alice',
  email: 'alice@example.com',
  age: 30,
  isAdmin: false,
  createdAt: new Date(),
};

// 以下はエラー
// immutableUser.name = 'Bob';  // Error!

console.log('  Immutable user:', immutableUser.name);

// ========================================
// 4. Pick<T, K> - 特定のプロパティだけ選択
// ========================================
console.log('\n--- 4. Pick<T, K> ---');

// 必要なプロパティだけ抽出
type UserPreview = Pick<User, 'id' | 'name'>;
type UserCredentials = Pick<User, 'email' | 'id'>;

const preview: UserPreview = { id: 1, name: 'Alice' };
const credentials: UserCredentials = { id: 1, email: 'alice@example.com' };

console.log('  UserPreview:', preview);
console.log('  UserCredentials:', credentials);

// ========================================
// 5. Omit<T, K> - 特定のプロパティを除外
// ========================================
console.log('\n--- 5. Omit<T, K> ---');

// 作成時にはID不要、という場合に便利
type CreateUserInput = Omit<User, 'id' | 'createdAt'>;

const newUser: CreateUserInput = {
  name: 'Bob',
  email: 'bob@example.com',
  age: 25,
  isAdmin: false,
};

console.log('  CreateUserInput:', newUser);

// ========================================
// 6. Record<K, T> - キーと値の型を指定
// ========================================
console.log('\n--- 6. Record<K, T> ---');

// 文字列キーで User を格納する辞書
type UserMap = Record<string, User>;

const users: UserMap = {
  user1: { id: 1, name: 'Alice', email: 'a@example.com', age: 30, isAdmin: true, createdAt: new Date() },
  user2: { id: 2, name: 'Bob', email: 'b@example.com', age: 25, isAdmin: false, createdAt: new Date() },
};

console.log('  UserMap keys:', Object.keys(users));

// 特定のキーのみ許可
type Role = 'admin' | 'user' | 'guest';
type Permissions = Record<Role, string[]>;

const permissions: Permissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read'],
};

console.log('  Permissions:', permissions);

// ========================================
// 7. Exclude<T, U> - 除外
// ========================================
console.log('\n--- 7. Exclude<T, U> ---');

type AllStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

// 'cancelled' を除外
type ActiveStatus = Exclude<AllStatus, 'cancelled'>;
// Result: 'pending' | 'approved' | 'rejected'

const status: ActiveStatus = 'pending';  // OK
// const cancelled: ActiveStatus = 'cancelled';  // Error!

console.log('  ActiveStatus:', status);

// ========================================
// 8. Extract<T, U> - 抽出
// ========================================
console.log('\n--- 8. Extract<T, U> ---');

type MixedType = string | number | boolean | null;

// 文字列と数値だけ抽出
type StringOrNumber = Extract<MixedType, string | number>;

const value: StringOrNumber = 'hello';  // OK
// const bool: StringOrNumber = true;  // Error!

console.log('  StringOrNumber:', value);

// ========================================
// 9. NonNullable<T> - null/undefined を除外
// ========================================
console.log('\n--- 9. NonNullable<T> ---');

type MaybeString = string | null | undefined;

// null と undefined を除外
type DefinitelyString = NonNullable<MaybeString>;

const definite: DefinitelyString = 'hello';  // OK
// const nullable: DefinitelyString = null;  // Error!

console.log('  DefinitelyString:', definite);

// ========================================
// 10. ReturnType<T> - 関数の戻り値の型を取得
// ========================================
console.log('\n--- 10. ReturnType<T> ---');

function createUser(name: string, email: string): User {
  return {
    id: Date.now(),
    name,
    email,
    age: 0,
    isAdmin: false,
    createdAt: new Date(),
  };
}

// 関数の戻り値の型を取得
type CreateUserReturn = ReturnType<typeof createUser>;
// Result: User

const user: CreateUserReturn = createUser('Charlie', 'charlie@example.com');
console.log('  Created user:', user.name);

// ========================================
// 11. Parameters<T> - 関数の引数の型を取得
// ========================================
console.log('\n--- 11. Parameters<T> ---');

function sendEmail(to: string, subject: string, body: string): void {
  console.log(`  Sending email to ${to}: ${subject}`);
}

// 関数の引数の型をタプルとして取得
type SendEmailParams = Parameters<typeof sendEmail>;
// Result: [to: string, subject: string, body: string]

const emailArgs: SendEmailParams = ['test@example.com', 'Hello', 'Body text'];
sendEmail(...emailArgs);

// ========================================
// 12. 実践例: フォームの型定義
// ========================================
console.log('\n--- 12. 実践例: フォームの型定義 ---');

// 元のモデル
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

// フォームで使う型を派生させる
type ProductFormValues = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
type ProductFormErrors = Partial<Record<keyof ProductFormValues, string>>;
type ProductFormTouched = Partial<Record<keyof ProductFormValues, boolean>>;

// フォームの状態
interface FormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean;
}

const productForm: FormState<ProductFormValues> = {
  values: {
    name: '',
    price: 0,
    stock: 0,
    description: '',
  },
  errors: {
    name: 'Name is required',
  },
  touched: {
    name: true,
  },
  isSubmitting: false,
};

console.log('  Form state:', productForm);

// ========================================
// 13. 組み合わせ例
// ========================================
console.log('\n--- 13. 組み合わせ例 ---');

// API リクエスト/レスポンスの型を派生
interface Article {
  id: number;
  title: string;
  content: string;
  authorId: number;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

// 作成用: id と日付フィールドを除外
type CreateArticleInput = Omit<Article, 'id' | 'publishedAt' | 'createdAt' | 'updatedAt'>;

// 更新用: id以外を全てオプショナルに
type UpdateArticleInput = Partial<Omit<Article, 'id' | 'createdAt' | 'updatedAt'>>;

// 一覧表示用: 一部のフィールドのみ
type ArticleListItem = Pick<Article, 'id' | 'title' | 'publishedAt'>;

// 全て読み取り専用
type ReadonlyArticle = Readonly<Article>;

const createInput: CreateArticleInput = {
  title: 'Hello World',
  content: 'This is my first article',
  authorId: 1,
};

const updateInput: UpdateArticleInput = {
  title: 'Updated Title',
};

const listItem: ArticleListItem = {
  id: 1,
  title: 'Hello World',
  publishedAt: new Date(),
};

console.log('  CreateArticleInput:', createInput);
console.log('  UpdateArticleInput:', updateInput);
console.log('  ArticleListItem:', listItem);

console.log('\n--- 実行完了 ---');
