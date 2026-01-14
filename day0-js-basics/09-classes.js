/**
 * Day 0 - 9. クラス
 *
 * ES6で導入されたクラス構文
 * TypeScriptではさらに多くの機能が追加されます
 */

// === 基本的なクラス ===
class User {
  // コンストラクタ
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.createdAt = new Date();
  }

  // インスタンスメソッド
  greet() {
    return `Hello, I'm ${this.name}`;
  }

  // ゲッター
  get info() {
    return `${this.name} <${this.email}>`;
  }

  // セッター
  set nickname(value) {
    this._nickname = value;
  }

  get nickname() {
    return this._nickname || this.name;
  }

  // 静的メソッド（インスタンスを作らずに呼べる）
  static createGuest() {
    return new User('Guest', 'guest@example.com');
  }

  static isValidEmail(email) {
    return email.includes('@');
  }
}

console.log('=== 基本的なクラス ===');
const user1 = new User('Alice', 'alice@example.com');
console.log('greet():', user1.greet());
console.log('info:', user1.info);

user1.nickname = 'Ally';
console.log('nickname:', user1.nickname);

// 静的メソッド
const guest = User.createGuest();
console.log('Guest:', guest.greet());
console.log('isValidEmail:', User.isValidEmail('test@example.com'));

// === 継承 ===
console.log('\n=== 継承 ===');

class Admin extends User {
  constructor(name, email, role) {
    super(name, email);  // 親クラスのコンストラクタを呼ぶ
    this.role = role;
  }

  // メソッドのオーバーライド
  greet() {
    return `${super.greet()}. I'm an ${this.role}.`;
  }

  // 追加メソッド
  deleteUser(userId) {
    return `User ${userId} deleted by ${this.name}`;
  }
}

const admin = new Admin('Bob', 'bob@example.com', 'Administrator');
console.log('Admin greet():', admin.greet());
console.log('deleteUser():', admin.deleteUser(123));
console.log('info:', admin.info);  // 親クラスのゲッターも使える

// === プライベートフィールド（#） ===
console.log('\n=== プライベートフィールド ===');

class BankAccount {
  #balance = 0;  // プライベートフィールド

  constructor(initialBalance) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      return true;
    }
    return false;
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      return true;
    }
    return false;
  }

  get balance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);
console.log('初期残高:', account.balance);
account.deposit(500);
console.log('500入金後:', account.balance);
account.withdraw(200);
console.log('200出金後:', account.balance);
// console.log(account.#balance);  // エラー！プライベートフィールドにはアクセスできない

// === instanceof ===
console.log('\n=== instanceof ===');
console.log('user1 instanceof User:', user1 instanceof User);
console.log('admin instanceof User:', admin instanceof User);
console.log('admin instanceof Admin:', admin instanceof Admin);
console.log('user1 instanceof Admin:', user1 instanceof Admin);

console.log('\n--- 実行完了 ---');
