# Day 0: JavaScript基本構文おさらい

Node.js/TypeScriptを学ぶ前に、JavaScriptの基本構文を復習します。

## ファイル一覧

| ファイル | トピック | 実行コマンド |
|---------|----------|-------------|
| 01-variables.js | 変数と定数 | `npm run 01` |
| 02-data-types.js | データ型 | `npm run 02` |
| 03-functions.js | 関数の書き方 | `npm run 03` |
| 04-template-literals.js | テンプレートリテラル | `npm run 04` |
| 05-array-methods.js | 配列操作 | `npm run 05` |
| 06-object-operations.js | オブジェクト操作 | `npm run 06` |
| 07-conditionals.js | 条件分岐 | `npm run 07` |
| 08-loops.js | ループ | `npm run 08` |
| 09-classes.js | クラス | `npm run 09` |
| 10-modules/ | モジュール | `npm run 10` |
| practice.js | 実践課題 | `npm run practice` |

## 学習の進め方

### 1. 順番に実行してみる

```bash
cd day0-js-basics

# 個別に実行
npm run 01
npm run 02
# ...

# または直接実行
node 01-variables.js
```

### 2. コードを読んで理解する

各ファイルにはコメントで解説が書いてあります。
コードを読みながら、出力結果と照らし合わせて理解を深めてください。

### 3. 実践課題に挑戦

```bash
npm run practice
```

### 4. 自分でアレンジしてみる

- 配列の要素を変えてみる
- 新しい関数を追加してみる
- 条件を変えてみる

## 重要ポイント

### 特に重要なトピック（Node.js/TypeScriptで頻出）

1. **アロー関数** (03-functions.js)
   ```javascript
   const add = (a, b) => a + b;
   ```

2. **配列メソッド** (05-array-methods.js)
   ```javascript
   array.map()    // 変換
   array.filter() // 抽出
   array.find()   // 検索
   array.reduce() // 集約
   ```

3. **分割代入・スプレッド構文** (06-object-operations.js)
   ```javascript
   const { name, age } = user;
   const newUser = { ...user, age: 31 };
   ```

4. **Optional chaining / Nullish coalescing** (07-conditionals.js)
   ```javascript
   const city = user?.address?.city;
   const name = user.nickname ?? user.name;
   ```

5. **async/await** (Day 3-4で学習)

## 次のステップ

Day 0が完了したら、Day 1に進みましょう！

```bash
cd ../day1-nodejs-setup
```

Day 1では Node.js + TypeScript の環境構築を行います。
