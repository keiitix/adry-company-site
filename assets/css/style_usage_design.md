# Product操作アンカーの使用設計

実装担当AI: Codex / 日付時間: 2026-12-08 09:14 JST / 変更箇所: assets/css/style.css の .product-flow と768px以下のメディア条件 / 変更理由: Product目次リンクの遷移先見出しが固定ヘッダーの下に隠れていた / 変更内容: scroll-margin-top を通常88px、768px以下184pxに設定。390pxの日韓ヘッダーは実測約170px。JSなしでも標準アンカーで移動できる。既存ナビの高さ・固定方式、既存ページ、画像、本文は変更しない / 補足: 検証と継続作業の正本は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md。Read/Write 0。サーバー再起動不要。CSSキャッシュが残る場合はキャッシュを消して再読込する。新規・既存ユーザー共通の静的CSSであり保存データの変更なし。
