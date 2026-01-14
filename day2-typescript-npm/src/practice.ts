/**
 * Day 2 - 実践課題
 *
 * ジェネリクスとユーティリティ型を使った型安全なコード
 *
 * 実行: npm run practice
 */

console.log('=== Day 2 実践課題 ===\n');

// ========================================
// 課題: 型安全なリポジトリパターンの実装
// ========================================

// --- 1. 基本的な Entity 型 ---
interface Entity {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

// --- 2. User エンティティ ---
interface User extends Entity {
  name: string;
  email: string;
  age: number;
  role: 'admin' | 'user' | 'guest';
}

// --- 3. ジェネリックリポジトリ ---
// T は Entity を継承する型に制限
class Repository<T extends Entity> {
  private items: Map<number, T> = new Map();
  private nextId = 1;

  // 作成: id と日付は自動生成
  create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): T {
    const now = new Date();
    const entity = {
      ...data,
      id: this.nextId++,
      createdAt: now,
      updatedAt: now,
    } as T;
    this.items.set(entity.id, entity);
    return entity;
  }

  // 取得
  findById(id: number): T | undefined {
    return this.items.get(id);
  }

  // 全件取得
  findAll(): T[] {
    return Array.from(this.items.values());
  }

  // 条件検索
  findWhere(predicate: (item: T) => boolean): T[] {
    return this.findAll().filter(predicate);
  }

  // 更新: 一部フィールドのみ
  update(id: number, data: Partial<Omit<T, 'id' | 'createdAt' | 'updatedAt'>>): T | undefined {
    const existing = this.items.get(id);
    if (!existing) return undefined;

    const updated = {
      ...existing,
      ...data,
      updatedAt: new Date(),
    };
    this.items.set(id, updated);
    return updated;
  }

  // 削除
  delete(id: number): boolean {
    return this.items.delete(id);
  }

  // 件数
  count(): number {
    return this.items.size;
  }
}

// --- 4. User 専用のリポジトリ ---
class UserRepository extends Repository<User> {
  // 追加メソッド
  findByEmail(email: string): User | undefined {
    return this.findWhere((user) => user.email === email)[0];
  }

  findByRole(role: User['role']): User[] {
    return this.findWhere((user) => user.role === role);
  }

  findAdults(): User[] {
    return this.findWhere((user) => user.age >= 18);
  }
}

// --- 5. 使用例 ---
console.log('--- UserRepository の使用例 ---\n');

const userRepo = new UserRepository();

// ユーザー作成
console.log('1. ユーザーを作成:');
const alice = userRepo.create({
  name: 'Alice',
  email: 'alice@example.com',
  age: 30,
  role: 'admin',
});
console.log('  Created:', alice);

const bob = userRepo.create({
  name: 'Bob',
  email: 'bob@example.com',
  age: 25,
  role: 'user',
});

const charlie = userRepo.create({
  name: 'Charlie',
  email: 'charlie@example.com',
  age: 16,
  role: 'guest',
});

// 全件取得
console.log('\n2. 全ユーザー:');
userRepo.findAll().forEach((user) => {
  console.log(`  ${user.id}: ${user.name} (${user.role})`);
});

// IDで検索
console.log('\n3. ID検索:');
const found = userRepo.findById(1);
console.log(`  findById(1):`, found?.name);

// メール検索
console.log('\n4. メール検索:');
const byEmail = userRepo.findByEmail('bob@example.com');
console.log(`  findByEmail:`, byEmail?.name);

// ロール検索
console.log('\n5. ロール検索:');
const admins = userRepo.findByRole('admin');
console.log(`  Admins:`, admins.map((u) => u.name));

// 成人のみ
console.log('\n6. 成人のみ:');
const adults = userRepo.findAdults();
console.log(`  Adults:`, adults.map((u) => u.name));

// 更新
console.log('\n7. 更新:');
const updated = userRepo.update(1, { age: 31 });
console.log(`  Updated Alice's age:`, updated?.age);

// 削除
console.log('\n8. 削除:');
const deleted = userRepo.delete(3);
console.log(`  Deleted Charlie:`, deleted);
console.log(`  Remaining count:`, userRepo.count());

// ========================================
// 追加課題: ジェネリックなサービスクラス
// ========================================
console.log('\n--- ジェネリックなサービスクラス ---\n');

// サービスの基本インターフェース
interface CrudService<T extends Entity, CreateInput, UpdateInput> {
  create(data: CreateInput): Promise<T>;
  findById(id: number): Promise<T | undefined>;
  findAll(): Promise<T[]>;
  update(id: number, data: UpdateInput): Promise<T | undefined>;
  delete(id: number): Promise<boolean>;
}

// User用の入力型
type CreateUserInput = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
type UpdateUserInput = Partial<CreateUserInput>;

// UserServiceの実装
class UserService implements CrudService<User, CreateUserInput, UpdateUserInput> {
  private repo = new UserRepository();

  async create(data: CreateUserInput): Promise<User> {
    console.log('  Creating user:', data.name);
    return this.repo.create(data);
  }

  async findById(id: number): Promise<User | undefined> {
    return this.repo.findById(id);
  }

  async findAll(): Promise<User[]> {
    return this.repo.findAll();
  }

  async update(id: number, data: UpdateUserInput): Promise<User | undefined> {
    console.log(`  Updating user ${id}`);
    return this.repo.update(id, data);
  }

  async delete(id: number): Promise<boolean> {
    console.log(`  Deleting user ${id}`);
    return this.repo.delete(id);
  }
}

// 使用例
async function demo(): Promise<void> {
  const userService = new UserService();

  const dave = await userService.create({
    name: 'Dave',
    email: 'dave@example.com',
    age: 28,
    role: 'user',
  });
  console.log('  Created:', dave.name);

  const allUsers = await userService.findAll();
  console.log('  Total users:', allUsers.length);
}

demo();

console.log('\n--- 実行完了 ---');
