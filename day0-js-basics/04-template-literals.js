/**
 * Day 0 - 4. テンプレートリテラル
 *
 * バッククォート（`）を使って文字列を作成
 * ${} で変数や式を埋め込める
 */

const name = 'Alice';
const age = 30;

// === 基本的な使い方 ===
console.log('=== 基本的な使い方 ===');

// 従来の文字列連結
const message1 = name + 'は' + age + '歳です';
console.log('従来の連結:', message1);

// テンプレートリテラル
const message2 = `${name}は${age}歳です`;
console.log('テンプレートリテラル:', message2);

// === 式を埋め込む ===
console.log('\n=== 式を埋め込む ===');
console.log(`来年は${age + 1}歳になります`);
console.log(`2倍は${age * 2}歳です`);
console.log(`成人？: ${age >= 20 ? 'はい' : 'いいえ'}`);

// === 複数行の文字列 ===
console.log('\n=== 複数行の文字列 ===');
const html = `
<div class="user">
  <h1>${name}</h1>
  <p>年齢: ${age}歳</p>
</div>
`;
console.log(html);

// === 関数を呼び出す ===
console.log('=== 関数を呼び出す ===');
const formatName = (n) => n.toUpperCase();
console.log(`大文字: ${formatName(name)}`);

// === オブジェクトのプロパティ ===
console.log('\n=== オブジェクトのプロパティ ===');
const user = { name: 'Bob', city: 'Tokyo' };
console.log(`${user.name}は${user.city}に住んでいます`);

console.log('\n--- 実行完了 ---');
