# TOWALINK コーポレートサイト

TOWALINK合同会社のコーポレートサイトです。Next.js（App Router）+ TypeScript で構築し、日英バイリンガルに対応しています。

## ページ構成

| パス | 内容 |
| --- | --- |
| `/` | `/ja` へリダイレクト |
| `/ja` / `/en` | トップページ |
| `/ja/services` / `/en/services` | 事業内容 |
| `/ja/company` / `/en/company` | 会社概要 |
| `/ja/contact` / `/en/contact` | お問い合わせ |
| `/ja/privacy` / `/en/privacy` | プライバシーポリシー |

## ローカル開発

```bash
npm install
npm run dev
```

`http://localhost:3000` で確認できます。

```bash
npm run build   # 本番ビルド
npm run start   # 本番サーバー
```

## Vercel へのデプロイ

### 1. リポジトリを Vercel に接続

1. [Vercel](https://vercel.com) にログインし、**Add New → Project** を選択
2. このリポジトリ（GitHub: `towa-link/towa-link-site`）を Import
3. Framework Preset が **Next.js** と検出されることを確認
4. Build Command / Output Directory はデフォルトのままで問題ありません
5. **Deploy** を実行

### 2. 独自ドメイン `towa-link.co.jp` の設定

デプロイ完了後、Vercel プロジェクトの **Settings → Domains** で設定します。

1. `towa-link.co.jp` を入力して Add
2. `www.towa-link.co.jp` も追加（www 付きを `towa-link.co.jp` へリダイレクトするかは Vercel の案内に従う）
3. Vercel が表示する DNS レコードを、ドメインのネームサーバー（DNS 管理画面）に設定します：

| タイプ | Name | Value |
| --- | --- | --- |
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

> 既に DNS を取得済みとのことなので、管理画面で上記レコードを追加・既存レコードを書き換えてください。反映には最大 24〜48 時間かかる場合があります。
>
> ネームサーバー自体を Vercel に変更する方法もあります。その場合は Vercel が指定する 2 つのネームサーバーをドメイン登録業者側で設定します。

4. 証明書（HTTPS）は Vercel が自動で発行します。

### 3. お問い合わせフォームの有効化

初期状態では、フォーム送信時にメールアプリが起動する `mailto` 方式で動作します。フォームサービス経由で送信する場合は以下を設定します。

1. [Formspree](https://formspree.io/) でアカウントを作成し、新しいフォームを作成
2. 発行されたフォーム ID（例 `xyzabc12`）を取得
3. Vercel プロジェクトの **Settings → Environment Variables** で以下を追加：

| Key | Value |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ID` | 発行されたフォーム ID |

4. 再デプロイすると、フォーム送信が Formspree 経由で `info@towa-link.co.jp` に届きます。

## 会社情報の管理

会社情報・文言は `src/lib/i18n.ts` に集約しています。日英どちらの文案もこのファイルで編集できます。

- 事業目的は登記記載内容をそのまま掲載しています
- 代表社員の住所は個人情報保護のため掲載していません

## ロゴ

`src/components/Logo.tsx` に SVG で実装しています（案A / Nexus）。色は `--navy`（`#1565c0`）と `--teal`（`#1e88e5`）で、`src/app/globals.css` の `:root` で定義しています。明るい青系の配色です。
