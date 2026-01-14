/**
 * Day 0 - 1. 変数と定数
 *
 * let: 再代入可能な変数
 * const: 再代入不可の定数（推奨）
 * var: 使わない（スコープの問題があるため）
 */

// const: 再代入不可（定数）
const name = 'Alice';
console.log('名前:', name);

// let: 再代入可能
let count = 0;
console.log('カウント（初期値）:', count);

count = 1;
console.log('カウント（更新後）:', count);

count += 1;
console.log('カウント（+1後）:', count);

// const でもオブジェクトや配列の中身は変更可能
const user = { name: 'Bob' };
user.name = 'Charlie';  // OK
console.log('ユーザー:', user);

const numbers = [1, 2, 3];
numbers.push(4);  // OK
console.log('配列:', numbers);

// ただし再代入はできない
// user = { name: 'Dave' };  // エラー！
// numbers = [5, 6, 7];      // エラー！

console.log('\n--- 実行完了 ---');
