# NenkinBack デプロイメントガイド

## Vercelへのデプロイ手順

### 1. Vercelアカウント作成
1. https://vercel.com にアクセス
2. GitHubアカウントで登録
3. 無料プランで開始（後でProにアップグレード可能）

### 2. プロジェクトのインポート
1. Vercelダッシュボードで「Add New Project」をクリック
2. GitHubリポジトリ `SUGUKURU-CO-LTD/nenkin3` を選択
3. フレームワークプリセット: **Next.js** が自動検出される
4. ルートディレクトリ: `nenkinback-project` を指定

### 3. 環境変数の設定
Vercelダッシュボードの「Environment Variables」セクションで以下を設定:

#### 必須（Phase 1）
```
NEXT_PUBLIC_APP_URL=https://nenkinback.vercel.app
```

#### Phase 2で追加
```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
SUPABASE_SERVICE_ROLE_KEY=xxxxx

# Google OAuth
GOOGLE_CLIENT_ID=xxxxx
GOOGLE_CLIENT_SECRET=xxxxx
NEXTAUTH_URL=https://nenkinback.vercel.app
NEXTAUTH_SECRET=xxxxx（openssl rand -base64 32で生成）

# Stripe
STRIPE_SECRET_KEY=sk_live_xxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Resend
RESEND_API_KEY=re_xxxxx

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXX
```

#### Phase 3で追加
```
# Claude API
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

### 4. デプロイ実行
1. 「Deploy」ボタンをクリック
2. ビルドログを確認（約2-3分）
3. デプロイ完了後、URLが発行される: `https://nenkinback.vercel.app`

### 5. カスタムドメインの設定（推奨）
1. Vercelダッシュボードの「Settings」→「Domains」
2. 独自ドメイン（例: nenkinback.com）を追加
3. DNSレコードを設定（VercelのネームサーバーまたはCNAME）
4. SSL証明書が自動発行される（Let's Encrypt）

## 継続的デプロイ（CD）
- `main` ブランチへのプッシュで自動デプロイ
- プレビューデプロイ: Pull Request作成時に自動生成
- ロールバック: Vercelダッシュボードから過去のデプロイに即座に戻せる

## パフォーマンス最適化
- Edge Network: 世界中のCDNで配信
- 画像最適化: Next.js Image Optimizationが自動適用
- ISR（Incremental Static Regeneration）: 静的ページの段階的再生成

## モニタリング
- Vercel Analytics: リアルタイムアクセス解析
- Vercel Speed Insights: Core Web Vitals測定
- Vercel Logs: サーバーログ確認

## トラブルシューティング

### ビルドエラー
```bash
# ローカルで確認
npm run build

# 型チェック
npm run type-check
```

### 環境変数が反映されない
- Vercelダッシュボードで再デプロイ
- 環境変数のスコープを確認（Production/Preview/Development）

### 404エラー
- `next.config.mjs` の `i18n` 設定を確認
- `middleware.ts` のロケールルーティングを確認

## コスト管理
- **無料プラン**: 100GB帯域幅/月、無制限デプロイ
- **Pro プラン**: $20/月、1TB帯域幅、優先サポート
- 想定: 月間10万PV → 約30GB帯域幅 → 無料プランで十分

## セキュリティ
- 環境変数は暗号化保存
- HTTPS強制（自動）
- DDoS保護（Vercel標準）
- Cloudflare追加推奨（Phase 4）
