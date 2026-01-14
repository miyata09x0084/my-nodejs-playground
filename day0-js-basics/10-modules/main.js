/**
 * Day 0 - 10. モジュール（インポート側）
 *
 * ES Modulesの書き方
 *
 * 実行方法:
 *   node --experimental-vm-modules day0-js-basics/10-modules/main.js
 * または package.json に "type": "module" を追加
 */

// === デフォルトインポート ===
import greet from './utils.js';

// === 名前付きインポート ===
import { add, subtract, multiply, divide } from './utils.js';

// === 別名でインポート ===
import { PI as pi, E as e } from './utils.js';

// === クラスのインポート ===
import { Calculator } from './utils.js';

// === 全てをまとめてインポート ===
import * as MathUtils from './utils.js';

// --- 使用例 ---

console.log('=== デフォルトインポート ===');
console.log(greet('Alice'));

console.log('\n=== 名前付きインポート ===');
console.log('add(2, 3):', add(2, 3));
console.log('subtract(10, 4):', subtract(10, 4));
console.log('multiply(3, 4):', multiply(3, 4));
console.log('divide(10, 2):', divide(10, 2));

console.log('\n=== 別名でインポート ===');
console.log('pi:', pi);
console.log('e:', e);

console.log('\n=== クラスのインポート ===');
const calc = new Calculator(10);
const result = calc.add(5).multiply(2).subtract(3).getResult();
console.log('10 + 5 = 15, 15 * 2 = 30, 30 - 3 =', result);

console.log('\n=== 全てをまとめてインポート ===');
console.log('MathUtils.add(1, 2):', MathUtils.add(1, 2));
console.log('MathUtils.PI:', MathUtils.PI);
console.log('MathUtils.default("Bob"):', MathUtils.default('Bob'));

console.log('\n--- 実行完了 ---');
