/**
 * Day 1 - 関数の型付け
 *
 * 実行: npm run functions
 */

console.log('=== 関数の型付け ===\n');

// ========================================
// 基本的な関数の型
// ========================================
console.log('--- 基本的な関数の型 ---');

// 引数と戻り値に型をつける
function add(a: number, b: number): number {
  return a + b;
}

console.log(`add(2, 3) = ${add(2, 3)}`);

// アロー関数
const multiply = (a: number, b: number): number => a * b;
console.log(`multiply(4, 5) = ${multiply(4, 5)}`);

// 戻り値がない場合は void
function greet(name: string): void {
  console.log(`Hello, ${name}!`);
}
greet('TypeScript');

// ========================================
// オプショナルパラメータとデフォルト値
// ========================================
console.log('\n--- オプショナルパラメータ ---');

// ?をつけるとオプショナル
function greetOptional(name: string, greeting?: string): string {
  return `${greeting ?? 'Hello'}, ${name}!`;
}

console.log(greetOptional('Alice'));
console.log(greetOptional('Bob', 'Hi'));

// デフォルト値
function greetDefault(name: string, greeting: string = 'Hello'): string {
  return `${greeting}, ${name}!`;
}

console.log(greetDefault('Charlie'));
console.log(greetDefault('Dave', 'Hey'));

// ========================================
// 残余パラメータ（Rest Parameters）
// ========================================
console.log('\n--- 残余パラメータ ---');

function sum(...numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

console.log(`sum(1, 2, 3, 4, 5) = ${sum(1, 2, 3, 4, 5)}`);

// ========================================
// 関数の型定義
// ========================================
console.log('\n--- 関数の型定義 ---');

// 関数の型を定義
type MathOperation = (a: number, b: number) => number;

const subtract: MathOperation = (a, b) => a - b;
const divide: MathOperation = (a, b) => a / b;

console.log(`subtract(10, 3) = ${subtract(10, 3)}`);
console.log(`divide(20, 4) = ${divide(20, 4)}`);

// 関数を引数に取る関数（高階関数）
function applyOperation(a: number, b: number, operation: MathOperation): number {
  return operation(a, b);
}

console.log(`applyOperation(10, 5, add) = ${applyOperation(10, 5, add)}`);
console.log(`applyOperation(10, 5, subtract) = ${applyOperation(10, 5, subtract)}`);

// ========================================
// ジェネリクス（Generics）
// ========================================
console.log('\n--- ジェネリクス ---');

// 型をパラメータ化する
function identity<T>(value: T): T {
  return value;
}

console.log(`identity<string>('hello') = ${identity<string>('hello')}`);
console.log(`identity<number>(42) = ${identity<number>(42)}`);

// 型推論で省略可能
console.log(`identity('world') = ${identity('world')}`);

// 配列を扱うジェネリック関数
function firstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

console.log(`firstElement([1, 2, 3]) = ${firstElement([1, 2, 3])}`);
console.log(`firstElement(['a', 'b', 'c']) = ${firstElement(['a', 'b', 'c'])}`);

// 複数の型パラメータ
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const result = pair('hello', 42);
console.log(`pair('hello', 42) = ${JSON.stringify(result)}`);

// ========================================
// ジェネリクスの制約（extends）
// ========================================
console.log('\n--- ジェネリクスの制約 ---');

// lengthプロパティを持つ型に制限
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(value: T): void {
  console.log(`Length: ${value.length}`);
}

logLength('hello');      // 文字列
logLength([1, 2, 3]);    // 配列
logLength({ length: 10 }); // オブジェクト（lengthを持つ）

// ========================================
// 関数オーバーロード
// ========================================
console.log('\n--- 関数オーバーロード ---');

// オーバーロードシグネチャ
function format(value: string): string;
function format(value: number): string;
function format(value: Date): string;

// 実装
function format(value: string | number | Date): string {
  if (typeof value === 'string') {
    return value.toUpperCase();
  } else if (typeof value === 'number') {
    return value.toFixed(2);
  } else {
    return value.toISOString();
  }
}

console.log(`format('hello') = ${format('hello')}`);
console.log(`format(123.456) = ${format(123.456)}`);
console.log(`format(new Date()) = ${format(new Date())}`);

// ========================================
// 実践例: 型安全なイベントハンドラ
// ========================================
console.log('\n--- 実践例: イベントハンドラ ---');

type EventType = 'click' | 'focus' | 'blur';
type EventHandler<T> = (event: T) => void;

interface ClickEvent {
  type: 'click';
  x: number;
  y: number;
}

interface FocusEvent {
  type: 'focus';
  target: string;
}

function handleClick(event: ClickEvent): void {
  console.log(`Clicked at (${event.x}, ${event.y})`);
}

function handleFocus(event: FocusEvent): void {
  console.log(`Focused on ${event.target}`);
}

handleClick({ type: 'click', x: 100, y: 200 });
handleFocus({ type: 'focus', target: 'input#name' });

console.log('\n--- 実行完了 ---');
