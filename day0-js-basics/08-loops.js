/**
 * Day 0 - 8. ループ
 *
 * for, for...of, for...in, while
 */

// === for...of（配列の要素を順番に） ===
console.log('=== for...of ===');
const fruits = ['apple', 'banana', 'cherry'];

for (const fruit of fruits) {
  console.log('果物:', fruit);
}

// インデックスも欲しい場合は entries() を使う
console.log('\nインデックス付き:');
for (const [index, fruit] of fruits.entries()) {
  console.log(`  ${index}: ${fruit}`);
}

// === for...in（オブジェクトのキーを順番に） ===
console.log('\n=== for...in ===');
const user = { name: 'Alice', age: 30, city: 'Tokyo' };

for (const key in user) {
  console.log(`${key}: ${user[key]}`);
}

// 注意: 配列にfor...inは使わない（インデックスが文字列になる）

// === 通常のforループ ===
console.log('\n=== 通常のfor ===');
for (let i = 0; i < 5; i++) {
  console.log('i =', i);
}

// 逆順
console.log('\n逆順:');
for (let i = 4; i >= 0; i--) {
  console.log('i =', i);
}

// === while ===
console.log('\n=== while ===');
let count = 0;
while (count < 3) {
  console.log('count =', count);
  count++;
}

// === do...while ===
console.log('\n=== do...while ===');
let n = 0;
do {
  console.log('n =', n);
  n++;
} while (n < 3);

// === break と continue ===
console.log('\n=== break と continue ===');

// break: ループを抜ける
console.log('break例:');
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log('i =', i);
}

// continue: 次のイテレーションへ
console.log('\ncontinue例（偶数をスキップ）:');
for (let i = 0; i < 6; i++) {
  if (i % 2 === 0) continue;
  console.log('i =', i);  // 1, 3, 5 のみ出力
}

// === 配列メソッドとの比較 ===
console.log('\n=== 配列メソッドとの比較 ===');
const numbers = [1, 2, 3, 4, 5];

// forループ
console.log('forループ:');
const doubled1 = [];
for (const n of numbers) {
  doubled1.push(n * 2);
}
console.log(doubled1);

// map（推奨）
console.log('\nmap（推奨）:');
const doubled2 = numbers.map((n) => n * 2);
console.log(doubled2);

console.log('\n--- 実行完了 ---');
