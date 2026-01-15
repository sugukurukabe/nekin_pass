# NenkinBack - 脱退一時金申請サポート

日本で働いた外国人向けの脱退一時金（年金返還金）申請サポートサービス。

## 🚀 クイックスタート

### 1. 必要なもの

- Node.js 18.17以上
- npm または yarn または pnpm

### 2. セットアップ

```bash
# プロジェクトフォルダに移動
cd nenkinback-project

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで http://localhost:3000 を開く

### 3. Cursorで開く

```bash
# Cursorでプロジェクトを開く
cursor .
```

## 📁 プロジェクト構造

```
nenkinback-project/
├── src/
│   ├── app/
│   │   └── [locale]/           # 多言語ルーティング
│   │       ├── layout.tsx      # ルートレイアウト
│   │       └── page.tsx        # ホームページ
│   ├── components/
│   │   ├── ui/                 # 汎用UIコンポーネント
│   │   │   └── Button.tsx
│   │   └── landing/            # ランディングページ用
│   │       ├── Header.tsx
│   │       ├── LanguageModal.tsx
│   │       └── LandingSections.tsx
│   ├── lib/
│   │   └── utils.ts            # ユーティリティ関数
│   ├── types/
│   │   └── index.ts            # 型定義
│   ├── i18n/
│   │   ├── index.ts            # i18n設定
│   │   └── messages/           # 翻訳ファイル
│   │       ├── ja.json
│   │       └── en.json
│   └── middleware.ts           # Next.jsミドルウェア
├── .cursorrules                # Cursor AI向け設定
├── tailwind.config.ts          # Tailwind設定
├── next.config.mjs             # Next.js設定
└── package.json
```

## 🎨 技術スタック

| 技術 | 用途 |
|------|------|
| **Next.js 14** | フレームワーク（App Router） |
| **TypeScript** | 型安全性 |
| **Tailwind CSS** | スタイリング |
| **next-intl** | 多言語対応（14言語） |
| **React Hook Form + Zod** | フォームバリデーション |
| **Framer Motion** | アニメーション |

## 🌐 対応言語（14言語）

| コード | 言語 |
|--------|------|
| ja | 日本語 |
| en | English |
| vi | Tiếng Việt |
| id | Bahasa Indonesia |
| tl | Filipino |
| zh | 中文 |
| my | မြန်မာ |
| ne | नेपाली |
| km | ភាសាខ្មែរ |
| th | ไทย |
| mn | Монгол |
| pt | Português |
| es | Español |
| ko | 한국어 |

## 📝 開発ガイド

### 新しい言語を追加

1. `src/i18n/index.ts` の `locales` 配列に追加
2. `src/i18n/messages/` に `{locale}.json` を作成
3. `languageInfo` に言語情報を追加

### 新しいページを追加

```tsx
// src/app/[locale]/new-page/page.tsx
import { useTranslations } from 'next-intl';

export default function NewPage() {
  const t = useTranslations('newPage');
  return <div>{t('title')}</div>;
}
```

### コンポーネント作成規則

- Server Component: デフォルト
- Client Component: `'use client'` を先頭に記述
- Props: `interface XxxProps { ... }` で定義

## 🔧 Cursor AI Tips

`.cursorrules` ファイルにプロジェクト固有のルールを記載済み。
Cursorは自動的にこのルールを読み込んで、コード生成時に適用します。

主なルール:
- TypeScript strict mode
- Tailwindでのスタイリング
- 多言語対応（テキスト直書き禁止）
- コンポーネントはアロー関数

## 📦 本番デプロイ

### Vercel（推奨）

```bash
# Vercel CLIをインストール
npm i -g vercel

# デプロイ
vercel
```

### Cloud Run

```bash
# ビルド
npm run build

# Dockerイメージ作成
docker build -t nenkinback .

# Cloud Runにデプロイ
gcloud run deploy nenkinback --source .
```

## 📄 ライセンス

Copyright © 2026 SUGUKURU Co., Ltd.

---

## 次のステップ

Cursorで以下を依頼してみてください：

1. 「資格確認ページ（eligibility）を作成して」
2. 「登録フォームをReact Hook Form + Zodで実装して」
3. 「書類準備ページを作成して」
4. 「Stripeの決済フローを追加して」
5. 「残りの12言語の翻訳ファイルを作成して」
