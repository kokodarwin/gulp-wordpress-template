# 静的コーディングテンプレート(PCファースト)

## バージョン
- Node.jsのバージョンはv14.18.1以降

## コマンド
- ターミナルにnpm iを入力
- node_modulesとpackage-lock.jsonが生成されます
- gulpfile.jsの39行目にテーマ名を入れる
- gulpfile.jsの159行目にlocalのsite hostを入れる
- 続いてnpx gulpを入力でgulpが動きます
- 同じ階層にgulpfile.jsの39行目に入力したテーマ名の新しいフォルダが出力されます
- WordPressの管理画面から新しいフォルダのテーマをセットします

## 仕様
- srcフォルダ内でコーディングをします(php,scss,js,img)
- コーディングしたものが別のテーマに出力されます
- プラグインのcssはcopy>cssの中に格納してください
- 動画ファイルはcopy>img>movieフォルダに格納してください
- 画像は自動で圧縮されます
- webpも自動で生成されます
- 納品時にはソースマップは不要なのでnpx gulp build --productionで削除できます
- distフォルダ内のファイルをサーバーにアップします

