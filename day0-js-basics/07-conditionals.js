/**
 * Day 0 - 7. 条件分岐
 *
 * if文、三項演算子、Optional chaining、Nullish coalescing
 */

const age = 25;

// === if文 ===
console.log('=== if文 ===');
if (age >= 20) {
  console.log('成人です');
} else if (age >= 13) {
  console.log('ティーンエイジャーです');
} else {
  console.log('子供です');
}

// === 三項演算子 ===
console.log('\n=== 三項演算子 ===');
const status = age >= 20 ? '成人' : '未成年';
console.log('ステータス:', status);

// ネストも可能（ただし読みにくくなるので注意）
const category = age >= 65 ? 'シニア' : age >= 20 ? '成人' : '未成年';
console.log('カテゴリ:', category);

// === 論理演算子 ===
console.log('\n=== 論理演算子 ===');
const isAdult = age >= 20;
const hasLicense = true;

console.log('成人 AND 免許あり:', isAdult && hasLicense);
console.log('成人 OR 免許あり:', isAdult || hasLicense);
console.log('NOT 成人:', !isAdult);

// 短絡評価
const name = '' || 'デフォルト名';  // 空文字は falsy
console.log('短絡評価 (||):', name);

// === Optional chaining (?.) ===
console.log('\n=== Optional chaining (?.) ===');
const user = {
  name: 'Alice',
  address: {
    city: 'Tokyo',
  },
};

// 従来の書き方（長い）
const city1 = user && user.address && user.address.city;
console.log('従来:', city1);

// Optional chaining（簡潔）
const city2 = user?.address?.city;
console.log('Optional chaining:', city2);

// 存在しないプロパティ（エラーにならずundefinedを返す）
const country = user?.address?.country;
console.log('存在しないプロパティ:', country);

// 配列の要素アクセス
const items = ['a', 'b', 'c'];
console.log('配列[1]:', items?.[1]);
console.log('配列[10]:', items?.[10]);

// 関数呼び出し
const obj = {
  greet: () => 'Hello!',
};
console.log('関数呼び出し:', obj.greet?.());
console.log('存在しない関数:', obj.sayBye?.());

// === Nullish coalescing (??) ===
console.log('\n=== Nullish coalescing (??) ===');

// || との違い
// || : falsy値（0, '', false, null, undefined）すべてで右辺を返す
// ?? : null と undefined のみで右辺を返す

const count1 = 0;
console.log('0 || 10:', count1 || 10);   // 10（0はfalsyなので）
console.log('0 ?? 10:', count1 ?? 10);   // 0（0はnullでもundefinedでもない）

const text1 = '';
console.log('"" || "default":', text1 || 'default');   // "default"
console.log('"" ?? "default":', text1 ?? 'default');   // ""

const value1 = null;
console.log('null || "default":', value1 || 'default');   // "default"
console.log('null ?? "default":', value1 ?? 'default');   // "default"

// 実用例：ユーザー設定のデフォルト値
const userSettings = { theme: '', fontSize: 0 };
const theme = userSettings.theme ?? 'light';      // '' を保持
const fontSize = userSettings.fontSize ?? 16;      // 0 を保持
console.log('\nユーザー設定:', { theme, fontSize });

console.log('\n--- 実行完了 ---');
