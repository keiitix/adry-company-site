# Adry 公開情報の正本・検索認識・公開前検査

実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: product-profile.json、public_information.js、generate_product_pages.js、index.html、assets/js/i18n.js、Product日英韓、sitemap、audit_public.js、inspect_search.py、measure_search.js、public_information.test.js、外部原稿、CI / 変更理由: 現行プロダクトの説明と参照先を公式Productへ集約し、今後の変更時にも同期する / 変更内容: 下記 / 補足: 外部管理画面は本人が実施。公開・push・外部投稿はしない。既存12機能/5フロー/画像/デザイン・保存/認証経路を保持。

## 正本と更新手順
- `product-profile.json`が事業定義、3言語URL/メタデータ、会社/アプリURL、計測基準の正本。既存12機能の詳細は`product/features_content.json`、操作フローは既存生成元を維持する。配布状況・著作権・利用者数・評価を推測して増やさない。
- 重要な公開情報を実際に変えた日にupdatedAtを更新する。ビルド日・毎日の監視日をlastmodにしない。既存法務ページのlastmodは変更しない。
- このディレクトリから実行:
  `node public_information.js --write --web-root ../adry-web-app`
  → 日英韓Product/ホームの静的説明/i18n/実内容ハッシュ付きアセット参照/外部原稿/Webコピー/sitemapを生成。
- 読み取り検査: `node public_information.js --web-root ../adry-web-app`。生成HTMLの手編集は不可。`node --test public_information.test.js`。会社サイトCIも同検査を実行する。
- Webは`npm run build`前にコピーと検索出力を検査。別repoなので双方をコミットし配備する。片方の配備で両方が更新される設計ではない。Web単独CIから未公開の会社repoの差分は取得できない。上記の両repo検査をリリースゲートにする。
- トップ初期HTMLに事業定義とProductリンク。既存言語切替時にも対応言語のURLへ遷移。Productのtitle/description/robots/canonical/hreflang/OG/Twitterを統一。12機能の長い説明は本文に残す。
- 既存製品ID `https://adry.jp/product/#adry`を維持し、別IDを新設して同じ製品を分断しない。SoftwareApplicationのURLは公式Product、WebApplicationとMobileApplicationをhasPartで関連付ける。会社名と製品の読みは別。構造化データは採用/引用を保証しない。

## 配備・本人操作
- 詳細は同階層`external_service_steps.md`。外部原稿は生成物`external_public_copy.md`。
- 会社サイトとWebの通常配備が必要。会社サイトは静的生成をビルド相当とする（npmプロジェクトではない）。Webは本番build後に通常配備して再読込。
- CSS/JSの変更により既知11HTMLのアセットvだけが変わる。関連法務本文は不変。既存asset_cache_usage_design.mdの配備後ハッシュ照合も続ける。
- Rules/Functions変更、Firestoreデータ変更、バックフィル、Python常駐ジョブ/Xcodeの再起動は不要。新規listener 0。Footer・メタデータの追加Read/Write 0。既存ページの本来の読込は別。

## 検査と計測
- `node audit_public.js`は公式の4HTMLとrobots/sitemapの6GETだけ。ローカルは`node audit_public.js http://localhost:4173`。HTTP/ヘッダー/初期説明/canonical/snippet/lastmod/Googlebot向けrobotsのグループを検査。Googlebot本人の到達性とGoogle選択canonicalはSearch Consoleで別に確認する。
- Cloudflareが本番robotsへManaged contentを挿入している。Google-Extended等の学習系botのDisallowをGooglebotの拒否と混同しない。ローカルrobotsは既に適切なので変更なし。AI入力/学習等の方針はこの実装で変更しない。
- `python3 inspect_search.py --dry-run`は予定4URL/Read4/Write0を表示。実行には本人のSearch Console readonly OAuthトークンを環境変数SEARCH_CONSOLE_ACCESS_TOKENへ設定。`python3 inspect_search.py --site-url sc-domain:adry.jp --deployed-at <公開日時ISO8601>`。APIが読むのは登録済み索引の状態でありライブレンダリング/掲載設定/登録要求は管理画面の担当。秘密値をログ/ファイルに出さない。
- `node measure_search.js observations.json`はJSON配列を集計。各行はquery/sessionId/observedAt/answer/citations/currentDefinition/obsoleteClaim。新規セッションごとに回答本文と引用URLを記録し、人が現行定義と廃止機能の主張を判定。回答が生成されなかった試行もanswerに「回答生成なし」、currentDefinition:false、citations:[]として記録する。本文を自動で都合よく評価しない。最低各3セッション（6検索18件）。未計測は不合格、同じsessionIdは拒否、公式引用はProductの3言語URLに限定。インデックス100%は上記API/管理画面の4URLで別判定する。
- 実際のGoogle回答は未測定。テストの模擬回答はKPI実績ではない。定期ジョブ・自動課金・外部送信は追加しない。リリース毎と公開後のクロール確認後に手動で記録する。

## 公式資料（2026-12-09確認）
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://support.google.com/webmasters/answer/16908024 （Settings > Search generative AI）
- https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect
- https://developers.google.com/crawling/docs/google-extended

## 検証記録
- 検証結果は本作業終了時に本書末尾へ追記。公開前のローカル検証と、本番/管理画面/Google回答の検証を区別する。

## 最終検証（2026-12-09）
- 会社サイト: 公開原稿/3言語/再生成/アセット整合成功。静的テスト3件成功（別パスCI、原稿/canonical/hreflang/robots破損検出、未計測/重複拒否、robots UAの区別）。XML/Python/JS構文・差分検査成功。ローカルHTTP6件のaudit pass:true。
- Chrome: 会社サイト3言語×明暗390px、トップの定義→Product→既存termsを実クリック。横はみ出しなし。JS無効でトップ日本語と3言語Productの定義/12機能が初期HTMLにあることを確認。スクショ例 /tmp/adry-home-en-dark.png。
- Web: 他作業の未コミット5ファイルを含まないHEAD＋今回の変更の一時コピーで、最終Turbopack本番build・tsc --noEmit・対象ESLint成功。検索出力テスト2件成功。最初は外部node_modules symlinkでTurbopackが失敗し、Webpackも既存グローバルCSS条件で失敗したため、依存をAPFS複製した隔離環境で標準buildを成功させた。ソースのビルド設定は変更していない。
- Web Chrome: 日英韓×明暗390pxでFooterの定義/言語別Product URL、既存termsリンク、signupの同じFooter、横はみ出しなし。認証/登録/書込はしていない。外部通信を止めた画面検証。スクショ例 /tmp/adry-web-footer-ja-dark.png。
- 最終Web配信: Googlebot UA×3言語で不正Post IDとGPS条件のEXIF URL計6件を取得し、headのnoindexと機微情報/CreativeWork非出力を確認。これらは入力検証で終了するため本番DB読取なし。公開成功・非公開分岐のDTO出力は純粋関数テストで確認。実在する公開Post/旧schema/非公開化直後の画面・本番配備後の成功HTMLは未検証。
- 本番の配備前ベースライン: トップ/Product3言語/robots/sitemapはすべてHTTP200。canonicalは各言語自己URL。Googlebot向けrobots許可を確認（Cloudflareの学習bot拒否とは別）。今回の新定義/メタデータ/lastmodは当然未反映なので全体auditは不合格。公開後の再auditを省略しない。レスポンス保存 /tmp/adry-public-production-baseline.json。
- 未検証: Search Console内部の索引/最終クロール/生成AI掲載設定/レンダリング、App Store等の管理画面更新、Google AI回答KPI、実機Safari、本番新HTML/CSS/JS一致、追加戦略の許諾/SSR拡張/Sitemap拡張/帰属/匿名集計。外部サービス操作は本人担当、手順はexternal_service_steps.md。追加戦略はWeb docs/search_acquisition_plan.md。
- 通常会社サイト/Web配備と再読込が必要。ローカルコミットのみ、push/配備/外部投稿なし。Read/Write/Listenerの追加0（既存ページが本来行う読取と通常buildの既存処理は別）。Rules/Functions/バックフィル/Xcode/常駐Python再起動不要。既存4173/Pythonプロセスは変更せず、一時Webプレビューだけ検証後停止する。

## 2026-12-09 本番配備と第2段階の確認
実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 公開・CI・運用記録 / 変更理由: 本人の本番配備と第2段階実装指示 / 変更内容: 会社bf57d0bをmainへpush、Pages配備と公開情報CI成功、6GET audit pass:true。Webは第1段階と第2段階をorigin/mainへ反映。3f419d8補正後に公開Catalog/Workの通常HTML本文とJSON-LD/index/自己canonical、本番Sitemap8公開Work、非公開対象と不正GPS検索のnoindexを確認 / 補足: 使用設計正本は隔離worktree /Users/kent/Adry_Project/.codex-worktrees/search-acquisition-stage2/docs/search_acquisition_plan.md。Web元mainの未コミット5ファイルは保持。SCは対象プロパティ未表示とアカウント切替400、App Store Connectは管理画面エラー。SC再クロール/ストア/note/SNS更新/Google回答改善/GA本番着信は未実施・未検証。管理画面の手順と原稿はexternal_service_steps.md/external_public_copy.mdを継続利用する。公開済み部分を再公開する必要はない。今回追加workflowだけActions参照を公式v4の完全SHAへ固定（本体HTML不変）。


実装担当AI: Codex / 日付時間: 2026-12-09 JST EXIF公式説明 / 変更箇所: Product/EXIF日英韓HTML、profile・current_content・features_content、生成/検査スクリプト / 変更理由: EXIF非対応という誤認と過去の更新履歴との混同を防ぎ、許諾済み写真の既存検索へ接続する / 変更内容: 現行仕様確認日/レビュー世代、Upload・Save・Download中心の説明、4.5.0更新文で確認した廃止6項目を別セクション化。EXIFの自動取得/表示/同値検索、許可13項目、欠損/単一条件/件数上限、公開範囲と原本のプライバシーを明記。詳細正本は product/exif/exif_usage_design.md / 補足: 既存アクセス制御・検索・元PNG17枚・既存デザイン維持。静的配信とWeb通常配備が必要。Functions/Rules/バックフィル/iOS編集/常駐再起動なし。Googleの索引・要約は別確認。

実装担当AI: Codex / 日付時間: 2026-12-09 JST 生成境界補正 / 変更箇所: public_information.js・法務/サポートの既存ナビ / 変更理由: JS無効時にも旧SPAへ戻さず、方針案内の将来更新を正本と同期する / 変更内容: 既知7HTMLのnavAdryを初期値からProductへ変更。data-ai用途案内とdescriptionを毎回正本から同期 / 補足: 法務本文と既存デザイン不変。再生成差分0・会社3テスト・diffチェック成功。静的サイトのみ再配備、Web再ビルド不要。


実装担当AI: Codex / 日付時間: 2026-12-18 JST / 変更箇所: 同階層の公開情報生成物・原稿 / 変更理由: 写真とEXIF中心の現行仕様へProductを更新 / 変更内容: 日英韓の9機能・5フロー、JPEG新規受付・EXIF Board・iOSカメラ・端末出力の境界を同期。旧機能を現行機能として紹介しない / 補足: 正本・根拠・検証・反映と制約は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の2026-12-18節。既存デザイン・法務本文・アプリ機能は不変。


実装担当AI: Codex / 日付時間: 2026-12-18 JST 提供画像 / 変更箇所: Product/EXIFの生成画像と説明 / 変更理由: 本人提供の現行iOS8画面を紹介へ反映 / 変更内容: 原画像を加工せず配置、日英韓alt/キャプション・構造化データを同期。実画面と体験URLの別写真を区別 / 補足: 正本・出典・検証・反映は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の本日「本人提供」節。仕様・デザイン・アプリは不変。
