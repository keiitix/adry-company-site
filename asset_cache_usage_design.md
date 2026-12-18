# 静的アセット配信の使用設計


実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: 同階層HTMLのCSS・多言語JS参照およびversion_assets.js / 変更理由: 公開HTMLに旧CloudflareキャッシュのCSS/JSが組み合わされProduct表示が崩れた / 変更内容: CSS・JSの内容SHA-256先頭16桁をvクエリへ付与。本文・17画像・デザイン・規約・フォーム・保存データは変更なし / 補足: 詳細と再生成手順は /Users/kent/Adry_Project/adry-company-site/asset_cache_usage_design.md。静的Read/Write、Functions/Rules、バックフィル、常駐再起動不要。ローカル確認済み、本番再公開は本人承認待ち。

## 原因と配信証拠
- 公開Productを実ブラウザで再現。product-heroがblock、取得CSSに.product-heroルールなし。旧JSが静的ロケールページにもlangクエリを追加。
- curl（TLS検証有効）: 無印style.cssは17835 bytes / SHA256先頭55681498d04fd92a、i18n.jsは21625 bytes / 6851563393c635f3。両方Last-Modified=2026-11-22、CF-Cache-Status=HIT、Cache-Control=max-age=14400。
- 版付きURLは新版style.css=26570 bytes / b571b753e80d47a6、i18n.js=24066 bytes / 1af5c9b2beb7d5df。ローカルと全バイト一致。公開HTMLは新版、アセットだけ旧版だった。ユーザー側の再読込を復旧条件にせず参照URLを変える。

## 再生成・次回更新
- Product生成元は既存のAntigravity scratch/generate_product_pages.jsを保持。法務生成元も変更・実行しない。生成元のある場所はproduct/product_usage_design.md参照。
- CSS/JS編集後、またはProduct/法務HTMLの再生成後、必ず会社サイトrootで `node version_assets.js --write` → `node version_assets.js` を実行する。前者は既知11HTMLのhref/srcだけ更新、後者は読取専用で不整合時exit 1。ハッシュはCSS/JS実バイトから計算し手で日付へ置き換えない。relative pathを維持しJSON-LDや本文に触れない。
- 公開前の最小検証: node --check version_assets.js、node --check assets/js/i18n.js、node version_assets.js、git diff --check。静的サイトでpackage.json/コンパイラがないためnpm本番ビルド対象なし。最終配信物のHTTP/ブラウザ確認を行う。
- 本番再公開後は3言語Productが版付きCSS/JSを参照し、取得内容のSHA-256がローカル一致すること、PC/390px・明暗で画像と5セクションが整うことを確認する。HTMLキャッシュはmax-age=600のため旧HTMLが残る場合はそのHTML URLだけのキャッシュ無効化が必要になる可能性がある。無差別purgeや設定変更は行わない。

## 今回の検証
- 公開側の正確な版付きURLのCSS/JSを取得しローカルとの全バイト一致を確認。
- 修正ローカルの3言語×明暗390pxをスクショ目視確認。hero=grid、幅390px、横はみ出しなし、版付きCSS/JS参照。PC幅は2列gridを確認。既存termsへ遷移して版付きCSSとロケール別Productへの戻りを確認。
- HTMLの差分がアセットv参照と使用設計コメントだけであることを検査。実画面17枚、本文、構造、JSON-LDは不変。
- 前回のローカル検証は公開CDNキャッシュの世代整合を確認していなかった。今後公開後の成功確認と分離する。
- スクショ /tmp/adry-company-cache-fix/{ja,en,ko}-{light,dark}.jpg。既存プレビュー http://localhost:4173/product/ を利用、プロセス変更なし。
- push/再公開は未実施。公開中サイトの復旧は再公開後の確認まで未完了。ユーザー「本番公開前に確認」に従い承認待ち。

- 同期スクリプトの限定検証: 一時コピーでCSS変更を検出してexit 1、検査中のHTML書込み0、--writeで11HTML同期、再実行変更0を確認。変更前との正規化比較で11HTML本文・構造・画像が不変。


## 2026-12-08 12機能の紹介と製品名の読み

実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: Product日英韓HTML・features_content.json・generate_product_pages.js・Product CSS・実画面7枚・sitemap、およびCSSハッシュ参照の既知11HTML / 変更理由: 本人の製品名読み訂正と12機能の画面付き紹介依頼 / 変更内容: 全言語の英字はAdry、日本語の読みはオードリー、英語はAd-ree、韓国語はAdryを維持。12機能の○一覧と静的説明を追加し、動画以外の11機能に実画像・拡大リンクを配置。旧17PNGは全バイト保持、新JPG7枚を追加。Uploadフローの最初の画像だけは新UIの画面を参照 / 補足: 詳細・検証・反映方法は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の同日「12機能」節。本番公開は本人確認待ち。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 公開情報同期 / 変更理由: 公式Productへの情報集約 / 変更内容: 同階層HTMLのJS内容ハッシュ参照だけを更新。法務本文・フォーム不変。 / 補足: 正本・検証・公開手順は /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md。通常配備が必要、常駐再起動/Rules/Functions/バックフィル不要。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 同階層のEXIF説明・導線・CSS/JS参照 / 変更理由: 許諾写真と現行仕様を公式に接続 / 変更内容: EXIF日英韓静的HTMLと相互リンク、14HTMLの内容ハッシュ参照を同期。方針ページは法務本文を維持し自己canonicalと用途案内を追加 / 補足: 設計・制約・反映/検証は /Users/kent/Adry_Project/adry-company-site/product/exif/exif_usage_design.md を参照。本文の正本はproduct/current_content.json。


実装担当AI: Codex / 日付時間: 2026-12-18 JST / 変更箇所: 同階層の公開情報生成物・原稿 / 変更理由: 写真とEXIF中心の現行仕様へProductを更新 / 変更内容: 日英韓の9機能・5フロー、JPEG新規受付・EXIF Board・iOSカメラ・端末出力の境界を同期。旧機能を現行機能として紹介しない / 補足: 正本・根拠・検証・反映と制約は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の2026-12-18節。既存デザイン・法務本文・アプリ機能は不変。
