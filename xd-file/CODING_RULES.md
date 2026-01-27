# 〇〇プロジェクト - コーディングルール

## 📋 基本ルール

XD から取得したデザインを、以下の規約に従って HTML+SCSS を出力してください。

### ⚠️ 【超重要】SCSSファイルのインポート記述（必読・厳守）

**新規SCSSファイルを作成する際の絶対ルール：**

- **SCSSファイルの先頭には以下の1行のみを記述する**
  ```scss
  @use "foundation" as *;
  ```

- **❌ 絶対にNG：以下のような複数行のインポートは不要**
  ```scss
  // ❌ これは書かない！
  @use "../../foundation/functions" as *;
  @use "../../foundation/variables" as *;
  @use "../../foundation/mixin" as *;
  ```

- **`style.scss`への追記も不要**
  - `style.scss`は既に`@use "./object/project/**";`でワイルドカードインポート済み
  - 新規ファイルを作成すれば自動的に読み込まれる
  - **絶対に手動で追記しないこと**

**理由：**
- プロジェクトの設定により、`foundation`だけで全ての基礎モジュール（functions、variables、mixin）が読み込まれる
- 複数行書くと重複エラーが発生する
- ワイルドカードが機能しているため、`style.scss`への追記は不要

---

### 1. ネーミング規則
- **FLOCSS記法を基本とする**
  ```scss
  // ブロック
  .p-about { } // OK
  
  // エレメント（__の後もキャメルケース）
  .p-about__itemText { } // OK
  .pAbout__item-text { } // NG（ハイフンは使わない）
  
  // モディファイア（--の後もキャメルケース）  
  .p-about__itemText--isActive { } // OK
  .pAbout__itemText--is-active { } // NG（ハイフンは使わない）
  ```

### 2. SCSS記法
- **入れ子構造を使用しない**
- **メディアクエリは積極的に入れ子で記述**
- **メディアクエリは対象クラス内で個別に`@include mq("md")`等を記述し、ファイル末尾にまとめない**
  ```scss
  .p-pageTop {
    position: fixed;
    right: rem(30);
    bottom: rem(30);
    z-index: 50;
    cursor: pointer;

    @include mq("md") {
      right: rem(25);
      bottom: rem(20);
    }
  }

  .p-pageTop__wrap {
    position: relative;
  }

  .p-pageTop__wrap img {
    width: rem(50);
  }
  ```

### 3. 単位指定
- **rem()関数を必ず使用**
- **デザインカンプのpx値をrem()に入れる**
  ```scss
  font-size: rem(16); // デザインカンプで16pxの場合
  margin: rem(20) rem(0) rem(10) rem(0); // デザインカンプで20px 0 10px 0の場合
  ```

### 4. パディング・マージンの方向統一
- **パディングは上方向と右方向に統一**
  ```scss
  // OK
  padding-top: rem(20);
  padding-right: rem(15);
  
  // NG
  padding-bottom: rem(20); // 下方向は使わない
  padding-left: rem(15);   // 左方向は使わない
  ```

- **パディングは上下方向と左右方向は以下の書き方**
```scss
// OK
padding-block: rem(50);
padding-inline: rem(25);

// NG
padding: rem(80) rem(0) rem(80) rem(0);
padding: rem(0) rem(25) rem(0) rem(25);
```

### 5. パディング・マージンの書き方

```scss
// OK
margin-inline: auto;

// NG
margin: 0 auto;
```
- **ベースリセットで処理済みのため、個別コンポーネントでは`margin: 0;`や`padding: 0;`などのゼロ指定は極力書かない**

### 6. display:flexの使い方
PCのコーディング時に縦方向の余白をつけるためにdisplay: flex;とflex-direction: column;を使わない。  
余白をつけるときは下の要素のmargin-topを使う。

```scss
// OK
.p-aboutIntro__below {
  margin-top: rem(40);

  @include mq("md") {
    margin-top: rem(30);
  }
}

// NG
.p-aboutIntro__above {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: rem(40);

  @include mq("md") {
    gap: rem(30);
  }
}
```


### 7. HTMLの構造
pタグが単体の場合はdivで囲わない

```html
<!-- OK -->
<p class="p-topAbout__text">
  texttext
</p>

<!-- NG -->
<div class="p-topAbout__textLabel">
  <p class="p-topAbout__textLabelText">
    texttext
  </p>
</div>
```

但し、以下の場合はdivで囲って良い  
pタグが単体じゃない。またはpタグでも別のclassがついている。

```html
<div class="p-flow__stepContent">
  <h3 class="p-flow__stepTitle">タイトル</h3>
  <p class="p-flow__stepDescription">
    テキストテキストテキストテキスト
  </p>
</div>

<div class="p-flow__stepNumber">
  <p class="p-flow__stepText">STEP</p>
  <p class="p-flow__stepDigit">02</p>
</div>
```

### 8. Googleフォントの読み込み
- Figma MCPで使用フォントが特定できたら、`<head>`内に該当するGoogle Fontsの読み込みタグを必ず追記する
- 追加したフォントは`_variables.scss`に変数として登録し、各コンポーネントはその変数を参照する

### 9. 形状・画像指定に関するルール
- 正円は`border-radius: 100%`で指定する（`9999px`などの値は使用しない）
- `object-fit: contain`は使用禁止。必要な場合は事前に相談する

### 10. ビルド・コンパイルについて
- **コーディング完了後の手動コンパイル（`npm run build`等）は不要**
- 開発環境ではGulpのwatchモードが常時動作しているため、ファイル保存時に自動的にコンパイルされる
- AIはコーディング完了後にビルドコマンドを実行しないこと





## 🎨 変数管理ルール

### 色指定
**_variables.scssに定義されている色変数を必ず使用すること**
- カラーコードを直接記述せず、必ず変数で指定する
- 例: `color: #000000;` ❌ → `color: $black;` ✅



### フォント設定
**_variables.scssに定義されているフォント変数を必ず使用すること**
- フォントファミリーを直接記述せず、必ず変数で指定する
- 例: `font-family: "游ゴシック", sans-serif;` ❌ → `font-family: $base-font-family;` ✅






### レスポンシブ対応
```scss
// メディアクエリを入れ子で使用
@include mq("md") {
  // タブレット・スマホ対応
}
@include mq("sm") {
  // スマホ対応
}
```

### レスポンシブはみ出し防止ルール

#### 発生原因と対策（水平スクロール）
**原因**:
- 固定幅（`width: rem(...)`）がスマホ幅を超える
- `flex`子要素の`min-width: auto`で縮小できない
- 装飾要素の`right: -`や`left: -`が画面外へはみ出す
- `position: absolute`の要素が親の外へ配置される

**対策**:
- 固定幅は`width: 100%`と`max-width`の併用で伸縮可能にする
- `flex`子要素は`min-width: 0`を付与して縮小を許可する
- SPで負のオフセットは`0`に戻す、または非表示にする
- 絶対配置の装飾はSPでサイズと位置を再調整する

#### 1. Flexアイテムの縮小許可
Flexコンテナの子要素が画面幅に応じて縮小されるように設定する。

```scss
.p-example__item {
  flex-shrink: 1;  // 縮小を許可
  min-width: 0;    // flex子要素の最小幅制限を解除
}
```

**理由**: `min-width: auto`（デフォルト）だとコンテンツ幅より小さくならず、はみ出しの原因になる

#### 2. 固定幅と柔軟性の両立
固定幅を指定する場合は、必ず`max-width: 100%`をセットで指定する。

```scss
// OK
.p-example__card {
  width: rem(500);     // 理想の幅
  max-width: 100%;     // 親要素を超えない
}

// NG
.p-example__card {
  width: rem(500);     // これだけだと親を超えてはみ出す可能性
}
```

#### 3. 装飾要素（アシライ）の非表示タイミング
大きな装飾画像や擬似要素は、コンテンツと重なる前に非表示にする。

```scss
.p-example__decoration {
  position: absolute;
  // ... 装飾のスタイル

  @include mq("xl") {  // lgより早めに非表示
    display: none;
  }
}
```

**基準**:
| 状況 | 非表示タイミング |
|------|-----------------|
| コンテンツに重なる可能性がある | `xl`で非表示 |
| レイアウトが崩れる | `lg`で非表示 |
| スマホで不要 | `md`で非表示 |

#### 4. セクション背景のmax-width
背景色・背景画像を持つ要素は、Figmaのセクション幅を`max-width`に設定し、中央配置する。

```scss
.p-section__bg {
  max-width: rem(1760);  // Figmaのセクション幅を指定
  margin-inline: auto;   // 中央配置
  background-color: $bg-color;
  // ...
}
```

**判断基準**:
- Figma MCPの`get_design_context`で取得したセクションの`width`値を使用
- デザインカンプ全体の幅（1920px等）ではなく、そのセクション要素の実際の幅を指定
- これにより大画面（2560px等）でも背景が広がりすぎない

#### 5. スマホでの中央寄せ
PCで左寄せだった要素がスマホで縦並びになる場合、中央寄せにする。

```scss
.p-section__left {
  @include mq("md") {
    width: fit-content;    // 内容に合わせた幅
    margin-inline: auto;   // 中央配置
  }
}
```

**適用条件**:
- テキストブロックが単独で存在する
- PCで横並びだったものがスマホで縦並びになる
- Figmaのスマホデザインで中央配置されている

#### 6. グリッドの最終行（奇数枚）の中央寄せ
2カラムのグリッドで要素数が奇数になる場合、最後の1枚が左寄りになりやすい。  
スマホ時は最終行を全幅にして中央配置する。

```scss
.p-example__item:last-child {
  @include mq("md") {
    grid-column: 1 / -1; // 最終行を1行全体に広げて中央寄せ
  }
}
```

**適用条件**:
- `grid-template-columns` が2カラムになる
- 要素数が奇数
- Figmaで最終行が中央配置

---

## 📝 HTMLセマンティックタグルール（SEO対応）

### 1. セマンティックHTML5タグの使用
- **適切なセマンティックタグを使用する**

```html
<!-- OK: セマンティックタグを使用 -->
<header class="l-header">
  <nav class="p-nav">
    <ul class="p-nav__list">
      <li class="p-nav__item">
        <a href="#" class="p-nav__link">ホーム</a>
      </li>
    </ul>
  </nav>
</header>

<main class="l-main">
  <article class="p-article">
    <section class="p-article__section">
      <h2 class="c-headline1">セクションタイトル</h2>
      <p class="p-article__text">コンテンツ</p>
    </section>
  </article>
</main>

<aside class="p-sidebar">
  <section class="p-sidebar__section">
    <h3 class="p-sidebar__title">関連記事</h3>
  </section>
</aside>

<footer class="l-footer">
  <p class="l-footer__copyright">&copy; 2024 Company</p>
</footer>

<!-- NG: divのみを使用 -->
<div class="l-header">
  <div class="p-nav">
    <div class="p-nav__list">
      <div class="p-nav__item">
        <a href="#" class="p-nav__link">ホーム</a>
      </div>
    </div>
  </div>
</div>
```

### 2. 見出しタグの階層ルール
- **見出しは必ず階層順に使用する（h1→h2→h3）**
- **h1は1ページに1つのみ**

```html
<!-- OK: 階層順に使用 -->
<h1 class="p-page__title">ページタイトル</h1>
<section>
  <h2 class="c-headline1">セクション1</h2>
  <h3 class="p-section__subtitle">サブセクション1-1</h3>
  <h3 class="p-section__subtitle">サブセクション1-2</h3>
</section>
<section>
  <h2 class="c-headline1">セクション2</h2>
</section>

<!-- NG: 階層を飛ばす -->
<h1 class="p-page__title">ページタイトル</h1>
<h3 class="p-section__subtitle">いきなりh3</h3> <!-- h2を飛ばしている -->
```

### 3. リストタグの適切な使用
- **ナビゲーション、項目リストは必ずul/ol/liタグを使用**

```html
<!-- OK: リストにはulタグ -->
<nav class="p-nav">
  <ul class="p-nav__list">
    <li class="p-nav__item">
      <a href="#" class="p-nav__link">ホーム</a>
    </li>
    <li class="p-nav__item">
      <a href="#" class="p-nav__link">サービス</a>
    </li>
  </ul>
</nav>

<!-- NG: divで代用 -->
<nav class="p-nav">
  <div class="p-nav__list">
    <div class="p-nav__item">
      <a href="#" class="p-nav__link">ホーム</a>
    </div>
  </div>
</nav>
```

### 4. 画像のalt属性ルール
- **すべての画像に適切なalt属性を設定**
- **装飾的な画像はalt=""**

```html
<!-- OK: 意味のある画像 -->
<img src="sample.jpg" alt="弊社の外観写真" class="p-company__image">

<!-- OK: 装飾的な画像 -->
<img src="decoration.svg" alt="" class="p-section__decoration">

<!-- NG: alt属性なし -->
<img src="sample.jpg" class="p-company__image">
```

### 5. フォームのアクセシビリティ
- **すべての入力項目にlabel要素を関連付け**

```html
<!-- OK: labelとinputを関連付け -->
<div class="p-form__item">
  <label for="name" class="p-form__label">お名前</label>
  <input type="text" id="name" name="name" class="p-form__input" required>
</div>

<!-- NG: labelなし -->
<div class="p-form__item">
  <input type="text" name="name" class="p-form__input" placeholder="お名前" required>
</div>
```


## XD からのエクスポートについて

- XD からエクスポートした JSON ファイルと PNG 画像を使用してコーディングを行います。
- JSON ファイルには、アートボード、テキスト、レイアウト情報などが含まれています。
- PNG 画像は、レイアウト確認や実装後の検証に使用します。

## 注意事項

- 画像パスは`<?php echo get_template_directory_uri(); ?>/img/`を使用
- WordPress の関数を使用（`get_template_directory_uri()`など）
- フォーカス時のアウトラインは`outline: none`で削除済み
- ホバー効果は`@media (any-hover: hover)`で実装



---

