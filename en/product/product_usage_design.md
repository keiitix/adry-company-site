# 静的アセット配信の使用設計


実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: 同階層HTMLのCSS・多言語JS参照 / 変更理由: 公開HTMLに旧CloudflareキャッシュのCSS/JSが組み合わされProduct表示が崩れた / 変更内容: CSS・JSの内容SHA-256先頭16桁をvクエリへ付与。本文・17画像・デザイン・規約・フォーム・保存データは変更なし / 補足: 詳細と再生成手順は /Users/kent/Adry_Project/adry-company-site/asset_cache_usage_design.md。静的Read/Write、Functions/Rules、バックフィル、常駐再起動不要。ローカル確認済み、本番再公開は本人承認待ち。


## 2026-12-08 12機能の紹介と製品名の読み

実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: Product日英韓HTML・features_content.json・generate_product_pages.js・Product CSS・実画面7枚・sitemap、およびCSSハッシュ参照の既知11HTML / 変更理由: 本人の製品名読み訂正と12機能の画面付き紹介依頼 / 変更内容: 全言語の英字はAdry、日本語の読みはオードリー、英語はAd-ree、韓国語はAdryを維持。12機能の○一覧と静的説明を追加し、動画以外の11機能に実画像・拡大リンクを配置。旧17PNGは全バイト保持、新JPG7枚を追加。Uploadフローの最初の画像だけは新UIの画面を参照 / 補足: 詳細・検証・反映方法は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の同日「12機能」節。本番公開は本人確認待ち。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 公開情報同期 / 変更理由: 公式Productへの情報集約 / 変更内容: 3言語の固有メタデータ/事業定義/製品とWeb・iOSのJSON-LD関係を公開情報正本から生成。既存12機能/5フロー/画像を保持。 / 補足: 正本・検証・公開手順は /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md。通常配備が必要、常駐再起動/Rules/Functions/バックフィル不要。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 同階層のEXIF説明・導線・CSS/JS参照 / 変更理由: 許諾写真と現行仕様を公式に接続 / 変更内容: EXIF日英韓静的HTMLと相互リンク、14HTMLの内容ハッシュ参照を同期。方針ページは法務本文を維持し自己canonicalと用途案内を追加 / 補足: 設計・制約・反映/検証は /Users/kent/Adry_Project/adry-company-site/product/exif/exif_usage_design.md を参照。本文の正本はproduct/current_content.json。


実装担当AI: Codex / 日付時間: 2026-12-18 JST / 変更箇所: 同階層の公開情報生成物・原稿 / 変更理由: 写真とEXIF中心の現行仕様へProductを更新 / 変更内容: 日英韓の9機能・5フロー、JPEG新規受付・EXIF Board・iOSカメラ・端末出力の境界を同期。旧機能を現行機能として紹介しない / 補足: 正本・根拠・検証・反映と制約は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の2026-12-18節。既存デザイン・法務本文・アプリ機能は不変。


実装担当AI: Codex / 日付時間: 2026-12-18 JST 提供画像 / 変更箇所: Product/EXIFの生成画像と説明 / 変更理由: 本人提供の現行iOS8画面を紹介へ反映 / 変更内容: 原画像を加工せず配置、日英韓alt/キャプション・構造化データを同期。実画面と体験URLの別写真を区別 / 補足: 正本・出典・検証・反映は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の本日「本人提供」節。仕様・デザイン・アプリは不変。


実装担当AI: Claude (Opus 5.6) / 日付時間: 2026-12-22 21:40 JST / 変更箇所: product/workflow_content.json（en）・product/current_content.json（en）・en/product/index.html（生成物） / 変更理由: 研斗さんの依頼。アメリカとヨーロッパの人に、何ができるかを普通の言葉で伝える / 変更内容: 英語ページだけ、冒頭の短文・紹介文・Save/Shoot/Exportの見出し・仕様欄の見出しを言い換え。App Storeの英語サブタイトル「See how a photo was shot」とそろえた / 補足: 詳細と検証の正本は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の同日節。日本語・韓国語・JSON-LD・デザインは変更なし。
