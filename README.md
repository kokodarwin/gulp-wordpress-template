# WordPressコーディングテンプレート（PCファースト・Gulp高速版）

> [!IMPORTANT]
> ## 📖 まずこのREADMEを最後まで読んでください
> このテンプレートを使う前に、**必ずこのREADMEを最後まで読んでください。**
> 環境構築の方法、案件ごとの初期設定、ファイルの置き場所、本番アップの手順など、迷わず使うために必要なことが全て書いてあります。
> 分からないことは、READMEをAI（Claude Code / Cursor）に読み込ませて質問すれば解決できます。

このテンプレートは、WordPressサイトのテーマ制作を効率よく行うための開発環境です。

---

## このREADMEの使い方

**このREADMEをAIに読み込ませて、AIに質問しながら使い方を学ぶことを推奨します。**

推奨ツールは **Claude Code**（ターミナルで動くAIツール）または **Cursor**（AIエディタ）です。

- **Claude Code の場合**: このプロジェクトのフォルダで `claude` と打って起動するだけで、READMEを自動で読み込みます。そのまま「使い方を教えて」と聞けばOKです。
- **Cursor の場合**: このプロジェクトをCursorで開き、チャット（Cmd+L）に「READMEを読んで使い方を教えて」と聞いてください。

---

## 目次

1. [環境構築（初めての方）](#1-環境構築初めての方)
2. [案件ごとの初期設定](#2-案件ごとの初期設定)
3. [開発の始め方](#3-開発の始め方)
4. [フォルダ構成](#4-フォルダ構成)
5. [ファイルの置き場所ルール](#5-ファイルの置き場所ルール)
6. [SCSSファイルの書き方](#6-scssファイルの書き方)
7. [foundation（基盤設定）の使い方](#7-foundation基盤設定の使い方)
8. [layout（レイアウト）一覧](#8-layoutレイアウト一覧)
9. [component（コンポーネント）一覧](#9-componentコンポーネント一覧)
10. [utility（ユーティリティ）一覧](#10-utilityユーティリティ一覧)
11. [本番アップの手順](#11-本番アップの手順)
12. [コマンド一覧](#12-コマンド一覧)
13. [トラブルシューティング](#13-トラブルシューティング)

---

## 1. 環境構築（初めての方）

**環境構築はAIに全部やってもらいましょう。** 自分でコマンドを覚える必要はありません。

この環境を動かすには「Node.js」と「Local」（WordPress用のローカルサーバー）が必要ですが、セットアップもAIが案内してくれます。

Claude Code または Cursor、どちらか好きな方を使ってください。

---

### 方法A: Claude Codeを使う場合（推奨）

Claude Codeはターミナルで動くAIツールです。環境構築からコーディング補助まで、何でも自動でやってくれます。

#### STEP 1: Claude Proに契約する

Claude Codeを使うには **Claude Pro**（月額$20 / 約3,000円）の契約が必要です。

1. ブラウザで [claude.ai](https://claude.ai) を開く
2. アカウントがない方は「Sign Up」から新規登録（Googleアカウントが簡単です）
3. ログイン後、左下のアイコン →「プランをアップグレード」→「Pro」を選んで契約

#### STEP 2: Claude Codeをインストールする

ターミナルを開いて（Macの場合「アプリケーション」→「ユーティリティ」→「ターミナル」）、以下をコピペしてEnterを押してください。

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

1〜2分で完了します。

#### STEP 3: インストールを確認する

以下をコピペしてEnterを押してください。

```bash
claude --version
```

バージョン番号（例: `2.1.104`）が表示されたらインストール成功です。

「command not found」と出た場合は、ターミナルを一度閉じてもう一度開いてから、同じコマンドを試してください。

#### STEP 4: ログインする

以下をコピペしてEnterを押してください。

```bash
claude
```

初回はブラウザが開きます。STEP 1で作ったアカウントでログインして「Authorize」をクリック。ブラウザに「Success!」と出たら、ターミナルに戻ってください。

#### STEP 5: このプロジェクトの環境を構築する

ターミナルでこのテンプレートのフォルダに移動して、Claude Codeを起動します。

```bash
cd このテンプレートのフォルダパス
claude
```

Claude Codeが起動したら、以下のように伝えてください：

> 「このプロジェクトの開発環境をセットアップして、開発サーバーを起動して」

Claude Codeが以下を全て自動で実行します：
1. Node.jsが入っていなければインストール
2. `npm i`（必要なパッケージを全てインストール）
3. `npm run dev`（開発サーバーを起動）

**これで環境構築は完了です。**

---

### 方法B: Cursorを使う場合

すでにCursorを使っている方は、Cursorからでも同じことができます。

#### STEP 1: このプロジェクトをCursorで開く

Cursorでこのテンプレートのフォルダを開いてください。

#### STEP 2: ターミナルを開く

Cursor内でターミナルを開きます（`control + `` ` `` または画面上部の「ターミナル」→「新しいターミナル」）。

#### STEP 3: AIチャットに環境構築を頼む

Cursorのチャット（`Cmd + L`）またはComposer（`Cmd + I`）を開いて、以下のように伝えてください：

> 「このプロジェクトの開発環境をセットアップして。Node.jsが入っていなければインストールから、npm iして、npm run devで開発サーバーを起動するところまでお願い」

AIが手順を案内してくれるので、指示に従って進めてください。

**これで環境構築は完了です。**

---

## 2. 案件ごとの初期設定

新しい案件を始めるとき、`gulpfile.js` の2箇所を変更してください。

### テーマ名の変更

`gulpfile.js` の33行目にあるテーマ名を、案件のテーマ名に変更します。

```javascript
// gulpfile.js 33行目
const themeName = "the-earth-lp";  // ← ここを案件のテーマ名に変更
```

この名前のフォルダが、同じ階層に自動で出力されます。

### プロキシURLの変更

`gulpfile.js` のBrowserSync設定にあるURLを、Localで作成したサイトのURLに変更します。

```javascript
// gulpfile.js 119行目
proxy: "http://localhost:10044/",  // ← ここをLocalのサイトURLに変更
```

LocalのサイトURLは、Localアプリの「Site Host」で確認できます。

### WordPressでテーマを有効化する

1. `npm run dev` を実行すると、同じ階層にテーマフォルダが出力されます
2. WordPressの管理画面（`/wp-admin`）にログイン
3.「外観」→「テーマ」から、出力されたテーマを有効化

---

## 3. 開発の始め方

```bash
npm run dev
```

これだけで開発サーバーが起動します。ファイルを保存すると、ブラウザに自動で反映されます。

- **SCSSを保存** → 自動でCSSにコンパイル → ブラウザに即反映（リロードなし）
- **PHPを保存** → 自動でテーマフォルダにコピー → ブラウザが自動リロード
- **JSを保存** → 自動でテーマフォルダにコピー → ブラウザが自動リロード
- **画像を追加** → 自動でテーマフォルダにコピー → ブラウザが自動リロード

開発中は画像圧縮をスキップしているため、高速に動作します。

---

## 4. フォルダ構成

```
テーマフォルダ/
├── src/                        ← ここでコーディングする
│   ├── php/                    ← PHPテンプレートファイル
│   │   ├── header.php
│   │   ├── footer.php
│   │   ├── front-page.php
│   │   ├── functions.php
│   │   ├── style.css           ← テーマ情報（WordPress必須）
│   │   └── ...
│   ├── scss/                   ← SCSSファイル
│   │   ├── style.scss          ← メインのSCSS
│   │   ├── foundation/         ← 基盤設定（変数・リセット・mixin等）
│   │   ├── layout/             ← レイアウト（ヘッダー・インナー・セクション余白）
│   │   └── object/
│   │       ├── component/      ← コンポーネント（ボタン・見出し等）
│   │       ├── utility/        ← ユーティリティ（余白・フォント等）
│   │       └── project/        ← 案件固有のスタイル（ここに追加していく）
│   ├── js/                     ← JavaScriptファイル
│   │   └── script.js           ← 自分で書くJS
│   ├── img/                    ← 画像ファイル
│   └── copy/                   ← そのままテーマフォルダにコピーされるファイル
│       └── css/                ← プラグインのCSS
│
├── ../テーマ名/                 ← 出力先（WordPressが読み込むテーマ）
├── gulpfile.js
├── package.json
└── README.md
```

---

## 5. ファイルの置き場所ルール

### PHPテンプレートファイル
`src/php/` に置いてください。WordPressのテンプレート階層に従います。
```
src/php/header.php
src/php/footer.php
src/php/front-page.php
src/php/page-contact.php
src/php/single.php
src/php/functions.php
src/php/style.css          ← テーマ情報ファイル（WordPress必須）
```

### SCSSファイル（自分で作るもの）
`src/scss/object/project/` に置いてください。ファイル名は `_p-` で始めます。
```
src/scss/object/project/_p-header.scss
src/scss/object/project/_p-footer.scss
src/scss/object/project/_p-mv.scss
```

### 画像ファイル
`src/img/` に置いてください。フォルダ分けも自由です。
```
src/img/mainvisual.jpg
src/img/common/logo.svg
src/img/top/section1.jpg
```

### 動画ファイル
`src/img/` の中に置いてください。フォルダ分けも自由です。対応形式は mp4, webm, mov, avi, ogv です。
```
src/img/hero.mp4
src/img/movie/background.mp4
```
動画ファイルは画像圧縮の対象外で、そのままテーマフォルダにコピーされます。

### プラグインのCSS
`src/copy/css/` に置いてください。
```
src/copy/css/swiper-bundle.min.css
```

### JavaScriptファイル
`src/js/` に置いてください。自分で書くコードは `script.js` に記述します。
```
src/js/script.js
```

---

## 6. SCSSファイルの書き方

### 必ず先頭に書くこと

SCSSファイルを新しく作ったら、**先頭に必ず以下の1行を書いてください。**

```scss
@use "foundation" as *;
```

この1行を書くことで、変数（`$inner` など）、mixin（`mq()` など）、関数（`rem()` など）が使えるようになります。

**書き忘れるとコンパイルエラーになります。**

### SCSSファイルの例

```scss
@use "foundation" as *;

.p-header {
  padding: rem(20) 0;
  background-color: #fff;

  @include mq("md") {
    padding: rem(10) 0;
  }
}
```

### style.scss への追加は不要

`style.scss` ではワイルドカード（`**`）で自動読み込みしているため、`src/scss/object/project/` にファイルを追加するだけで自動的に読み込まれます。**style.scss を編集する必要はありません。**

---

## 7. foundation（基盤設定）の使い方

foundationには、プロジェクト全体で使う設定がまとまっています。

### _variables.scss — 変数の設定

案件ごとにここを編集して、プロジェクトに合わせた設定にします。

#### インナー幅
```scss
$inner: 1214px;          // コンテンツの最大幅
$padding-pc: 25px;       // PC時の左右余白
$padding-sp: 20px;       // SP時の左右余白
```

#### ブレイクポイント
```scss
$breakpoints: (
  sm: 600,    // スマホ
  md: 767,    // タブレット（SPとPCの切り替え地点）
  lg: 1024,   // デスクトップ
  xl: 1440,   // ワイドスクリーン
);
```

#### フォント
```scss
$base-font-family: 'Zen Kaku Gothic New', sans-serif;    // メインフォント
$second-font-family: 'Noto Serif JP', serif;             // サブフォント（明朝体）
$third-font-family: 'Plus Jakarta Sans', sans-serif;     // アクセントフォント（英字）

$regular: 400;
$semibold: 500;
$bold: 700;
```

#### 色
```scss
$black: #000;
$text: #222;         // 本文の文字色
$white: #fff;
$theme: #F20003;     // テーマカラー（案件ごとに変更）
$navy: #032D69;      // サブカラー
$gray1: #D9D9D9;
$gray2: #F1F1F1;
$gray3: #F5F5F3;
$orange: orange;
$green: #00A651;
```

#### 余白
```scss
$space-xs: rem(10);
$space-sm: rem(20);
$space-md: rem(30);
$space-lg: rem(50);
$space-xl: rem(100);
```

#### ボーダー
```scss
$border-radius: rem(8);
$border-width: 1px;
$border-color: $gray1;
```

#### box-shadow
```scss
$box: 6px 6px 16px rgba($color: #000000, $alpha: 0.16);
```

#### z-index
```scss
$layer: (
  modal: 100,
  hamburger: 60,
  spNav: 55,
  header: 50,
  toTop: 30,
  default: 1
);
```

### _functions.scss — 関数

#### `rem()` — pxをremに変換
```scss
font-size: rem(16);       // → 1rem
padding: rem(20) rem(30); // → 1.25rem 1.875rem
```

#### `vw()` — pxをvwに変換（レスポンシブ用）
```scss
font-size: vw(375, 16);  // 375px基準で16pxをvwに変換
```

### _mixin.scss — メディアクエリ

#### `mq()` — ブレイクポイントの切り替え
```scss
.example {
  font-size: rem(20);       // PC時

  @include mq("md") {
    font-size: rem(16);     // 767px以下（スマホ時）
  }

  @include mq("lg") {
    font-size: rem(18);     // 1024px以下
  }
}
```

---

## 8. layout（レイアウト）一覧

### `.l-inner` — コンテンツの横幅を制限する
コンテンツを中央揃えにして、最大幅を制限します。ほぼ全てのセクションで使います。

```html
<section>
  <div class="l-inner">
    ここにコンテンツ
  </div>
</section>
```
- 幅: 1264px（max-width: 100%）
- 左右余白: PC 25px / SP 20px
- 中央揃え（margin: 0 auto）

### `.l-sec` — セクションの上下余白
セクション間の余白を統一します。

```html
<section class="l-sec">
  <div class="l-inner">
    ...
  </div>
</section>
```
- PC: 上 60px / 下 80px
- SP: 上 80px / 下 100px

### `.l-sec01` — セクションの上下余白（バリエーション）
- PC: 上 56px / 下 110px
- SP: 上 72px / 下 92px

---

## 9. component（コンポーネント）一覧

コンポーネントは、サイト内で繰り返し使うパーツです。クラス名は `c-` で始まります。

### `.c-btn` — ボタン
ボタンのベーススタイルです。案件に合わせてカスタマイズしてください。
```html
<a href="#" class="c-btn">ボタンテキスト</a>
```

### `.c-cat` — カテゴリラベル
記事やコンテンツのカテゴリ表示に使う小さなラベルです。
```html
<span class="c-cat">お知らせ</span>
```
- 最小幅: 100px
- 文字サイズ: 12px
- 背景色: テーマカラー（赤）
- 文字色: 白

### `.c-column2` / `.c-column3` / `.c-column4` — カラムレイアウト
コンテンツを横並びにします。SPでは全て1カラムになります。

```html
<!-- 2カラム -->
<div class="c-column2">
  <div>左</div>
  <div>右</div>
</div>

<!-- 3カラム -->
<div class="c-column3">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</div>

<!-- 4カラム -->
<div class="c-column4">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
</div>
```
- `.c-column2`: PCは2列 / SPは1列
- `.c-column2--gap60`: 2列・余白60px
- `.c-column3`: PCは3列・余白40px / SPは1列
- `.c-column4`: PCは4列・余白40px / SPは1列
- `.c-column4--sp2`: PCは4列 / SPは2列

### `.c-headline` — セクション見出し
大きな英字のラベル + タイトル + サブタイトルで構成される見出しです。

```html
<div class="c-headline">
  <span class="c-headline__label">ABOUT</span>
  <h2 class="c-headline__title">タイトルテキスト</h2>
  <p class="c-headline__subtitle">サブタイトル</p>
</div>
```
- ラベル: 英字、薄い透過文字（Plus Jakarta Sans）
- タイトル: PC 36px / SP 24px
- サブタイトル: テーマカラー背景
- `--white`: 白文字バリエーション

### `.c-hoverRun` — ホバーで下線が左から伸びる
リンクテキストにホバーすると、下線が左から右に伸びるアニメーションです。
```html
<a href="#" class="c-hoverRun">リンクテキスト</a>
```
- アニメーション: 0.5秒
- PC（768px以上）のみ動作

### `.c-hoverUnderBar` — ホバーで下線がフェードイン
ホバーすると下線がふわっと表示されます。
```html
<a href="#" class="c-hoverUnderBar">リンクテキスト</a>
```
- アニメーション: 0.5秒
- PC（768px以上）のみ動作

### `.c-hoverUnderline` — ホバーで下線がフェードイン
`.c-hoverUnderBar` と似ていますが、より短いアニメーションです。
```html
<a href="#" class="c-hoverUnderline">リンクテキスト</a>
```
- アニメーション: 0.3秒
- PC（768px以上）のみ動作

### `.c-underBar` — 常に下線あり（ホバーで消える）
常時下線が表示され、ホバーで消えるスタイルです。
```html
<a href="#" class="c-underBar">リンクテキスト</a>
```
- 下線色: #333
- ホバーで消える（0.5秒）
- PC（768px以上）のみ動作

### `.c-imgZoom` — 画像ホバーでズーム
ホバーすると画像が拡大します。
```html
<div class="c-imgZoom">
  <img src="./img/sample.jpg" alt="">
</div>
```
- ホバー時: 1.2倍に拡大
- アニメーション: 0.8秒

### `.c-imgHover` — 画像ホバーで切り替え
2枚の画像を用意し、ホバーで切り替えます。アイコンの色違い切り替えなどに使います。
```html
<div class="c-imgHover">
  <img src="./img/icon.png" alt="">
  <img src="./img/icon-hover.png" alt="">
</div>
```
- 画像サイズ: 36px
- ホバー時: 2枚目の画像がフェードイン
- PC（769px以上）のみ動作

### `.c-link` — 矢印付きリンク
テキストの右にリンク矢印アイコンがつきます。
```html
<a href="#" class="c-link">リンクテキスト</a>
```
- アイコン: `img/common/link.svg` を用意してください
- アイコンサイズ: 10px

### `.c-marker` — テキストマーカー（蛍光ペン風）
テキストに黄色いマーカーを引いたようなスタイルです。
```html
<span class="c-marker">強調したいテキスト</span>
```
- 色: 黄色（#FCF65F）
- 下30%にマーカーが入る

### `.c-tag` — タグ
枠線付きのタグ表示です。
```html
<span class="c-tag">タグテキスト</span>
```

---

## 10. utility（ユーティリティ）一覧

ユーティリティは、HTMLのクラスで直接スタイルを当てる便利なクラスです。`u-` で始まります。全て `!important` 付きです。

### フォントサイズ — `.u-font○○`
```html
<p class="u-font14">14pxのテキスト</p>
<p class="u-font16">16pxのテキスト</p>
<p class="u-font18">18pxのテキスト</p>
<p class="u-font20">20pxのテキスト</p>
<p class="u-font22">22pxのテキスト</p>
<p class="u-font24">24pxのテキスト</p>
<p class="u-font28">28pxのテキスト</p>
<p class="u-font32">32pxのテキスト</p>
<p class="u-font40">40pxのテキスト</p>
```
18px以上はSP時に自動で小さくなります。

### フォントウェイト — `.u-w○○○`
```html
<p class="u-w300">細字（thin）</p>
<p class="u-w400">標準（regular）</p>
<p class="u-w500">やや太字（semibold）</p>
<p class="u-w700">太字（bold）</p>
<p class="u-w900">極太（black）</p>
```

### 行間（line-height）— `.u-lh○○`
```html
<p class="u-lh10">line-height: 1.0</p>
<p class="u-lh13">line-height: 1.3</p>
<p class="u-lh15">line-height: 1.5</p>
<p class="u-lh16">line-height: 1.6</p>
<p class="u-lh20">line-height: 2.0</p>
```

### 字間（letter-spacing）— `.u-ls○○`
```html
<p class="u-ls05">letter-spacing: 0.05em</p>
<p class="u-ls10">letter-spacing: 0.1em</p>
<p class="u-ls15">letter-spacing: 0.15em</p>
<p class="u-ls20">letter-spacing: 0.2em</p>
```

### 上余白（margin-top）— `.u-mt○○`
10px刻みで10〜200pxまで使えます。
```html
<div class="u-mt10">上に10pxの余白</div>
<div class="u-mt20">上に20pxの余白</div>
<div class="u-mt50">上に50pxの余白</div>
<div class="u-mt100">上に100pxの余白</div>
```

SP専用の余白もあります。SP時だけ余白を変えたいときに使います。
```html
<div class="u-mt100 u-mtSp50">PCは100px、SPは50px</div>
```

### テキスト揃え — `.u-text○○`
```html
<p class="u-textLeft">左揃え</p>
<p class="u-textCenter">中央揃え</p>
<p class="u-textRight">右揃え</p>
```

SP時だけ揃えを変えたいとき：
```html
<p class="u-textCenter u-textMdLeft">PCは中央、SPは左揃え</p>
```

テキスト色：
```html
<p class="u-text-red">テーマカラーのテキスト</p>
```

### ベーステキスト — `.u-base1` / `.u-base2`
```html
<p class="u-base1">見出し向け（18px / line-height:1.2 / letter-spacing:0.05em）</p>
<p class="u-base2">本文向け（18px / line-height:1.5 / letter-spacing:0.02em）</p>
```

### 表示切り替え — `.u-pc` / `.u-sp`
```html
<p class="u-pc">PCでのみ表示（767px以下で非表示）</p>
<p class="u-sp">SPでのみ表示（768px以上で非表示）</p>
```

### フレックスボックス — `.u-flex`
```html
<div class="u-flex">横並びになる</div>
```

### ボックスシャドウ — `.u-shadow`
```html
<div class="u-shadow">影がつく</div>
```

### ホバー透過 — `.u-hover`
```html
<a href="#" class="u-hover">ホバーで少し透ける（opacity: 0.6）</a>
```

---

## 11. 本番アップの手順

**開発中（`npm run dev`）は画像圧縮・WebP生成を行っていません。** 納品・本番サーバーへのアップロード前に、必ず以下のビルドコマンドを実行してください。これを忘れると、画像が未圧縮のままアップされてしまい、ページの表示速度が遅くなります。

### 1. 本番用ビルドを実行

```bash
npm run build
```

このコマンドで以下が実行されます：
- 画像の圧縮（PNG, JPEG, SVG, GIF）
- WebP画像の自動生成（PNG, JPEGから）
- CSSの圧縮・最適化（プロパティ並び替え・メディアクエリ統合）
- ソースマップの削除

### 2. テーマフォルダをアップロード

出力されたテーマフォルダ（`gulpfile.js` の `themeName` で指定した名前）の**中身**を、本番サーバーの `wp-content/themes/テーマ名/` にアップロードしてください。

### 3. WordPressでテーマを有効化

本番サーバーのWordPress管理画面（`/wp-admin`）にログインし、「外観」→「テーマ」からアップロードしたテーマを有効化してください。

---

## 12. コマンド一覧

| コマンド | 説明 |
|---------|------|
| `npm i` | パッケージインストール（初回のみ） |
| `npm run dev` | 開発サーバー起動（日常の開発はこれ） |
| `npm run build` | 本番用ビルド（画像圧縮・CSS最適化・WebP生成あり） |
| `npm run build:dev` | 開発用ビルド（画像圧縮なし） |

---

## 13. トラブルシューティング

### `npm i` でエラーが出る
- Node.jsがインストールされているか確認してください（`node -v`）
- Claude Codeに「npm iがエラーになる」と相談してください。

### SCSSのコンパイルでエラーが出る
- SCSSファイルの先頭に `@use "foundation" as *;` を書き忘れていませんか？
- 変数名やmixin名のスペルミスがないか確認してください。
- Claude Codeにエラーメッセージを貼り付けて相談してください。

### ブラウザに反映されない
- `npm run dev` が起動しているか確認してください。
- Localでサイトが起動しているか確認してください。
- ブラウザのキャッシュをクリアしてリロード（Mac: Cmd + Shift + R）

### BrowserSyncが動かない
- `gulpfile.js` の `proxy` URLが、Localのサイトと一致しているか確認してください。
- Localでサイトが「Running」になっているか確認してください。

### 画像が表示されない
- 画像は `src/img/` に置いていますか？
- PHPでのパスは `<?php echo get_template_directory_uri(); ?>/img/ファイル名` になっていますか？
