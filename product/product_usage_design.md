# Product紹介ページの継続・検証記録

実装担当AI: Codex / 日付時間: 2026-12-08 09:14 JST / 変更箇所: assets/css/style.css、assets/css/style_usage_design.md、本書（元の参照先Markdownは存在しなかったため新規作成） / 変更理由: Antigravity中断後の最終生成物を保持し、不具合のみ修正して検証結果を引き継ぐ / 変更内容: 固定ヘッダーが目次遷移後の操作見出しを隠す問題のみCSSで修正。詳細は /Users/kent/Adry_Project/adry-company-site/assets/css/style_usage_design.md / 補足: 以下の範囲・制約と検証結果を参照。

- 作業開始時: main、ステージ済み差分なし。CSS・i18n.js・ホーム・既存7ページの変更、未追跡Product日英韓HTML・17枚のPNG・sitemap.xml・robots.txtを確認。これらは前担当の作業として保持。今回のコミットへ混入させない。
- 生成元: /Users/kent/.gemini/antigravity/brain/2b962efc-e488-49ee-8780-607237e9044f/scratch/generate_product_pages.js。リポジトリ内には存在しない。fsの書込みをインメモリーで受ける隔離実行で、3出力が現存HTMLと完全一致することを確認。本物の生成元は変更せず、HTMLの再生成・上書きはしていない。生成元を失った場合はHTMLを推測で再生成しない。
- ページ: /product/（ja）、/en/product/（en）、/ko/product/（ko）。製品説明、Upload / Discover / Save / Download / Work、17操作の見出し・本文・alt・JSON-LDは静的HTMLが正本。i18n.jsはナビ翻訳とロケール別URLを補助し、URL固定ロケールを優先。JS依存の本文描画へ変更しない。
- 実画面: assets/product/*.png の17枚は再撮影・加工なし。変更前後SHA-256が全一致。実サービスへの投稿、保存、DL試験、本番データ操作は実施していない。
- Chrome最終CSS確認: 390×844、日英韓×light/darkの6条件で表示、横はみ出しなし、各17本文と5操作セクションあり。5目次×6条件の30遷移すべてで見出し上端が固定ヘッダー下端より下になることをDOM実測。言語切替で実URLが変わり、themeクエリも保持。
- JS無効: Chrome DevToolsの「JavaScriptを無効にする」で再読込し、日英韓すべての製品説明・17本文が表示され、17画像がcompleteかつnaturalWidth>0。theme属性が付かないことでもページJS未実行を確認。検証後は「JavaScriptを有効にする」へ復元し、ページJSが再実行されることを確認。一時viewportも解除。無効時の確認はデスクトップ幅。無効時の目次クリック自動化はCDP待機が失敗したため、それ自体の成功とは記録しない。標準hrefと本文の静的存在は確認済み。
- 既存ナビ: Product→利用規約→ガイドライン→Privacy→Data & AI→Support→フッターCommerce→Homeを実クリック。Home→Adry紹介→「ホームへ戻る」→Productも確認。フォーム送信・外部アプリでの操作はしない。元からある法務本文の日本語表示には手を加えない。
- 静的検査: 全11HTMLのローカルhref/src欠落0、画像altあり、ホームおよび3言語ProductのJSON-LDをJSONとして解析成功。canonical/hreflangとsitemapの3言語URLを確認。sitemapはXML解析成功、全10 locをローカルHTTP 200確認。robots.txtはサイト全体Allow、thanksをDisallow、正しいsitemap URL。App Storeのリンク・メタ・JSON-LDは1618734040。旧6739618192は対象ファイルに残存なし。Chromeコンソールerrorなし。
- 構文・ビルド: i18n.jsと生成スクリプトのnode --check、git diff --check成功。package.jsonやコンパイラを持たない静的サイトのため、npm型検査・本番ビルドの対象なし。代わりに生成一致検査と最終配信物のHTTP・ブラウザ検証を実施。CSS補正がブラウザへ読み込まれたことはcomputed scroll-margin-top=184pxで確認。
- プレビュー: http://localhost:4173/product/ 、http://localhost:4173/en/product/ 、http://localhost:4173/ko/product/ 。既存PID51985（12/7 19:15起動）の http.server --bind 127.0.0.1 --directory /Users/kent/Adry_Project/adry-company-site をそのまま使用。停止・再起動・二重起動なし。localhostはこのMac内だけから閲覧可能。
- 本番の公開後表示、検索エンジンの登録・リッチリザルト認定、App Storeへの外部遷移先、フォーム送信は未検証。push・公開・本番データRead/Write、Rules/Functions/バックフィル不要かつ未実施。再起動不要。CSS更新が見えない場合はブラウザのキャッシュを消して再読込。


実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: 同階層HTMLのCSS・多言語JS参照 / 変更理由: 公開HTMLに旧CloudflareキャッシュのCSS/JSが組み合わされProduct表示が崩れた / 変更内容: CSS・JSの内容SHA-256先頭16桁をvクエリへ付与。本文・17画像・デザイン・規約・フォーム・保存データは変更なし / 補足: 詳細と再生成手順は /Users/kent/Adry_Project/adry-company-site/asset_cache_usage_design.md。静的Read/Write、Functions/Rules、バックフィル、常駐再起動不要。ローカル確認済み、本番再公開は本人承認待ち。
