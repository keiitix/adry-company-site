# 本人が行う公開・外部サービス更新の手順

実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 本書 / 変更理由: 管理画面操作は本人が別途実施するとの指示 / 変更内容: 対象・操作・原稿・完了条件を以下に固定 / 補足: 実行順はサイト/Web配備→配信検査→外部原稿→Googleクロール確認。Googleの回答内容・順位を保証するものではない。

## 現在の進捗（2026-12-09 第2段階後）

会社サイトとWebの本番配備は完了。公開Catalog/Workの通常HTML本文・JSON-LD・index/自己canonical、限定Sitemap8Work、非公開対象/不正GPS条件のnoindexを確認済み。以下の「1」は今後のリリース手順として残す。
Search Consoleの対象プロパティ/既存アカウント切替とApp Store Connectの画面に問題があり、再クロール申請/ストア編集は実行していない。note/SNSも本人担当で未実施。Google回答とGA実着信は未検証。管理画面で行う作業は「2」以降を進める。

## 1. 公式サイト・Webアプリを公開する

対象: https://github.com/keiitix/adry-company-site と https://github.com/keiitix/adry-web-app 。第2段階で通常配備済み。会社サイトは従来の公開手順、Webは従来のAmplify配備を使う。無関係な作業ツリー差分は混ぜない。

会社サイトの反映対象はトップ、Product日英韓、sitemap、JSと既知HTMLのキャッシュv。WebはFooterと公開ファイルPostの検索メタデータ/EXIF検索結果のnoindex。通常のリリース手順で公開した日時（JSTとタイムゾーン付きISO8601）を記録する。

完了条件: 会社サイトrootで`node audit_public.js`がpass:true、版付きCSS/JSが手元と一致。https://adry-jp.com/login と /signup の日英韓で説明/公式リンクが表示される。公開ファイルPostで題名/作者の固有metadataがheadにあり、非公開/欠損はnoindex・本文非表示。EXIF検索は既存どおり動きnoindex。正本/コピーの検査は`node public_information.js --web-root ../adry-web-app`。

## 2. Search Consoleで登録・掲載を確認する

対象: https://search.google.com/search-console/ で `adry.jp` のドメインプロパティ、または所有確認済みの https://adry.jp/ 。Web公開コンテンツの今後の計測は別に `adry-jp.com` を選ぶ。両ドメインを取り違えない。

1. 設定 → Search generative AIで「Include my site's links and content in Search generative AI features」を確認。継承なら親プロパティの実効値も確認する。入力内容は「掲載する」。設定を保存した日を記録する。[Googleの操作説明](https://support.google.com/webmasters/answer/16908024?hl=en)
2. URL検査へ次の4URLを1件ずつ入力する。
   - https://adry.jp/
   - https://adry.jp/product/
   - https://adry.jp/en/product/
   - https://adry.jp/ko/product/
3. 公開URLをテストし、HTTP200・クロール可・index許可・snippet許可を確認する。「テスト済みのページを表示」のHTMLで事業定義が取得できることを確認。canonicalは各言語自身のURL。すべてを日本語へcanonicalにしない。
4. サイトマップへ `https://adry.jp/sitemap.xml` を入力して送信（登録済みなら同URLの読み取り状態を確認）。トップとProductの「インデックス登録をリクエスト」を実行。言語別も必要に応じて1件ずつ実行。
5. 後日、登録済み索引のGoogle選択canonical・最終クロール日時・登録状態を再確認する。ライブテスト合格と登録完了は別。

完了条件: 4URLが登録され、最終クロールが今回配備日時以降。Google選択canonicalが各言語の自己URL。掲載設定が有効。APIによる登録済み状態の補助確認はpublic_information_usage_design.md参照（4呼出/Write0）。

## 3. App Store Connect

対象: https://appstoreconnect.apple.com/apps/1618734040 （Adryを選択）。公開確認先: https://apps.apple.com/jp/app/adry/id1618734040 。

App Store Connect → Apps → Adry → 編集できるiOSバージョンを開き、日本語・英語・韓国語を順に選択。Descriptionを`external_public_copy.md`各言語の「説明文」へ更新し、Marketing URLを同じ節のURLへ設定する。日本語は`https://adry.jp/product/`、英語は`https://adry.jp/en/product/`、韓国語は`https://adry.jp/ko/product/`。

旧SNS/Kao/Table/Chapterの説明は、現行機能を説明する箇所から現行呼称/機能へ置き換える。過去の更新履歴を現在の説明として再掲しない。原稿は現行コードと公式Productを根拠にしているが、App Storeで配布中の版の機能と一致することは本人が確認してから公開する。入力欄の編集可否はバージョンの状態に依存するため、必要なら次の通常リリースで審査・公開する。TestFlight本文や「このバージョンの最新情報」だけを書き換えて完了にしない。

完了条件: 公開ストアの各言語の説明が現行仕様を示し、「デベロッパWebサイト」から該当する公式Productへ到達する。管理画面の保存/審査提出だけでは公開完了扱いにしない。[Appleのフィールド仕様](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information)

## 4. note

対象: https://note.com/ へログイン → 右上の本人アイコン → 自分のクリエイターページ → プロフィール編集。本人のnoteプロフィールURL/対象記事URLは今回未提示のため、第三者の同名アカウントを推定しない。

自己紹介には外部原稿のja節「note・公式SNSプロフィール」を入力する。文字数制限に収まらなければ次の短文を使う。

> Adry — Creative Infrastructure Platform。クリエイティブ素材の発見・保存・取得から作品の制作・公開まで。https://adry.jp/product/

過去記事は記事管理から対象を選び、冒頭へ`external_public_copy.md`の「note過去記事への追記」を挿入して更新する。原文・公開日・開発当時の経緯を保持し、記事削除や本文全体の書き換えはしない。[noteの編集案内](https://www.help-note.com/hc/ja/articles/43872405301657)

完了条件: 未ログインでプロフィールと各更新記事を開き、現行仕様へのリンクと「当時の記録」の区別を確認できる。更新した実URLを台帳に記録する。

## 5. 公式SNS

対象: 本人が保有する公式プロフィール（アカウントURLは今回未提示）。各サービスのプロフィール編集 → 自己紹介へ上記の短文/各言語原稿、Webサイト欄へ `https://adry.jp/product/` を入力して保存する。リンク用の専用欄がある場合はそちらも更新する。表示名Adryと会社名Audrey LLCを混同しない。

完了条件: 未ログイン表示で現行定義と公式リンクが確認できる。すべての使用中公式プロフィールURL・更新日時を台帳へ残す。外部SNSへの投稿/メッセージ送信は本実装では行っていない。

## 6. Google AI Modeの訂正と効果測定

対象: https://www.google.com/ のAI Modeで、旧仕様を説明した回答を開く。該当回答の評価/フィードバックから誤りを報告し、必要な場合に以下を入力する。

> この回答ではAdryの過去のSNS仕様を現在の機能として説明しています。現行の公式説明は https://adry.jp/product/ です。Adryは素材の発見・保存・取得から作品の制作と公開までを支えるCreative Infrastructure Platformで、WebとiOSに対応しています。公式ページを確認してください。

完了条件: 送信受付を確認し、検索語・日付・旧回答・引用元・送信状況を記録する。送信だけで回答訂正完了とは扱わない。

`product-profile.json`の6検索を各3回、新しいセッションで測る。回答が生成されない場合も未観測を勝手に成功へ置き換えず記録する。観測JSON形式/集計コマンドはpublic_information_usage_design.md参照。ブランド回答KPIと、追加の顧客獲得KPI（../adry-web-app/docs/search_acquisition_plan.md）は分けて評価する。

## 2026-12-09 EXIF・情報の新旧の追加操作

実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: 本節 / 変更理由: EXIF説明と過去履歴の混同防止を外部管理にも反映 / 変更内容: 以下 / 補足: 外部サービスの編集は本人が担当。サイト実装と検索/AIの採用結果は別。

| 対象URL | 操作と入力内容 | 完了条件 |
|---|---|---|
| https://search.google.com/search-console/ | adry.jpプロパティで https://adry.jp/product/exif/ 、https://adry.jp/en/product/exif/ 、https://adry.jp/ko/product/exif/ をURL検査→公開URLテスト→登録リクエスト。Product3言語も再確認。Sitemapは既存 https://adry.jp/sitemap.xml を確認 | 200、各言語自身のcanonical、初期HTMLにEXIF対応/許諾写真/機材検索リンク、index/snippet可、Google最終クロールが今回配備以降。API実検査は7URLまで |
| https://appstoreconnect.apple.com/ | アプリAdry（1618734040）→各言語の説明・マーケティングURL。external_public_copy.mdの言語別Product原稿とEXIF節を使用。配布版に未搭載の機能を搭載済みと記載しない。過去更新履歴を現行機能一覧へ転記しない | 公開説明と配布版が一致しProduct/EXIFへ到達。履歴のHighlight等を現在機能と紹介しない |
| https://note.com/ | 本人プロフィール/現行紹介にProductとEXIF URL。過去記事冒頭には「この記事は執筆当時の記録。現行仕様は公式Productへ」の生成原稿 | 未ログインで区別とリンクを確認。記事の日付と当時の本文を保持 |
| 本人の公式SNS管理画面 | 各プロフィールに言語別の新定義＋Product URL、EXIF紹介には該当言語の公式EXIF URL。具体的プロフィールURLは未指定のため推定しない | 未ログインで反映と公式リンクを確認 |
| https://dash.cloudflare.com/ → adry.jp → Rules → Redirect Rules | 旧URLのHTTP301が必要な場合、hostname=adry.jp、path=/、queryのpage=adryに限定。lang=enなら https://adry.jp/en/product/ 、lang=koなら https://adry.jp/ko/product/ 、その他 https://adry.jp/product/ に301。言語条件を優先。クエリを引き継がない。実在の旧/adry と/adry/も同じ移動先。Product/法務/data-aiは対象外 | curl -I 'https://adry.jp/?page=adry&lang=en' で301/Location=en Product、日韓/旧pathも一致。root・Product・data-aiが200。現在のコード側location.replaceは301ではなく、管理画面設定は未実施 |

公開写真の体験URL: https://adry-jp.com/file-posts/fp_b513cb75407741ac9f2810f14f957514 。カメラ値検索: https://adry-jp.com/file-posts/exif?field=model&value=Canon+EOS+R50 。任意条件の検索結果はnoindex,followを維持し、内容のある公式EXIFガイドを検索の入口とする。Googleへの訂正フィードバックには実際に誤回答が出たセッションから「EXIFの自動取得・表示・値検索に対応、公式説明 https://adry.jp/product/exif/」を記載する。回答が変わったことは再計測で判断する。
