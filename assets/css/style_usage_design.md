# Product操作アンカーの使用設計

実装担当AI: Codex / 日付時間: 2026-12-08 09:14 JST / 変更箇所: assets/css/style.css の .product-flow と768px以下のメディア条件 / 変更理由: Product目次リンクの遷移先見出しが固定ヘッダーの下に隠れていた / 変更内容: scroll-margin-top を通常88px、768px以下184pxに設定。390pxの日韓ヘッダーは実測約170px。JSなしでも標準アンカーで移動できる。既存ナビの高さ・固定方式、既存ページ、画像、本文は変更しない / 補足: 検証と継続作業の正本は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md。Read/Write 0。サーバー再起動不要。CSSキャッシュが残る場合はキャッシュを消して再読込する。新規・既存ユーザー共通の静的CSSであり保存データの変更なし。


## 2026-12-08 12機能の紹介と製品名の読み

実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: Product日英韓HTML・features_content.json・generate_product_pages.js・Product CSS・実画面7枚・sitemap、およびCSSハッシュ参照の既知11HTML / 変更理由: 本人の製品名読み訂正と12機能の画面付き紹介依頼 / 変更内容: 全言語の英字はAdry、日本語の読みはオードリー、英語はAd-ree、韓国語はAdryを維持。12機能の○一覧と静的説明を追加し、動画以外の11機能に実画像・拡大リンクを配置。旧17PNGは全バイト保持、新JPG7枚を追加。Uploadフローの最初の画像だけは新UIの画面を参照 / 補足: 詳細・検証・反映方法は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の同日「12機能」節。本番公開は本人確認待ち。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 同階層のEXIF説明・導線・CSS/JS参照 / 変更理由: 許諾写真と現行仕様を公式に接続 / 変更内容: EXIF日英韓静的HTMLと相互リンク、14HTMLの内容ハッシュ参照を同期。方針ページは法務本文を維持し自己canonicalと用途案内を追加 / 補足: 設計・制約・反映/検証は /Users/kent/Adry_Project/adry-company-site/product/exif/exif_usage_design.md を参照。本文の正本はproduct/current_content.json。
