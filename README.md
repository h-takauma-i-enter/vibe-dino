# 🦕 Vibe Dino

スペースキーでジャンプして障害物を避ける、楽しい恐竜ゲーム！

![React](https://img.shields.io/badge/React-18.3.1-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-blue.svg)
![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-latest-38B2AC.svg)

## 🎮 ゲーム概要

Vibe Dinoは、ブラウザで楽しめるシンプルな恐竜ジャンプゲームです。スペースキーを押して恐竜を操作し、さまざまな障害物を避けながらできるだけ高いスコアを目指しましょう！

### ✨ 特徴

- 🦕 **直感的な操作**: スペースキー一つでプレイ可能
- 🎯 **やりこみ要素**: ハイスコア記録・自動難易度調整
- 🎨 **美しいUI**: Tailwind CSSによるレスポンシブデザイン
- ⚡ **高性能**: Reactフックによる最適化されたパフォーマンス
- 🧪 **信頼性**: 包括的なテストカバレッジ

## 🚀 クイックスタート

### 前提条件

- Node.js (v18以上推奨)
- npm または yarn

### インストール・実行

```bash
# リポジトリをクローン
git clone https://github.com/h-takauma-i-enter/vibe-dino.git
cd vibe-dino

# クライアントディレクトリに移動
cd dino-app/client

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで `http://localhost:5173` にアクセスしてゲームを楽しもう！

## 🎯 遊び方

1. **ゲーム開始**: 「🎮 ゲーム開始」ボタンをクリック
2. **ジャンプ**: スペースキーで恐竜をジャンプさせる
3. **障害物を避ける**: 🌵🪨🌲🚧⚡ の障害物に当たらないように注意！
4. **スコアアップ**: 時間の経過とともにスコアが上昇
5. **難易度上昇**: スコアが100点ごとに上がるとゲームスピードが加速

### 🏆 ハイスコア

- ハイスコアは自動的にローカルストレージに保存されます
- 新記録達成時は特別な演出があります！

## 🛠️ 開発

### 技術スタック

- **Frontend**: React 18.3.1 + TypeScript 5.7.2
- **Build Tool**: Vite 6.0.5
- **Styling**: Tailwind CSS
- **Testing**: Vitest + Testing Library
- **Code Quality**: Biome (Linting + Formatting)

### 開発コマンド

```bash
cd dino-app/client

# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# テスト実行
npm run test

# テストUIで実行
npm run test:ui

# リント・フォーマット実行
npm run check

# リント修正
npm run lint:fix

# フォーマット実行
npm run format
```

### プロジェクト構造

```
vibe-dino/
├── dino-app/
│   ├── client/              # React フロントエンドアプリ
│   │   ├── src/
│   │   │   ├── App.tsx     # メインゲームコンポーネント
│   │   │   ├── main.tsx    # エントリーポイント
│   │   │   ├── App.test.tsx # テストファイル
│   │   │   └── app.css     # カスタムスタイル
│   │   └── package.json    # 依存関係・スクリプト
│   └── server/              # 将来のサーバーサイド実装
├── README.md               # このファイル
└── AGENTS.md              # AI開発者向け情報
```

## 🧪 テスト

プロジェクトには包括的なテストスイートが含まれています：

```bash
# テスト実行
npm run test

# カバレッジ付きテスト実行
npm run test:run

# ウォッチモードでテスト実行
npm run test:ui
```

## 🎨 コードスタイル

このプロジェクトでは[Biome](https://biomejs.dev/)を使用してコード品質を維持しています：

- **フォーマット**: 自動的なコード整形
- **リント**: コード品質チェック
- **型チェック**: TypeScriptによる型安全性

```bash
# コード品質チェック実行
npm run check
```

## 🤝 コントリビューション

バグ報告、機能要求、プルリクエストをお待ちしています！

### 貢献の手順

1. プロジェクトをフォーク
2. フィーチャーブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'feat: add amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

### 開発ガイドライン

- TypeScriptの型定義を必ず追加
- テストケースを新機能に合わせて追加
- Biomeの設定に従ったコードスタイルを維持
- コミットメッセージはConventional Commitsに従う

## 📝 ライセンス

このプロジェクトはMITライセンスの下で公開されています。詳細は[LICENSE](LICENSE)ファイルをご覧ください。

## 🎉 楽しんでください！

Vibe Dinoを楽しんでいただき、ありがとうございます！質問やフィードバックがありましたら、お気軽にIssueを作成してください。

---

**Happy Gaming! 🦕✨**