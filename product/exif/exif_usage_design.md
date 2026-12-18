# EXIF公式説明と許諾写真の体験導線

実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: generate_exif_pages.js、product-profile.json、product/current_content.json、Product/EXIF日英韓HTML、Sitemap、公開検査 / 変更理由: 実装済みEXIF機能を公式情報源として説明し、写真の発見から既存Adry導線へつなぐ / 変更内容: 下記 / 補足: 検証結果と配備結果は本書末尾。

## 正本と変更禁止境界
- Productの12機能はproduct/features_content.json、説明文と旧仕様との区別はproduct/current_content.json。共通定義・URL・EXIF13項目・許諾写真はproduct-profile.json。JSONのコメント代わりの設計参照は本書と既存public_information_usage_design.md。
- EXIF公開説明はja /product/exif/、en /en/product/exif/、ko /ko/product/exif/。自分自身canonical、相互hreflang/x-default、初期HTML、TechArticle JSON-LD、実際の更新日のSitemap。JS無効でも本文・写真リンク・検索リンクを取得可能。
- Productの現在仕様欄に確認日とrevisionを表示。過去App Store4.5.0更新文は履歴として区別し、廃止6項目を現行featureListへ混ぜない。Behind等、廃止を確認できない機能を廃止扱いしない。Web現行実装とiOS配布版の搭載状態は別。AppStore確認スナップショット2026-12-09、4.5.0、2026-11-25公開（iTunes lookup）。
- features_content.json更新後、現行/廃止を確認した上でspecification.reviewedFeatureHashをSHA256へ更新し、verifiedAt/revisionを変更する。生成器はレビューしたことにしてhashを自動更新しない。CIが未レビュー世代・生成物・許諾/項目の不一致を拒否する。

## 既存実装の確認とプライバシー
- Web lib/works/filePostExifServer.tsのFILE_POST_EXIF_FIELDS: make/model/lensModel/focalLength/fNumber/exposureTime/iso/exposureBias/whiteBalance/flash/resolution/format/colorSpace。parseExifQueryは許可項目だけ受付。単一項目の等号、候補最大60、2分cache、公開Works/Upload/作者確認を既存どおり行う。全件検索・追加listener・新しい索引/Functions/Rulesなし。
- 抽出はAudrey/file-post-renderer/server.py read_public_exif、保存時sanitizeFilePostExifはAudrey/functions/src/file_posts.ts。Web workTypes.tsも許可項目だけ再パース。GPS/撮影日時/シリアル/所有者/コメント/MakerNote/端末IDは公開EXIF・検索対象外。プレビューJPEGへEXIFを書き戻さない。ダウンロード原本の機微情報を消す保証ではない。この違いを公開本文に記載。
- iOS WorkDetailViewとFilePostExifFeedViewに表示/値検索実装あり。今回はiOSのコード・配布版・データ・アップロード処理を変更しない。既存のWeb写真詳細とEXIF一覧に、3言語ロケールに応じた公式説明リンクのみ追加。写真EXIFのある場合だけ表示し、音声/文書/動画/制作情報を変更しない。
- 任意のEXIFクエリ画面はnoindex,followを維持。独立した機材別の薄いページは作らない。検索エンジンからは内容のある公式ガイドに到達し、そのページの実カメラ/レンズ/撮影条件から既存の写真検索へ進む。

## 写真の許諾と公開内容
- 本チャットで本人が明示指定: https://adry-jp.com/file-posts/fp_b513cb75407741ac9f2810f14f957514/view 。検索者向けはログイン不要の同ID（/viewなし）へ正規化。id、consent=user_designated_public_photo、approvedAt=2026-12-09をprofileへ記録。他の写真は追加しない。
- 実公開HTMLでCanon EOS R50、RF-S18-45mm F4.5-6.3 IS STM、18mm、F5、1/125秒、ISO1600、2400×1600/JPEGを確認。静的説明にはこの許諾範囲のメタデータだけ使用。公開詳細のExifを開いた実画面13-exif-canon-r50.jpg（1024×1289）と既存検索画面02-discover-list.pngを掲載。元写真ファイルは取得/再配布しない。画面画像の公開許諾を取り下げる場合はprofile・画像・生成物を同時に更新する。リンク先が非公開化された場合の表示制御は既存サーバーが担う。
- カメラ/レンズ/F値/ISO/メーカーの5リンクはURLSearchParamsで既存検索へ。登録・Save/Downloadは既存UI/Auth/権利確認と計測を維持。

## 方針ページと旧URL
- /data-ai/はProductの別名ではない。200/selfcanonicalを維持し「AI・データ方針」用途と現在Productリンクだけを追加。法務本文を変更しない。update_legal.jsを使った際はpublic_information.js --writeと検査が必須。
- 実在の旧SPA入口 /?page=adry と /adry(/) 解決時は既存navigateTo入口から選択言語Productへlocation.replace。HTTP301ではない。GitHub Pagesリポジトリではquery条件付き301を設定できないため、必要なCloudflare操作はexternal_service_steps.md。法務URLや関係のないURLを転送しない。
- 会社ホームの初期HTMLとpages.homeテンプレートに同じ公式定義を同期。会社の理念・見た目は維持。

## 反映と検証
1. node public_information.js --write --web-root /Users/kent/Adry_Project/.codex-worktrees/search-acquisition-stage2
2. 同じコマンドの--writeを外して整合性確認、node --test public_information.test.js。EXIFも含むURL Inspectionはpython3 inspect_search.py --dry-runで7URL・Write0を確認。トークンなしの実検査は行わない。
3. Web npm run build（公開検査/11単体テストを内包）、npm exec tsc -- --noEmit。通常の静的サイト/Web配備。Xcode/常駐Python/Functions/Rules/バックフィル不要。
4. 3言語×390px明暗、JS無効本文、旧入口→Product、方針本文保持、実写真→Exif値検索→公式説明を確認。ログは/tmp/adry-exif-*。Google最終索引/要約、AppStore変更、GA実イベント・実ユーザー登録/Save/Downloadの再実行は今回の完了証拠に含めない。


## 2026-12-09 最終ローカル検証
実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 本機能の生成物/相互リンク/限定テスト / 変更理由: 誤認修正と公開境界を実導線で確認 / 変更内容: 会社静的生成の再実行差分0、company3テスト（canonical/hreflang/EXIF/同意/世代破損を拒否）、audit_publicの9URL pass、URLInspection dry-run7URL Write0。Web本番build・型検査・限定11単体テスト・変更TSX/check.mjs ESLint成功。実Chromeで公式ガイド3言語×390px明暗、画像読込/検索リンク/横はみ出しなし、JS無効でもガイドと12現行機能/6廃止項目取得、旧SPA→韓国語Product・data-ai本文保持を確認。Web本番Server4189で許諾写真のExif/ガイドリンクを3言語明暗で確認し、Canon EOS R50値リンク→既存検索12件・許諾写真あり・noindex維持を確認 / 補足: /tmp/adry-exif-{company-test,web-build,typecheck,lint-final,ui,web-ui}.log、/tmp/adry-exif-static-audit.json。CJS既存testファイルへのESLintは既存requireルール13件の違反（今回追加した境界テストは既存loader使用、require追加なし）、新規TSX/check.mjsに違反なし。本番DB書込/Auth登録/Save/Download実行なし。取得は既存の限定public GETのみ、候補最大60とバッチ公開判定。Google索引/AI回答・外部管理更新は未検証。


## 2026-12-09 15:35 JST 本番確認
実装担当AI: Codex / 日付時間: 2026-12-09 15:35 JST / 変更箇所: 配備記録 / 変更理由: ローカル実装と実配信を区別 / 変更内容: 会社の実装01dff8f/補正6f462e0、Web実装007365fをorigin/mainへ反映。会社Pages/整合CI成功、本番9URL監査pass、版付きCSS 4f569700dde2d1df・JS 219bfb43dad3e451がローカルとバイト一致。data-aiは200/selfcanonical/用途案内/旧ナビ消去を確認。Web公開写真の通常HTMLで日英韓の公式EXIFリンク、英韓200、Canon EOS R50検索200・本人指定写真あり・公式説明リンク・noindexを確認。公開整合CIとGitleaks成功。Semgrepは既存35指摘でfailureだが前回pinned結果の指摘本文と完全一致し今回の追加なし / 補足: /tmp/adry-exif-production-{audit.json,web.json,photo.html}。今回起動した検証Server4189は停止済み、従来3000/4173と常駐Pythonは変更なし。再起動・Functions/Rules/バックフィル不要。Googleの索引/AI要約、GA実着信、外部サービス管理、Cloudflare HTTP301は未実施/未検証。本人操作は会社external_service_steps.md。以降の記録だけのコミットは配信コードを変えずWeb [skip-cd]で再ビルドを省略する。


実装担当AI: Codex / 日付時間: 2026-12-18 JST / 変更箇所: 同階層の公開情報生成物・原稿 / 変更理由: 写真とEXIF中心の現行仕様へProductを更新 / 変更内容: 日英韓の9機能・5フロー、JPEG新規受付・EXIF Board・iOSカメラ・端末出力の境界を同期。旧機能を現行機能として紹介しない / 補足: 正本・根拠・検証・反映と制約は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の2026-12-18節。既存デザイン・法務本文・アプリ機能は不変。


実装担当AI: Codex / 日付時間: 2026-12-18 JST 提供画像 / 変更箇所: Product/EXIFの生成画像と説明 / 変更理由: 本人提供の現行iOS8画面を紹介へ反映 / 変更内容: 原画像を加工せず配置、日英韓alt/キャプション・構造化データを同期。実画面と体験URLの別写真を区別 / 補足: 正本・出典・検証・反映は /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md の本日「本人提供」節。仕様・デザイン・アプリは不変。
