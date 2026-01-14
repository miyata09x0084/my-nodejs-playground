/**
 * Day 0 - 3. 関数の書き方
 *
 * 関数宣言、関数式、アロー関数の3つの書き方
 */

// === 1. 関数宣言 ===
function greet1(name) {
  return `Hello, ${name}!`;
}

console.log('=== 関数宣言 ===');
console.log(greet1('Alice'));

// === 2. 関数式 ===
const greet2 = function (name) {
  return `Hello, ${name}!`;
};

console.log('\n=== 関数式 ===');
console.log(greet2('Bob'));

// === 3. アロー関数（推奨） ===
const greet3 = (name) => {
  return `Hello, ${name}!`;
};

console.log('\n=== アロー関数 ===');
console.log(greet3('Charlie'));

// === 4. アロー関数の省略形 ===
// 1行で return する場合は {} と return を省略可能
const greet4 = (name) => `Hello, ${name}!`;

console.log('\n=== アロー関数（省略形） ===');
console.log(greet4('Dave'));

// === 5. 複数の引数 ===
const add = (a, b) => a + b;
const multiply = (a, b) => a * b;

console.log('\n=== 複数の引数 ===');
console.log('add(2, 3):', add(2, 3));
console.log('multiply(4, 5):', multiply(4, 5));

// === 6. デフォルト引数 ===
const greetWithDefault = (name = 'World') => `Hello, ${name}!`;

console.log('\n=== デフォルト引数 ===');
console.log('引数なし:', greetWithDefault());
console.log('引数あり:', greetWithDefault('Eve'));

// === 7. 残余引数（Rest Parameters） ===
const sum = (...numbers) => numbers.reduce((acc, n) => acc + n, 0);

console.log('\n=== 残余引数 ===');
console.log('sum(1, 2, 3, 4, 5):', sum(1, 2, 3, 4, 5));

console.log('\n--- 実行完了 ---');
