/**
 * Day 0 - 6. オブジェクト操作
 *
 * 分割代入、スプレッド構文など
 * モダンJavaScriptの必須テクニック
 */

const user = { name: 'Alice', age: 30, city: 'Tokyo' };

console.log('元のオブジェクト:', user);
console.log('');

// === プロパティアクセス ===
console.log('=== プロパティアクセス ===');
console.log('ドット記法:', user.name);
console.log('ブラケット記法:', user['age']);

// 動的なキーの場合はブラケット記法
const key = 'city';
console.log('動的なキー:', user[key]);

// === 分割代入（デストラクチャリング） ===
console.log('\n=== 分割代入 ===');
const { name, age } = user;
console.log('name:', name);
console.log('age:', age);

// 別名をつける
const { name: userName, city: userCity } = user;
console.log('userName:', userName);
console.log('userCity:', userCity);

// デフォルト値
const { country = 'Japan' } = user;
console.log('country (デフォルト):', country);

// === スプレッド構文 ===
console.log('\n=== スプレッド構文 ===');

// オブジェクトのコピー
const userCopy = { ...user };
console.log('コピー:', userCopy);

// プロパティを追加
const userWithEmail = { ...user, email: 'alice@example.com' };
console.log('email追加:', userWithEmail);

// プロパティを更新（後から書いた方が優先）
const updatedUser = { ...user, age: 31 };
console.log('age更新:', updatedUser);

// 複数オブジェクトをマージ
const extra = { email: 'alice@example.com', phone: '123-4567' };
const merged = { ...user, ...extra };
console.log('マージ:', merged);

// === オブジェクトのキーと値の取得 ===
console.log('\n=== Object メソッド ===');
console.log('Object.keys:', Object.keys(user));
console.log('Object.values:', Object.values(user));
console.log('Object.entries:', Object.entries(user));

// === ショートハンドプロパティ ===
console.log('\n=== ショートハンドプロパティ ===');
const firstName = 'Bob';
const lastName = 'Smith';

// 従来の書き方
const person1 = { firstName: firstName, lastName: lastName };

// ショートハンド（変数名とキー名が同じ場合）
const person2 = { firstName, lastName };

console.log('従来:', person1);
console.log('ショートハンド:', person2);

// === 計算されたプロパティ名 ===
console.log('\n=== 計算されたプロパティ名 ===');
const propName = 'dynamicKey';
const obj = {
  [propName]: 'value',
  [`prefix_${propName}`]: 'prefixed value',
};
console.log(obj);

console.log('\n--- 実行完了 ---');
