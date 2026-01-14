/**
 * Day 1 - メインエントリーポイント
 *
 * 実行: npm run dev
 * ビルド: npm run build
 */

// 型定義
interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

type CreateUserInput = Omit<User, 'id' | 'createdAt'>;

// ユーザー管理クラス
class UserManager {
  private users: User[] = [];
  private nextId = 1;

  create(input: CreateUserInput): User {
    const user: User = {
      id: this.nextId++,
      ...input,
      createdAt: new Date(),
    };
    this.users.push(user);
    return user;
  }

  findById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  findAll(): User[] {
    return [...this.users];
  }

  update(id: number, input: Partial<CreateUserInput>): User | undefined {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return undefined;

    this.users[index] = { ...this.users[index], ...input };
    return this.users[index];
  }

  delete(id: number): boolean {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return false;

    this.users.splice(index, 1);
    return true;
  }
}

// メイン処理
function main(): void {
  console.log('=== Day 1: TypeScript User Manager ===\n');

  const manager = new UserManager();

  // ユーザーを作成
  console.log('--- Creating users ---');
  const alice = manager.create({ name: 'Alice', email: 'alice@example.com' });
  const bob = manager.create({ name: 'Bob', email: 'bob@example.com' });

  console.log('Created:', alice);
  console.log('Created:', bob);

  // 全ユーザーを取得
  console.log('\n--- All users ---');
  console.log(manager.findAll());

  // ユーザーを更新
  console.log('\n--- Updating Alice ---');
  const updated = manager.update(alice.id, { email: 'alice.new@example.com' });
  console.log('Updated:', updated);

  // ユーザーを検索
  console.log('\n--- Finding Bob ---');
  const found = manager.findById(bob.id);
  console.log('Found:', found);

  // ユーザーを削除
  console.log('\n--- Deleting Bob ---');
  const deleted = manager.delete(bob.id);
  console.log('Deleted:', deleted);

  // 最終状態
  console.log('\n--- Final state ---');
  console.log(manager.findAll());

  console.log('\n=== Done ===');
}

main();
