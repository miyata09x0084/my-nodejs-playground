/**
 * Day 2 - npmの基礎
 *
 * npm (Node Package Manager) の使い方と package.json の理解
 *
 * 実行: npm run npm-basics
 */

console.log('=== npmの基礎 ===\n');

// ========================================
// 1. package.json の構造
// ========================================
console.log('--- 1. package.json の構造 ---');

const packageJsonExample = {
  // 基本情報
  name: 'my-project',        // パッケージ名（小文字、ハイフン区切り）
  version: '1.0.0',          // セマンティックバージョン: major.minor.patch
  description: '説明文',
  main: 'dist/index.js',     // エントリーポイント
  types: 'dist/index.d.ts',  // TypeScript型定義のエントリー

  // npm scripts
  scripts: {
    dev: 'ts-node src/index.ts',
    build: 'tsc',
    start: 'node dist/index.js',
    test: 'node --test',
    lint: 'eslint src/',
  },

  // 依存関係
  dependencies: {
    express: '^4.18.0',      // 本番で必要
    zod: '^3.22.0',
  },
  devDependencies: {
    typescript: '^5.0.0',    // 開発時のみ必要
    '@types/node': '^20.0.0',
    '@types/express': '^4.17.0',
  },

  // メタ情報
  keywords: ['nodejs', 'typescript'],
  author: 'Your Name',
  license: 'MIT',
  repository: {
    type: 'git',
    url: 'https://github.com/user/repo',
  },

  // エンジン要件
  engines: {
    node: '>=18.0.0',
  },
};

console.log('package.json の主要フィールド:');
console.log(JSON.stringify(packageJsonExample, null, 2));

// ========================================
// 2. セマンティックバージョニング
// ========================================
console.log('\n--- 2. セマンティックバージョニング ---');

console.log(`
セマンティックバージョン: MAJOR.MINOR.PATCH

例: 1.2.3
  MAJOR (1): 破壊的変更（APIの互換性がなくなる）
  MINOR (2): 機能追加（後方互換性あり）
  PATCH (3): バグ修正（後方互換性あり）

バージョン指定記号:
  "express": "4.18.2"    → 完全一致
  "express": "^4.18.2"   → 4.x.x の最新（MAJOR固定）★よく使う
  "express": "~4.18.2"   → 4.18.x の最新（MINOR固定）
  "express": ">=4.18.2"  → 4.18.2 以上
  "express": "*"         → 任意のバージョン（非推奨）
`);

// ========================================
// 3. 主要な npm コマンド
// ========================================
console.log('--- 3. 主要な npm コマンド ---');

console.log(`
プロジェクト初期化:
  npm init -y              # package.json を作成

パッケージのインストール:
  npm install              # package.json の依存関係をインストール
  npm install express      # パッケージを追加（dependencies）
  npm install -D typescript  # 開発用パッケージを追加（devDependencies）
  npm install express@4.18.0  # 特定バージョンをインストール

パッケージの削除:
  npm uninstall express    # パッケージを削除

パッケージの更新:
  npm update               # 全パッケージを更新
  npm update express       # 特定パッケージを更新
  npm outdated             # 古いパッケージを確認

スクリプトの実行:
  npm run dev              # scripts.dev を実行
  npm run build            # scripts.build を実行
  npm start                # scripts.start を実行（runは省略可）
  npm test                 # scripts.test を実行（runは省略可）

その他:
  npm audit                # セキュリティ脆弱性をチェック
  npm audit fix            # 脆弱性を自動修正
  npm list                 # インストール済みパッケージを表示
  npm list --depth=0       # トップレベルのみ表示
`);

// ========================================
// 4. dependencies vs devDependencies
// ========================================
console.log('--- 4. dependencies vs devDependencies ---');

console.log(`
dependencies（本番で必要）:
  - express, zod, dotenv など
  - アプリケーションの実行に必要なパッケージ
  - npm install パッケージ名

devDependencies（開発時のみ必要）:
  - typescript, @types/*, eslint, prettier, jest など
  - ビルド、テスト、リント用のパッケージ
  - npm install -D パッケージ名

本番デプロイ時:
  npm install --production
  → devDependencies はインストールされない
`);

// ========================================
// 5. npm scripts の活用
// ========================================
console.log('--- 5. npm scripts の活用 ---');

const scriptsExample = {
  // 基本的なスクリプト
  dev: 'ts-node src/index.ts',
  build: 'tsc',
  start: 'node dist/index.js',

  // 連続実行（&&）
  'build:clean': 'rm -rf dist && tsc',

  // 並列実行（& または npm-run-all）
  'dev:all': 'npm run dev & npm run watch:css',

  // 前後フック（pre/post）
  prebuild: 'npm run lint',     // build の前に自動実行
  build2: 'tsc',
  postbuild: 'echo "Build complete!"',  // build の後に自動実行

  // 環境変数
  'start:prod': 'NODE_ENV=production node dist/index.js',
  'start:dev': 'NODE_ENV=development ts-node src/index.ts',

  // テストとリント
  test: 'node --test',
  lint: 'eslint src/ --ext .ts',
  'lint:fix': 'eslint src/ --ext .ts --fix',
  format: 'prettier --write src/',

  // 複合スクリプト
  validate: 'npm run lint && npm run test && npm run build',
};

console.log('npm scripts の例:');
console.log(JSON.stringify(scriptsExample, null, 2));

// ========================================
// 6. package-lock.json
// ========================================
console.log('\n--- 6. package-lock.json ---');

console.log(`
package-lock.json の役割:
  - 依存関係の正確なバージョンを固定
  - チームで同じバージョンを使用できる
  - インストールを高速化

重要なポイント:
  ✓ Git にコミットする（チームで共有）
  ✓ 手動で編集しない
  ✓ npm install で自動更新される
  ✗ .gitignore に追加しない
`);

// ========================================
// 7. node_modules
// ========================================
console.log('--- 7. node_modules ---');

console.log(`
node_modules/:
  - インストールされたパッケージが格納される
  - package.json と package-lock.json から再現可能

重要なポイント:
  ✓ .gitignore に追加する（Git に含めない）
  ✓ npm install で再インストール可能
  ✗ 直接編集しない
`);

// ========================================
// 8. グローバル vs ローカル インストール
// ========================================
console.log('--- 8. グローバル vs ローカル インストール ---');

console.log(`
ローカルインストール（推奨）:
  npm install typescript
  → ./node_modules/ にインストール
  → プロジェクトごとにバージョン管理
  → npx tsc で実行

グローバルインストール:
  npm install -g typescript
  → システム全体にインストール
  → どこからでも tsc コマンドが使える
  → バージョン競合の可能性あり

推奨: ローカルインストール + npx
  npx tsc --version
  npx eslint src/
`);

// ========================================
// 9. 実践: プロジェクトのセットアップ手順
// ========================================
console.log('--- 9. 実践: プロジェクトのセットアップ手順 ---');

console.log(`
新規 TypeScript プロジェクトの作成:

1. ディレクトリ作成
   mkdir my-project && cd my-project

2. npm 初期化
   npm init -y

3. TypeScript インストール
   npm install -D typescript @types/node ts-node

4. tsconfig.json 作成
   npx tsc --init

5. ディレクトリ構成
   mkdir src
   touch src/index.ts

6. package.json の scripts を設定
   "scripts": {
     "dev": "ts-node src/index.ts",
     "build": "tsc",
     "start": "node dist/index.js"
   }

7. 開発開始
   npm run dev
`);

console.log('\n--- 実行完了 ---');
