# 静的アセット配信の使用設計


実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: 同階層HTMLのCSS・多言語JS参照 / 変更理由: 公開HTMLに旧CloudflareキャッシュのCSS/JSが組み合わされProduct表示が崩れた / 変更内容: CSS・JSの内容SHA-256先頭16桁をvクエリへ付与。本文・17画像・デザイン・規約・フォーム・保存データは変更なし / 補足: 詳細と再生成手順は /Users/kent/Adry_Project/adry-company-site/asset_cache_usage_design.md。静的Read/Write、Functions/Rules、バックフィル、常駐再起動不要。ローカル確認済み、本番再公開は本人承認待ち。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 公開情報同期 / 変更理由: 公式Productへの情報集約 / 変更内容: 同階層HTMLのJS内容ハッシュ参照だけを更新。法務本文・フォーム不変。 / 補足: 正本・検証・公開手順は /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md。通常配備が必要、常駐再起動/Rules/Functions/バックフィル不要。
