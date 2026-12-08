# 静的アセット配信の使用設計


実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: 同階層HTMLのCSS・多言語JS参照 / 変更理由: 公開HTMLに旧CloudflareキャッシュのCSS/JSが組み合わされProduct表示が崩れた / 変更内容: CSS・JSの内容SHA-256先頭16桁をvクエリへ付与。本文・17画像・デザイン・規約・フォーム・保存データは変更なし / 補足: 詳細と再生成手順は /Users/kent/Adry_Project/adry-company-site/asset_cache_usage_design.md。静的Read/Write、Functions/Rules、バックフィル、常駐再起動不要。ローカル確認済み、本番再公開は本人承認待ち。
