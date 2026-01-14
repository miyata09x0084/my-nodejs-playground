/**
 * Day 0 - 5. 配列操作
 *
 * map, filter, find, reduce, forEach など
 * これらはNode.js/TypeScriptで頻繁に使います
 */

const numbers = [1, 2, 3, 4, 5];

console.log('元の配列:', numbers);
console.log('');

// === map: 各要素を変換して新しい配列を作成 ===
console.log('=== map ===');
const doubled = numbers.map((n) => n * 2);
console.log('2倍:', doubled);  // [2, 4, 6, 8, 10]

const squared = numbers.map((n) => n * n);
console.log('2乗:', squared);  // [1, 4, 9, 16, 25]

// === filter: 条件に合う要素だけ抽出 ===
console.log('\n=== filter ===');
const evens = numbers.filter((n) => n % 2 === 0);
console.log('偶数のみ:', evens);  // [2, 4]

const odds = numbers.filter((n) => n % 2 !== 0);
console.log('奇数のみ:', odds);  // [1, 3, 5]

const greaterThan3 = numbers.filter((n) => n > 3);
console.log('3より大きい:', greaterThan3);  // [4, 5]

// === find: 条件に合う最初の要素を返す ===
console.log('\n=== find ===');
const found = numbers.find((n) => n > 3);
console.log('3より大きい最初の要素:', found);  // 4

const notFound = numbers.find((n) => n > 10);
console.log('10より大きい要素:', notFound);  // undefined

// === findIndex: 条件に合う最初の要素のインデックスを返す ===
console.log('\n=== findIndex ===');
const index = numbers.findIndex((n) => n > 3);
console.log('3より大きい最初の要素のインデックス:', index);  // 3

// === reduce: 配列を単一の値に集約 ===
console.log('\n=== reduce ===');
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log('合計:', sum);  // 15

const product = numbers.reduce((acc, n) => acc * n, 1);
console.log('積:', product);  // 120

const max = numbers.reduce((acc, n) => (n > acc ? n : acc), numbers[0]);
console.log('最大値:', max);  // 5

// === forEach: 各要素に対して処理（戻り値なし） ===
console.log('\n=== forEach ===');
console.log('各要素を出力:');
numbers.forEach((n, index) => {
  console.log(`  index ${index}: ${n}`);
});

// === some / every ===
console.log('\n=== some / every ===');
console.log('3より大きい要素がある?:', numbers.some((n) => n > 3));  // true
console.log('全て3より大きい?:', numbers.every((n) => n > 3));  // false
console.log('全て0より大きい?:', numbers.every((n) => n > 0));  // true

// === includes ===
console.log('\n=== includes ===');
console.log('3を含む?:', numbers.includes(3));  // true
console.log('10を含む?:', numbers.includes(10));  // false

// === メソッドチェーン ===
console.log('\n=== メソッドチェーン ===');
const result = numbers
  .filter((n) => n % 2 !== 0)  // 奇数のみ [1, 3, 5]
  .map((n) => n * 2)           // 2倍 [2, 6, 10]
  .reduce((acc, n) => acc + n, 0);  // 合計 18
console.log('奇数を2倍して合計:', result);

console.log('\n--- 実行完了 ---');
