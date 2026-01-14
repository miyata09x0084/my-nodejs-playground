/**
 * Day 1 - TypeScriptの基本型
 *
 * 実行: npm run types
 */

console.log('=== TypeScriptの基本型 ===\n');

// ========================================
// プリミティブ型
// ========================================
console.log('--- プリミティブ型 ---');

// string: 文字列
const name: string = 'Alice';
console.log(`string: ${name}`);

// number: 数値（整数も小数も同じ）
const age: number = 30;
const price: number = 19.99;
console.log(`number: ${age}, ${price}`);

// boolean: 真偽値
const isActive: boolean = true;
console.log(`boolean: ${isActive}`);

// null と undefined
const nothing: null = null;
const notDefined: undefined = undefined;
console.log(`null: ${nothing}, undefined: ${notDefined}`);

// ========================================
// 配列
// ========================================
console.log('\n--- 配列 ---');

// 書き方1: type[]
const numbers: number[] = [1, 2, 3, 4, 5];
console.log(`number[]: ${numbers}`);

// 書き方2: Array<type>
const names: Array<string> = ['Alice', 'Bob', 'Charlie'];
console.log(`Array<string>: ${names}`);

// 配列の操作も型安全
const doubled = numbers.map((n: number): number => n * 2);
console.log(`doubled: ${doubled}`);

// ========================================
// タプル（固定長・固定型の配列）
// ========================================
console.log('\n--- タプル ---');

// [string, number] の順番で格納
const person: [string, number] = ['Alice', 30];
console.log(`tuple: ${person[0]}は${person[1]}歳`);

// 分割代入も可能
const [personName, personAge] = person;
console.log(`分割代入: ${personName}, ${personAge}`);

// ========================================
// オブジェクト型
// ========================================
console.log('\n--- オブジェクト型 ---');

// インラインでオブジェクトの型を定義
const user: { name: string; age: number; active: boolean } = {
  name: 'Bob',
  age: 25,
  active: true,
};
console.log(`object: ${JSON.stringify(user)}`);

// ========================================
// Union型（複数の型を許容）
// ========================================
console.log('\n--- Union型 ---');

// string または number を許容
let id: string | number;

id = 'abc123';
console.log(`id (string): ${id}`);

id = 12345;
console.log(`id (number): ${id}`);

// 配列でも使える
const mixed: (string | number)[] = [1, 'two', 3, 'four'];
console.log(`mixed array: ${mixed}`);

// ========================================
// リテラル型
// ========================================
console.log('\n--- リテラル型 ---');

// 特定の値のみを許容
type Status = 'pending' | 'approved' | 'rejected';

const orderStatus: Status = 'approved';
console.log(`status: ${orderStatus}`);

// 以下はエラーになる
// const wrongStatus: Status = 'unknown';  // Error!

// 数値リテラル
type DiceValue = 1 | 2 | 3 | 4 | 5 | 6;
const roll: DiceValue = 4;
console.log(`dice: ${roll}`);

// ========================================
// any, unknown, never
// ========================================
console.log('\n--- any, unknown, never ---');

// any: なんでもOK（型チェックを無効化）※使用は避ける
const anything: any = 'hello';
console.log(`any: ${anything}`);

// unknown: any より安全（使用前に型チェックが必要）
const unknownValue: unknown = 'world';
if (typeof unknownValue === 'string') {
  console.log(`unknown (checked): ${unknownValue.toUpperCase()}`);
}

// never: 決して発生しない型（例外を投げる関数など）
function throwError(message: string): never {
  throw new Error(message);
}
// throwError('test');  // コメントを外すとエラーが発生

// ========================================
// 型推論
// ========================================
console.log('\n--- 型推論 ---');

// TypeScriptは初期値から型を推論する
const inferredString = 'Hello';  // string と推論
const inferredNumber = 42;        // number と推論
const inferredArray = [1, 2, 3];  // number[] と推論

console.log(`推論された型: string=${typeof inferredString}, number=${typeof inferredNumber}`);

// 明示的な型注釈は省略可能（推論で十分な場合）
// ただし、関数の引数には型注釈をつけることを推奨

console.log('\n--- 実行完了 ---');
