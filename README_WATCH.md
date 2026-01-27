# 高速開発環境のセットアップ

Gulpよりも高速なファイル監視システムです。

## 必要な拡張機能

VSCodeの拡張機能「Live Sass Compiler」をインストールしてください。

- 拡張機能ID: `glenn2223.live-sass`
- [マーケットプレイスリンク](https://marketplace.visualstudio.com/items?itemName=glenn2223.live-sass)

## 使い方

### 1. 初回ビルド（必要な場合のみ）

まだテーマファイルが生成されていない場合は、一度Gulpでビルドします。

```bash
npm run build
```

### 2. 開発サーバーの起動

以下の2つを起動します。

#### A. Live Sass Compilerの起動

VSCodeの下部のステータスバーにある **「Watch Sass」** ボタンをクリックします。

- SCSSファイルが自動でコンパイルされます
- 保存すると即座にCSSが生成されます
- CSSの変更はブラウザに注入されるため、ページリロードが不要です（超高速！）

#### B. ファイル監視とBrowser Syncの起動

ターミナルで以下のコマンドを実行します。

```bash
npm run watch
```

これにより：
- PHPファイルの変更を監視してコピー & ブラウザリロード
- JSファイルの変更を監視してコピー & ブラウザリロード
- 画像ファイルの変更を監視してコピー & ブラウザリロード
- CSSファイルの変更を監視してブラウザに注入（リロードなし）

### 3. 開発開始

これで準備完了です！ファイルを編集すると自動的に反映されます。

## 各ファイルの反映速度

- **SCSS変更**: 保存 → 即座にコンパイル → CSSが注入（ページリロードなし）⚡️
- **PHP変更**: 保存 → 即座にコピー → ブラウザリロード 🚀
- **JS変更**: 保存 → 即座にコピー → ブラウザリロード 🚀
- **画像変更**: 保存 → 即座にコピー → ブラウザリロード 🚀

## Gulpとの比較

### 従来のGulp
```
SCSS変更 → Gulp起動 → sassGlob → sass → postcss → ファイル書き込み → browserSync.reload
（約2-3秒）
```

### 新しい方法
```
SCSS変更 → Live Sass Compiler → CSSに注入
（約0.5秒）
```

## トラブルシューティング

### CSSが反映されない

1. Live Sass Compilerが起動しているか確認（VSCode下部に「Watching...」と表示）
2. `npm run watch` が起動しているか確認
3. ブラウザのキャッシュをクリアしてリロード（Cmd + Shift + R）

### Browser Syncが起動しない

- `http://localhost:10044/` が正しいか確認
- ポート番号が違う場合は `watch.js` の `proxy` 設定を変更

### ファイルが反映されない

- 保存されているか確認（VSCodeの自動保存を有効にすると便利）
- ターミナルにエラーが出ていないか確認

## 停止方法

- **Live Sass Compiler**: VSCode下部の「Watching...」をクリック
- **watch.js**: ターミナルで `Ctrl + C`

## 本番ビルド

本番用のビルドは従来通りGulpを使用します。

```bash
npm run build
```
