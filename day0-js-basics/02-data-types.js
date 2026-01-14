/**
 * Day 0 - 2. データ型
 *
 * プリミティブ型: string, number, boolean, null, undefined, symbol, bigint
 * 参照型: object, array, function
 */

// === プリミティブ型 ===
const str = 'Hello';           // 文字列
const num = 42;                // 数値
const float = 3.14;            // 小数も number
const bool = true;             // 真偽値
const nothing = null;          // null（意図的な空）
const notDefined = undefined;  // undefined（未定義）

console.log('=== プリミティブ型 ===');
console.log('文字列:', str, '- 型:', typeof str);
console.log('数値:', num, '- 型:', typeof num);
console.log('小数:', float, '- 型:', typeof float);
console.log('真偽値:', bool, '- 型:', typeof bool);
console.log('null:', nothing, '- 型:', typeof nothing);  // "object" になる（歴史的なバグ）
console.log('undefined:', notDefined, '- 型:', typeof notDefined);

// === 参照型 ===
const arr = [1, 2, 3];                    // 配列
const obj = { name: 'Bob', age: 25 };    // オブジェクト
const func = (x) => x * 2;               // 関数

console.log('\n=== 参照型 ===');
console.log('配列:', arr, '- 型:', typeof arr, '- Array?:', Array.isArray(arr));
console.log('オブジェクト:', obj, '- 型:', typeof obj);
console.log('関数:', func, '- 型:', typeof func);

// === 型の確認方法 ===
console.log('\n=== 型の確認 ===');
console.log('Array.isArray([1,2,3]):', Array.isArray([1, 2, 3]));
console.log('typeof "hello":', typeof 'hello');
console.log('typeof 123:', typeof 123);

console.log('\n--- 実行完了 ---');
