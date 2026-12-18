# 製品定義の3言語表示

実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: i18n.js / 変更理由: ホームの公式説明とProductへの言語別リンクを一致させる / 変更内容: productDefinition/productOfficialLinkを正本から同期。既存翻訳とURL固定Productの優先順位は維持 / 補足: 生成と検証の正本 /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md。これら2キーは手編集しない。JS無効時もホーム日本語の説明/リンクは初期HTMLに存在。生成後は既存version_assets.jsで既知HTMLの内容ハッシュを同期する。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 同階層のEXIF説明・導線・CSS/JS参照 / 変更理由: 許諾写真と現行仕様を公式に接続 / 変更内容: EXIF日英韓静的HTMLと相互リンク、14HTMLの内容ハッシュ参照を同期。方針ページは法務本文を維持し自己canonicalと用途案内を追加 / 補足: 設計・制約・反映/検証は /Users/kent/Adry_Project/adry-company-site/product/exif/exif_usage_design.md を参照。本文の正本はproduct/current_content.json。


実装担当AI: Codex / 日付時間: 2026-12-18 JST / 変更箇所: 同階層の公開情報生成物・原稿 / 変更理由: 写真とEXIF中心の現行仕様へProductを更新 / 変更内容: 日英韓の9機能・5フロー、JPEG新規受付・EXIF Board・iOSカメラ・端末出力の境界を同期。旧機能を現行機能として紹介しない / 補足: 正本・根拠・検証・反映と制約は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の2026-12-18節。既存デザイン・法務本文・アプリ機能は不変。
