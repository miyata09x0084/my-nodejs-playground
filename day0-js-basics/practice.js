/**
 * Day 0 - 実践課題
 *
 * 以下のコードを理解して実行してみよう
 * 各操作がどのような結果を返すか予想してから実行してください
 */

const users = [
  { id: 1, name: 'Alice', age: 25, active: true },
  { id: 2, name: 'Bob', age: 30, active: false },
  { id: 3, name: 'Charlie', age: 35, active: true },
];

console.log('元のデータ:');
console.table(users);
console.log('');

// === 1. アクティブユーザーだけ抽出 ===
console.log('=== 1. アクティブユーザーだけ抽出 ===');
const activeUsers = users.filter((user) => user.active);
console.table(activeUsers);

// === 2. 名前だけの配列に変換 ===
console.log('\n=== 2. 名前だけの配列に変換 ===');
const names = users.map((user) => user.name);
console.log(names);

// === 3. 平均年齢を計算 ===
console.log('\n=== 3. 平均年齢を計算 ===');
const totalAge = users.reduce((sum, user) => sum + user.age, 0);
const avgAge = totalAge / users.length;
console.log('合計年齢:', totalAge);
console.log('平均年齢:', avgAge);

// === 4. 特定のユーザーを検索 ===
console.log('\n=== 4. 特定のユーザーを検索 ===');
const bob = users.find((user) => user.name === 'Bob');
console.log('Bobを検索:', bob);

const eve = users.find((user) => user.name === 'Eve');
console.log('Eveを検索:', eve);

// === 5. オブジェクトを更新（イミュータブルに） ===
console.log('\n=== 5. オブジェクトを更新（イミュータブルに） ===');
const updatedUsers = users.map((user) =>
  user.id === 2 ? { ...user, active: true } : user
);
console.log('Bobをアクティブに更新:');
console.table(updatedUsers);
console.log('\n元のデータは変更されていない:');
console.table(users);

// === 追加課題 ===
console.log('\n========================================');
console.log('=== 追加課題 ===');
console.log('========================================\n');

// 課題A: 30歳以上のユーザーの名前を大文字で取得
console.log('課題A: 30歳以上のユーザーの名前を大文字で取得');
const seniorNames = users
  .filter((user) => user.age >= 30)
  .map((user) => user.name.toUpperCase());
console.log(seniorNames);

// 課題B: 全ユーザーがアクティブかチェック
console.log('\n課題B: 全ユーザーがアクティブかチェック');
const allActive = users.every((user) => user.active);
console.log('全員アクティブ?:', allActive);

// 課題C: アクティブユーザーが1人以上いるかチェック
console.log('\n課題C: アクティブユーザーが1人以上いるかチェック');
const hasActive = users.some((user) => user.active);
console.log('アクティブユーザーがいる?:', hasActive);

// 課題D: ユーザーをID順にソート（降順）
console.log('\n課題D: ユーザーをID順にソート（降順）');
const sortedUsers = [...users].sort((a, b) => b.id - a.id);
console.table(sortedUsers);

// 課題E: ユーザー情報を整形して出力
console.log('\n課題E: ユーザー情報を整形して出力');
const userSummaries = users.map((user) => {
  const status = user.active ? '有効' : '無効';
  return `${user.name} (${user.age}歳) - ${status}`;
});
userSummaries.forEach((summary) => console.log(summary));

console.log('\n--- 実行完了 ---');
