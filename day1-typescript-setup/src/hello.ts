/**
 * Day 1 - 最初のTypeScriptプログラム
 *
 * TypeScriptはJavaScriptに「型」を追加した言語です
 * 実行: npm run hello
 */

// 型注釈（Type Annotation）
const greeting: string = 'Hello, Node.js with TypeScript!';
console.log(greeting);

// Node.jsのグローバルオブジェクト
console.log(`Node.js version: ${process.version}`);
console.log(`Platform: ${process.platform}`);
console.log(`Architecture: ${process.arch}`);

// 型があることで得られるメリット
// 1. エディタの補完が効く
// 2. タイプミスをコンパイル時に検出できる
// 3. コードが自己文書化される

// 例: 型があるとエラーを早期発見できる
const userName: string = 'Alice';
const userAge: number = 30;

// 以下はコンパイルエラーになる（コメントを外すと確認できる）
// const wrongAge: number = "thirty";  // Error: Type 'string' is not assignable to type 'number'

console.log(`\n${userName}さんは${userAge}歳です`);

console.log('\n--- TypeScriptの実行に成功しました！ ---');
