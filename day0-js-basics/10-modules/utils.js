/**
 * Day 0 - 10. モジュール（エクスポート側）
 *
 * ES Modulesの書き方
 */

// === 名前付きエクスポート ===
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const multiply = (a, b) => a * b;
export const divide = (a, b) => {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
};

// === 定数のエクスポート ===
export const PI = 3.14159;
export const E = 2.71828;

// === クラスのエクスポート ===
export class Calculator {
  constructor(initialValue = 0) {
    this.value = initialValue;
  }

  add(n) {
    this.value += n;
    return this;
  }

  subtract(n) {
    this.value -= n;
    return this;
  }

  multiply(n) {
    this.value *= n;
    return this;
  }

  reset() {
    this.value = 0;
    return this;
  }

  getResult() {
    return this.value;
  }
}

// === デフォルトエクスポート ===
// 1モジュールにつき1つだけ
export default function greet(name) {
  return `Hello, ${name}!`;
}
