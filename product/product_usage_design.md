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


## 2026-12-08 12機能の紹介と製品名の読み

実装担当AI: Codex / 日付時間: 2026-12-08 JST / 変更箇所: Product日英韓HTML・features_content.json・generate_product_pages.js・Product CSS・実画面7枚・sitemap、およびCSSハッシュ参照の既知11HTML / 変更理由: 本人の製品名読み訂正と12機能の画面付き紹介依頼 / 変更内容: 全言語の英字はAdry、日本語の読みはオードリー、英語はAd-ree、韓国語はAdryを維持。12機能の○一覧と静的説明を追加し、動画以外の11機能に実画像・拡大リンクを配置。旧17PNGは全バイト保持、新JPG7枚を追加。Uploadフローの最初の画像だけは新UIの画面を参照 / 補足: 詳細・検証・反映方法は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の同日「12機能」節。本番公開は本人確認待ち。

### 12機能の仕様と原稿
- 写真アップロード／EXIF取得・横断探索／音源アップロード・再生／動画アップロード・再生／文書アップロード・閲覧／Logic Pro制作情報・楽曲再生／Xcode制作情報・依存ライブラリ／公開先URL設定／アップロードUI刷新／Board保存／Work公開／Public Catalog。すべて本人提示のリリース対象○として一覧化。「全OSの全機能が一般配布済み」という表示は追加しない。
- 動画は本人回答「動画はなくていい」により新スクショなし、機能説明と○は保持。他11機能は既存画像と追加7画像を使用。UIの架空生成・fixture画像は使わない。画面内の言語は撮影した実物の日本語、見出し・本文・alt・拡大リンク・JSON-LDは日英韓。
- features_content.jsonが12機能の3言語原稿。表と本文とJSON-LD featureListは同じ配列から生成し、項目漏れを防ぐ。値の公開境界はWeb lib/works/works_usage_design.md、FilePostMedia、projectMeta、CF file_postsの現行実装を確認。Logicは完成音源必須、制作ファイル本体は送らない。Xcodeは直接依存の名前を基本とし、版と間接依存は任意公開、ソースコードを送らない。
- 新しいgenerate_product_pages.jsは、前担当の外部scratch生成元をそのまま引き継いだリポジトリ内の正本。外部scratchの旧ファイルは保持するが、今後そちらを直接実行して上書きしない。既存5フローは保持し、その手前に12機能を配置。会社名Audrey LLCは変更しない。
- `node generate_product_pages.js` で3HTMLを静的生成し、最後にversion_assets.js --writeを自動実行する。`node version_assets.js` で参照整合を検査。CSS更新時は全11HTMLのCSSクエリが変わる。法務本文・JS実装は変更しない。
- 実画像はcontainで表示し寸法をHTMLに明示。細部は「画面を拡大」で原画像を開く。新機能のアンカーも88px/184pxの余白を持ち、固定ナビとの衝突を避ける。

### 検証と公開前の境界
- 原PNG17枚のSHA-256全一致。3言語すべて12表行・12説明・11機能画像、JSON-LD 12featureList、画像alt/寸法・ローカル参照を検査。JSON-LDと本文はJS不要。sitemapのProduct3URL lastmodを12/8へ更新、canonical/hreflang/robotsとApp Store ID1618734040は維持。
- Chromeで3言語×明暗の390pxを実測し、横はみ出しなし、1列、追加説明と実画像をスクショ目視。PCは2列を確認。機能目次→Logic、画像拡大別タブ、既存terms→Product復帰を確認。公開先URLは入力操作ではなく、実投稿の詳細リンクを撮影。ファイル公開・新規保存は行わない。
- JS遮断検証: 一時ローカルNodeサーバー4174からCSP script-src 'none'を付けて同じ最終HTMLを配信し、Chromeでja/en/koすべて12本文・12表行・11画像altを読めること、theme属性が付かないことを確認。サーバーは180秒の自動終了で、既存4173やPython常駐へ変更なし。
- ブラウザの接続／背景タブでのviewport適用不良があり、その測定は成功扱いにしない。検証タブを前面へ戻してinnerWidth=390で再確認。実機Safari、公開後の新HTML/CSSハッシュ一致、検索エンジン登録は未検証。
- この静的サイトにはpackage.json/型コンパイラがないためnpm型検査・本番ビルド対象なし。代わりに静的生成、node構文、生成再実行の同一性、HTML/JSON/画像参照、最終ブラウザ検証を行う。
- プレビュー: http://localhost:4173/product/#features、/en/product/#features、/ko/product/#features。既存サーバーの再起動不要。反映には承認後の会社サイト配備と再読込が必要。push・本番公開・Functions/Rules/バックフィルは実施しない。スクショ元アプリは通常表示を利用し、Firestoreへの管理用直接クエリ／書込みなし。アプリ自身の既存読込・計測は通常動作。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 公開情報同期 / 変更理由: 公式Productへの情報集約 / 変更内容: 3言語の固有メタデータ/事業定義/製品とWeb・iOSのJSON-LD関係を公開情報正本から生成。既存12機能/5フロー/画像を保持。 / 補足: 正本・検証・公開手順は /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md。通常配備が必要、常駐再起動/Rules/Functions/バックフィル不要。


実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 同階層のEXIF説明・導線・CSS/JS参照 / 変更理由: 許諾写真と現行仕様を公式に接続 / 変更内容: EXIF日英韓静的HTMLと相互リンク、14HTMLの内容ハッシュ参照を同期。方針ページは法務本文を維持し自己canonicalと用途案内を追加 / 補足: 設計・制約・反映/検証は /Users/kent/Adry_Project/adry-company-site/product/exif/exif_usage_design.md を参照。本文の正本はproduct/current_content.json。
