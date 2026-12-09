// 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/asset_cache_usage_design.md
// 📘 Product原稿と画面: /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md
// 🛡️ 旧Antigravity生成元を引き継ぐ。既存17画像は上書きしない。生成の最後に内容ハッシュ付きCSS/JSへ同期する。
// 🛠️ adry.jp プロダクト紹介ページ（日・英・韓 静的HTML生成スクリプト）
// JS無効状態の検索クローラー・AIエージェント・VC調査ツールが各言語で完全な本文・構造化データを直接取得できるよう、
// /product/index.html (ja), /en/product/index.html (en), /ko/product/index.html (ko) を同一構造で静的出力する。
const fs = require('node:fs');
const path = require('node:path');

const siteRoot = __dirname;
// 📘 公開情報の正本: /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md
const profile = require('./product-profile.json');
const featureContent = require('./product/features_content.json');
const currentContent = require('./product/current_content.json');

const LOCALES = {
  ja: {
    lang: 'ja',
    outRel: 'product/index.html',
    assetPrefix: '../assets',
    canonical: 'https://adry.jp/product/',
    ogLocale: 'ja_JP',
    pageTitle: 'Adry — Creative Infrastructure Platform | Ａｕｄｒｅｙ合同会社',
    metaDescription: 'Adryは、素材の提供（Upload）、Exif等の光学属性による発見（Discover）、Boardへの保存と選択の可視化（Save）、原本ファイルの取得（Download）、マルチフォーマット作品の公開（Work）を一貫して支える Creative Infrastructure Platform です。',
    nav: {
      home: 'ホーム',
      adry: 'Adry',
      product: 'プロダクト',
      terms: '利用規約',
      guidelines: 'ガイドライン',
      privacy: 'プライバシーポリシー',
      dataAi: 'データ・AI',
      support: '問い合わせ',
      commerce: '特定商取引法に基づく表記',
      copyright: '© 2025 Ａｕｄｒｅｙ合同会社. All rights reserved.',
      breadcrumbHome: 'ホーム',
      breadcrumbProduct: 'プロダクト',
    },
    hero: {
      category: 'Creative Infrastructure Platform',
      title: 'Adry',
      webLink: 'Web版を開く（adry-jp.com） ↗',
      iosLink: 'iOS版をApp Storeで見る ↗',
      statement: '素材が生まれ、選ばれ、新たな作品へと結実するまでの循環を、ひとつの基盤の上に。',
      summary: 'Adryは、写真・映像・音源・文書などの一次素材の提供から、光学メタデータ（Exif）による発見、Boardへの保存を通じた審美眼の可視化、制作ソフトウェアへ直結する原本ファイルの取得、そして完成したWorkの公開・循環までを一貫して支える Creative Infrastructure Platform です。「何を提供したか」「何を選んだか」「何を作ったか」がWebとiOSを横断して蓄積され、次の創作の土壌になります。',
    },
    indexLabel: 'プロダクトの5つの循環',
    flows: [
      {
        num: '01',
        id: 'upload',
        stage: 'Upload',
        shortSub: '素材を提供する',
        surface: 'Web · iOS',
        heading: 'Upload｜素材を提供する',
        lead: '一次素材を劣化や無断流出から守りながら、次の発見と制作につながる正規のプレビューおよび撮影メタデータとしてネットワークへ提供します。',
        cols: 3,
        steps: [
          {
            code: '01.1',
            title: '端末からファイルを選択する',
            img: '01-upload-select.png',
            w: 416,
            h: 880,
            frameClass: 'is-portrait',
            alt: 'Adryのファイルアップロード画面。写真・動画またはファイルを選択し、IMG_1957.heicの名前確認、追加保存先Board（Vinyl Archive）、公開権利確認にチェックを入れた状態',
            caption: 'Feedまたはプロフィールの「ファイルをアップロード」から端末内の写真・動画・音源・文書・テキスト（計30形式）を選択。公開前のタイトル調整、追加保存先Boardの指定、権利確認を行います。',
          },
          {
            code: '01.2',
            title: 'ファイルをアップロードし公開を確認する',
            img: '01-upload-published.png',
            w: 416,
            h: 880,
            frameClass: 'is-portrait',
            alt: 'アップロード完了後のFeed画面。IMG_1957.heicがFeedとMyBoardに保存され、公開プレビューが表示された状態',
            caption: '検査完了ごとに1ファイル＝1Postとして本人のFeedとMyBoard（および選択したBoard）へ自動保存されます。ブラウザからの無断直リンク保存は遮断されたまま、Adry内で即座にプレビュー・再生できます。',
          },
          {
            code: '01.3',
            title: 'Exifなどのメタデータを確認する',
            img: '01-upload-exif-ios.png',
            w: 860,
            h: 1870,
            frameClass: 'is-portrait is-paper',
            alt: 'iOSアプリのファイル詳細画面。右上のExifを展開し、カメラメーカーApple、iPhone 13 Pro Max、レンズ型番、焦点距離5.7mm、F1.5、1/60秒、ISO 200、解像度2820×3760、HEIF形式が表示された状態',
            caption: '公開された写真詳細の右上「Exif」から撮影メタデータを確認できます。GPS位置情報・撮影日時・シリアル番号等の個人情報は自動除外され、光学・機材情報（最大13項目）のみが構造化されます。',
          },
        ],
      },
      {
        num: '02',
        id: 'discover',
        stage: 'Discover',
        shortSub: '素材を発見する',
        surface: 'Web · iOS',
        heading: 'Discover｜素材を発見する',
        lead: '消費的なタイムラインではなく、カメラ・レンズ・露出といった「どの機材・条件で捉えられたか」の事実と、作り手のAccount Boardを起点に素材を発見できます。',
        cols: 2,
        steps: [
          {
            code: '02.1',
            title: 'Feedから写真を選択する',
            img: '02-discover-feed.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: 'AdryのFeed画面。複数の写真ファイルPostがグリッド状に並び、IMG_1957.heicを選択する前の状態',
            caption: 'Feedに並ぶ写真やクリエイティブリソースから関心のあるファイルを選択し、詳細プレビューを開きます。',
          },
          {
            code: '02.2',
            title: 'Exif情報を表示し、機材・光学属性を選択する',
            img: '02-discover-exif.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: '写真詳細画面でExifテーブルを展開した状態。カメラメーカーApple、カメラ型番iPhone 13 Pro Max、レンズ型番、F1.5、ISO 200などの値に下線が付いている',
            caption: '詳細画面右上の「Exif」を開くと、カメラメーカー・型番・レンズ・焦点距離・F値・ISO感度などの値が下線付きリンクとして表示されます。任意の属性値を選択して横断探索へ進みます。',
          },
          {
            code: '02.3',
            title: '同じ属性を持つ写真の一覧を表示する',
            img: '02-discover-list.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: 'カメラメーカーAppleの属性で集約された公開写真Post一覧画面（5件・新しい順）',
            caption: '選択した属性値と一致する公開写真Postが新しい順にFeed形式で一覧表示されます。同じカメラやレンズ、同じISO感度で撮影された他の表現を横断して比較・発見できます。',
          },
          {
            code: '02.4',
            title: '作者のAccount Boardへ移動する',
            img: '02-discover-account.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: '作者Kent Nakamura (@kent) のAccount Board画面。作者が公開・保存した写真リソースの一覧が表示されている',
            caption: '詳細画面左上の下線付き作者名を選択すると、その作者のAccount Boardへ移動します。1枚の写真から作り手本人の素材アーカイブやキュレーション全体へと文脈を辿れます。',
          },
        ],
      },
      {
        num: '03',
        id: 'save',
        stage: 'Save',
        shortSub: '何を選んだか',
        surface: 'Web · iOS',
        heading: 'Save｜何を選んだか',
        lead: '何を制作したかと同じく、「何を選び、どう名付けて構成したか」もクリエイターの審美眼を示す重要な記録です。Boardへの保存が選択の文脈を可視化します。',
        cols: 3,
        steps: [
          {
            code: '03.1',
            title: '他者のファイルを選択する',
            img: '03-save-select.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: 'ファイル詳細画面。写真プレビューの下に下線付きの「保存」ボタンと「通報する」ボタンが表示された状態',
            caption: 'Feed・探索・詳細画面で他者のファイルPost（またはWork）を0.4秒長押しするか、詳細画面の「保存」を選択して保存モーダルを起動します。',
          },
          {
            code: '03.2',
            title: 'Boardに保存する',
            img: '03-save-modal.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: '保存モーダル画面。コマンド欄に { Vinyl Archive } rambler_session.public が入力され、公開範囲「公開」と保存先Board「Vinyl Archive」が選択された状態',
            caption: '1行の「コマンド」欄（{ Board名 } 保存名.public）と保存先リストから格納するBoard・保存名・公開範囲（公開／非公開）を指定して保存します。',
          },
          {
            code: '03.3',
            title: '保存したリソースをBoardで確認する',
            img: '03-save-board.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: 'Vinyl Archive (@vinyl_archive) Board画面。保存名 rambler_session が付与された状態でリソースが先頭に並んでいる',
            caption: '保存したリソースは指定したBoardおよび自身のAccount Board・Feedに反映され、独自に付与した保存名とともにリファレンス基盤として確認・共有できます。',
          },
        ],
      },
      {
        num: '04',
        id: 'download',
        stage: 'Download',
        shortSub: '素材を取得する',
        surface: 'Web Desktop',
        heading: 'Download｜素材を取得する',
        lead: '閲覧面での無断スクレイピングを遮断しつつ、実制作の場面では保存コマンドで形式を指定するだけで、再圧縮のない原本ファイルを制作環境へ直接取得できます。',
        cols: 3,
        steps: [
          {
            code: '04.1',
            title: '取得したいファイルをWebで選択する',
            img: '04-download-select.png',
            w: 1010,
            h: 896,
            frameClass: 'is-desktop-tall',
            alt: 'Webデスクトップ版のファイル詳細画面。左サイドバーとIMG_1957.heicの高解像度プレビューおよび下部の「保存」ボタンが表示された状態',
            caption: 'Web版デスクトップ画面で取得したいファイルPostを選択し、Exifの解像度やファイル形式を確認のうえ「保存」を開きます。',
          },
          {
            code: '04.2',
            title: '保存コマンドでファイル形式を指定する',
            img: '04-download-command.png',
            w: 1010,
            h: 720,
            frameClass: 'is-desktop-tall',
            alt: 'Webデスクトップ版の保存モーダル。コマンド欄に拡張子を明示した { Vinyl Archive } rambler_sleeve_master.heic.public が入力された状態',
            caption: '保存モーダルの「コマンド」欄に元のファイル拡張子（.heic / .jpg / .png / .wav / .mp4 / .pdf 等30形式）を明示して保存を実行します。',
          },
          {
            code: '04.3',
            title: '原本ファイルを端末に取得し制作ソフトで利用する',
            img: '04-download-complete.png',
            w: 1010,
            h: 720,
            frameClass: 'is-desktop-tall',
            alt: '保存確定後のWebデスクトップ版 Vinyl Archive Board画面。「Feedに保存しました」の通知とともに、rambler_sleeve_master.heic が保存・端末出力された状態',
            caption: 'Boardへの保存確定と同時に、プレビュー変換データではない原本ファイル（原形式・原バイト）が端末へダウンロードされ、現像・デザイン・映像編集・DAW等の制作ソフトウェアでそのまま利用できます。',
          },
        ],
      },
      {
        num: '05',
        id: 'work',
        stage: 'Work',
        shortSub: '何を作ったか',
        surface: 'Web · iOS',
        heading: 'Work｜何を作ったか',
        lead: '素材と着想から生まれた完成作品を、単一フォーマットの投稿ではなく複合表現の「Work」として編成・公開し、次の発見と保存の循環へと送り出します。',
        cols: 2,
        steps: [
          {
            code: '05.1',
            title: 'ARCHIVE STUDIOでWorkを作成する',
            img: '05-work-studio.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: 'ARCHIVE STUDIOの作品編集画面。作品名「THE AWAKENING — VINYL & MONOLITH」と、形式（音楽・写真・ZINE・服の複数選択）、右側のLIVE SUMMARYが表示された状態',
            caption: 'プロフィールの「Work」からARCHIVE STUDIOを開き、作品名と表現形式（文章・音楽・映像・写真・ZINE／服・イベントの6形式から複数選択可）、カバー画像、各形式のメディアや仕様を構成します。',
          },
          {
            code: '05.2',
            title: '制作したWorkを公開する',
            img: '05-work-publish.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: 'ARCHIVE STUDIO下部の公開設定画面。ZINE仕様、一言メモ、公開状態「公開」が黒塗りで選択され、赤色の「変更を保存する」ボタンが表示された状態',
            caption: '仕様・一言メモ・Feedでの見え方（カード／Grid）・素材の端末保存許可を設定し、「04 / 公開状態」を「公開」にして保存すると、Public Catalogおよび作品固有の公開URLへ公開されます。',
          },
          {
            code: '05.3',
            title: '公開カタログと形式別ギャラリーでの閲覧',
            img: '05-work-gallery.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: '公開されたWorkの写真鑑賞ギャラリー画面（ARCHIVE A—04 PHOTOGRAPHY / SLEEVE & GROOVE 01）と下部のWORK DETAILSリンク',
            caption: '公開されたWorkはPublic Catalogに索引化され、ログイン不要の公開URLから写真ギャラリー・音楽プレイヤー・映像・文章・ZINE仕様・イベント情報ごとの鑑賞画面と WORK DETAILS を閲覧できます。',
          },
          {
            code: '05.4',
            title: '他者が閲覧・保存できる状態で循環する',
            img: '05-work-share-save.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: '公開WorkのSHARE / 共有モーダル。LINK CARDプレビューの下に「01 Feedに保存する」「02 URLをコピー」「03 その他の方法で共有」が表示された状態',
            caption: '閲覧者は公開カタログやFeed上のWorkカードの0.4秒長押し、または「SHARE / 共有」モーダルの「01 Feedに保存する」から保存モーダルを開き、自身のFeedや任意のBoardへ作品を保存できます。',
          },
        ],
      },
    ],
    specs: {
      heading: 'Platform Architecture & Specifications',
      note: 'Adryの現行本番環境および設計仕様に基づく製品概要です。',
      rows: [
        ['プロダクト名', 'Adry（オードリー）'],
        ['事業カテゴリー', 'Creative Infrastructure Platform'],
        ['コアワークフロー', '01. Upload（素材提供） / 02. Discover（Exif・作者探索） / 03. Save（Boardキュレーション） / 04. Download（原本ファイル取得） / 05. Work（作品制作・公開カタログ）'],
        ['提供プラットフォーム', 'Webアプリケーション（<a href="https://adry-jp.com/" target="_blank" rel="noopener noreferrer">https://adry-jp.com/</a>） / iOSアプリ（<a href="https://apps.apple.com/app/adry/id1618734040" target="_blank" rel="noopener noreferrer">App Store</a>）'],
        ['対応ファイル形式（30形式）', '画像（JPG, JPEG, PNG, WebP, GIF, HEIC, HEIF） / 映像（MP4, MOV, WebM, M4V） / 音源（MP3, M4A, WAV, FLAC, AAC, AIFF, OGG） / 文書・テキスト（PDF, TXT, DOC, DOCX, XLS, XLSX, PPT, PPTX, Pages, Numbers, Keynote）'],
        ['メタデータ・原本保護', '許可リスト方式による撮影Exif抽出（最大13項目・GPS位置情報やシリアル番号等の個人情報は自動除外）。通常閲覧時はCanvas描画・チャンク配信により無断保存を遮断し、Web保存コマンドでの明示的な形式指定時（および作者が許可したWork素材）のみ原バイトで端末出力を実行。'],
        ['Work対応表現形式（6形式）', '文章（Essay） / 音楽（Music） / 映像（Video） / 写真（Photography） / ZINE・服（Object） / イベント（Event） — ARCHIVE STUDIOにて複数形式の統合編成およびPublic Catalog公開に対応。'],
        ['データとAIの取り扱い', 'ユーザーが投稿・提供した素材および作品を、当社または外部AI事業者の基盤モデルの学習データとして利用することはありません（詳細：<a href="/data-ai/">データの取り扱いとAIについて</a>）。'],
        ['運営会社', 'Ａｕｄｒｅｙ合同会社（Audrey LLC） / 設立：2024年4月17日 / 代表：中村研斗 / 所在地：大阪府吹田市山手町3−9−13-207'],
      ],
    },
    jsonLd: {
      orgName: 'Ａｕｄｒｅｙ合同会社',
      orgAltName: 'Audrey LLC',
      founderName: '中村研斗',
      addressLocality: '吹田市',
      addressRegion: '大阪府',
      streetAddress: '山手町3-9-13-207',
      postalCode: '565-0845',
      appDescription: '素材の提供（Upload）、Exif等の光学メタデータによる発見（Discover）、Boardへの保存による選択の可視化（Save）、原本ファイルの取得（Download）、複合形式の作品公開（Work）を統合した Creative Infrastructure Platform。',
      features: [
        '01. Upload: 30形式のクリエイティブ素材アップロード、Adry内保護プレビュー、個人情報を除外した13項目の光学Exif構造化表示',
        '02. Discover: カメラメーカー・型番・レンズ・ISO等のExif属性値による同一条件の写真横断探索と作者Account Boardへの遷移',
        '03. Save: 1行保存コマンドとBoard選択による他者リソースのキュレーション保存・選択文脈の可視化',
        '04. Download: Web保存コマンドの拡張子指定による再圧縮なし原本ファイル（原形式・原バイト）の端末ダウンロードと制作ソフト連携',
        '05. Work: ARCHIVE STUDIOでの6形式（文章・音楽・映像・写真・ZINE/服・イベント）作品制作、Public Catalog公開、他者による閲覧・保存',
      ],
    },
  },

  en: {
    lang: 'en',
    outRel: 'en/product/index.html',
    assetPrefix: '../../assets',
    canonical: 'https://adry.jp/en/product/',
    ogLocale: 'en_US',
    pageTitle: 'Adry — Creative Infrastructure Platform | Audrey LLC',
    metaDescription: 'Adry is a Creative Infrastructure Platform connecting primary asset publishing (Upload), optical Exif metadata discovery (Discover), visible curation on Boards (Save), lossless original file retrieval (Download), and multi-format Work publishing (Work).',
    nav: {
      home: 'Home',
      adry: 'Adry',
      product: 'Product',
      terms: 'Terms',
      guidelines: 'Guidelines',
      privacy: 'Privacy',
      dataAi: 'Data & AI',
      support: 'Support',
      commerce: 'Legal Notice',
      copyright: '© 2025 Audrey LLC. All rights reserved.',
      breadcrumbHome: 'Home',
      breadcrumbProduct: 'Product',
    },
    hero: {
      category: 'Creative Infrastructure Platform',
      title: 'Adry',
      webLink: 'Open Web Application (adry-jp.com) ↗',
      iosLink: 'View iOS App on the App Store ↗',
      statement: 'One continuous infrastructure where raw materials are shared, discovered, curated, retrieved intact, and shaped into new works.',
      summary: 'Adry is a Creative Infrastructure Platform supporting the full lifecycle of creative production — from providing primary photography, video, audio, and document assets, to discovering materials through optical Exif metadata, recording curation on Boards, retrieving byte-exact original files for production software, and publishing finished multi-format Works across Web and iOS.',
    },
    indexLabel: 'Five Core Product Flows',
    flows: [
      {
        num: '01',
        id: 'upload',
        stage: 'Upload',
        shortSub: 'Provide Materials',
        surface: 'Web · iOS',
        heading: 'Upload | Provide Creative Materials',
        lead: 'Primary creative files enter the network protected against casual scraping while surfacing verified previews and clean optical metadata for discovery.',
        cols: 3,
        steps: [
          {
            code: '01.1',
            title: 'Select files from your device',
            img: '01-upload-select.png',
            w: 416,
            h: 880,
            frameClass: 'is-portrait',
            alt: 'Adry upload modal showing photo/video and file pickers, selected file IMG_1957.heic, destination Board Vinyl Archive checked, and publishing rights confirmation checked',
            caption: 'Open "Upload files" from Feed or Profile to select photos, videos, audio, documents, or text (30 supported formats). Adjust the title before upload, assign additional destination Boards, and confirm publishing rights.',
          },
          {
            code: '01.2',
            title: 'Upload and verify the published file',
            img: '01-upload-published.png',
            w: 416,
            h: 880,
            frameClass: 'is-portrait',
            alt: 'Adry Feed after upload completion showing IMG_1957.heic automatically saved to Feed and MyBoard with protected canvas preview',
            caption: 'Upon validation, each file is published as an individual Post and automatically saved to the creator’s Feed, MyBoard, and selected Boards. Unauthorized direct browser downloads are blocked while native in-app preview remains instant.',
          },
          {
            code: '01.3',
            title: 'Inspect Exif and technical metadata',
            img: '01-upload-exif-ios.png',
            w: 860,
            h: 1870,
            frameClass: 'is-portrait is-paper',
            alt: 'Adry iOS file detail view with Exif expanded, displaying Apple, iPhone 13 Pro Max, lens model, 5.7mm focal length, F1.5, 1/60s, ISO 200, 2820x3760 resolution, and HEIF format',
            caption: 'Open "Exif" at the top right of a published photograph to verify camera and optical parameters. Private data such as GPS coordinates, timestamps, and serial numbers are stripped automatically, retaining up to 13 allowlisted optical fields.',
          },
        ],
      },
      {
        num: '02',
        id: 'discover',
        stage: 'Discover',
        shortSub: 'Discover Materials',
        surface: 'Web · iOS',
        heading: 'Discover | Explore by Optical Craft & Creator',
        lead: 'Move beyond opaque algorithmic feeds by exploring how an image was physically captured — pivoting across camera bodies, lenses, and exposure values directly to the creator’s Account Board.',
        cols: 2,
        steps: [
          {
            code: '02.1',
            title: 'Select a photograph from the Feed',
            img: '02-discover-feed.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: 'Adry Feed displaying photography File Posts arranged in a clean masonry grid',
            caption: 'Browse photography and creative materials in the Feed and select a Post to open its dedicated detail viewer.',
          },
          {
            code: '02.2',
            title: 'Display Exif metadata and select an attribute value',
            img: '02-discover-exif.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: 'File Post detail view with Exif table expanded, showing underlined clickable values for Camera Make (Apple), Camera Model (iPhone 13 Pro Max), Lens, Aperture, and ISO',
            caption: 'Expand "Exif" to reveal underlined interactive values for camera make, model, lens, focal length, aperture, shutter speed, ISO, and resolution. Select any value to pivot across matching photography.',
          },
          {
            code: '02.3',
            title: 'Browse all photographs sharing that attribute',
            img: '02-discover-list.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: 'Exif attribute feed listing 5 public photo Posts captured with Camera Make: Apple ordered newest first',
            caption: 'Adry renders a chronological Feed of public photo Posts matching that exact Exif value — enabling creators to study how different photographers work with the same camera, lens, or sensitivity.',
          },
          {
            code: '02.4',
            title: 'Navigate to the creator’s Account Board',
            img: '02-discover-account.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: 'Account Board of creator Kent Nakamura (@kent) showing published and curated photography resources',
            caption: 'Select the underlined author name at the top left of the detail view to visit the creator’s Account Board and explore the broader body of materials they have provided and curated.',
          },
        ],
      },
      {
        num: '03',
        id: 'save',
        stage: 'Save',
        shortSub: 'What You Chose',
        surface: 'Web · iOS',
        heading: 'Save | Record What You Chose',
        lead: 'Aesthetic judgment is visible in selection as much as in creation. Saving materials onto Boards records what a creator chose, how they named it, and how resources relate.',
        cols: 3,
        steps: [
          {
            code: '03.1',
            title: 'Select another creator’s file',
            img: '03-save-select.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: 'File Post detail view showing the photograph and underlined Save and Report action buttons',
            caption: 'Long-press any cell for 0.4 seconds in Feed or Explore, or press "Save" on the file detail screen to invoke the unified Save modal.',
          },
          {
            code: '03.2',
            title: 'Save to a Board with name and visibility',
            img: '03-save-modal.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: 'Save modal with one-line command { Vinyl Archive } rambler_session.public, Public visibility active, and Vinyl Archive Board selected',
            caption: 'Use the one-line Command input ({ Board } name.public) and destination checkboxes to assign a custom save name, public or private visibility, and target Boards.',
          },
          {
            code: '03.3',
            title: 'Verify curated resources on the Board',
            img: '03-save-board.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: 'Vinyl Archive (@vinyl_archive) Board displaying the saved resource under its curated name rambler_session',
            caption: 'The saved file appears immediately on the chosen Board, the user’s Account Board, and Feed — building an organized, attributed reference collection.',
          },
        ],
      },
      {
        num: '04',
        id: 'download',
        stage: 'Download',
        shortSub: 'Retrieve Originals',
        surface: 'Web Desktop',
        heading: 'Download | Retrieve Lossless Originals for Production',
        lead: 'While casual browser scraping is blocked on previews, creators on Web can specify a file extension in the save command to download the exact original bytes directly into external creative software.',
        cols: 3,
        steps: [
          {
            code: '04.1',
            title: 'Select a file on Web Desktop',
            img: '04-download-select.png',
            w: 1010,
            h: 896,
            frameClass: 'is-desktop-tall',
            alt: 'Adry Web desktop detail screen showing left sidebar navigation, high-resolution preview of IMG_1957.heic, and Save button',
            caption: 'Open the target File Post on Adry Web, verify its resolution and native format via Exif, and press "Save".',
          },
          {
            code: '04.2',
            title: 'Specify the file format in the save command',
            img: '04-download-command.png',
            w: 1010,
            h: 720,
            frameClass: 'is-desktop-tall',
            alt: 'Adry Web desktop Save modal with explicit extension command { Vinyl Archive } rambler_sleeve_master.heic.public',
            caption: 'Specify the native file extension (.heic, .jpg, .png, .wav, .mp4, .pdf, and all 30 supported upload formats) directly in the one-line Command field and confirm.',
          },
          {
            code: '04.3',
            title: 'Download the original file for external creative tools',
            img: '04-download-complete.png',
            w: 1010,
            h: 720,
            frameClass: 'is-desktop-tall',
            alt: 'Adry Web desktop Vinyl Archive Board after saving and downloading the byte-exact original file rambler_sleeve_master.heic',
            caption: 'Alongside recording the Board save, Adry streams and downloads the uncompressed, byte-exact original file to your computer — ready for immediate import into photo development, design, video editing, or DAW software.',
          },
        ],
      },
      {
        num: '05',
        id: 'work',
        stage: 'Work',
        shortSub: 'What You Built',
        surface: 'Web · iOS',
        heading: 'Work | Publish What You Built',
        lead: 'Finished creations are structured in ARCHIVE STUDIO as multi-format Works, indexed in the Public Catalog, and circulated back into Feeds and Boards for others to experience and save.',
        cols: 2,
        steps: [
          {
            code: '05.1',
            title: 'Compose a multi-format Work in ARCHIVE STUDIO',
            img: '05-work-studio.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: 'ARCHIVE STUDIO Edit Work interface showing title THE AWAKENING — VINYL & MONOLITH, selected formats Music, Photography, and ZINE/Garments, and Live Summary',
            caption: 'Open ARCHIVE STUDIO from Profile ("Work") to set the title, combine up to six formats (Text, Music, Video, Photography, ZINE / Garments, Events), and assemble cover art, media blocks, and specifications.',
          },
          {
            code: '05.2',
            title: 'Configure permissions and publish the Work',
            img: '05-work-publish.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: 'ARCHIVE STUDIO bottom form showing object specifications, one-line note, Visibility set to Published, and red Save Changes button',
            caption: 'Set Feed display presentation (Card or Grid), optional per-media device export permissions, and a one-line note, then switch Visibility ("04 / Status") to "Published" and save.',
          },
          {
            code: '05.3',
            title: 'Present in Public Catalog and format-specific galleries',
            img: '05-work-gallery.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: 'Published Work photography gallery screen (ARCHIVE A—04 PHOTOGRAPHY / SLEEVE & GROOVE 01) with WORK DETAILS navigation',
            caption: 'Published Works appear in the Public Catalog with dedicated, login-free URLs featuring editorial format views for photography, audio tracks, video, essays, ZINE/garment specs, events, and WORK DETAILS.',
          },
          {
            code: '05.4',
            title: 'Viewed and saved onto Feeds & Boards by others',
            img: '05-work-share-save.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: 'SHARE modal on a published Work displaying the 38.2/61.8 LINK CARD preview and option 01 Save to Feed, 02 Copy URL, and 03 Share via device',
            caption: 'Other users can long-press a Work card for 0.4 seconds or open the SHARE menu ("01 Save to Feed") to launch the Save modal and curate the Work onto their own Feed and Boards.',
          },
        ],
      },
    ],
    specs: {
      heading: 'Platform Architecture & Specifications',
      note: 'Factual technical and product summary of the live Adry platform.',
      rows: [
        ['Product Name', 'Adry'],
        ['Business Category', 'Creative Infrastructure Platform'],
        ['Core Operational Loop', '01. Upload (Provide Materials) / 02. Discover (Optical Exif & Creator Exploration) / 03. Save (Board Curation) / 04. Download (Byte-Exact Original Retrieval) / 05. Work (Multi-Format Publishing & Public Catalog)'],
        ['Supported Platforms', 'Web Application (<a href="https://adry-jp.com/" target="_blank" rel="noopener noreferrer">https://adry-jp.com/</a>) / iOS Application (<a href="https://apps.apple.com/app/adry/id1618734040" target="_blank" rel="noopener noreferrer">App Store</a>)'],
        ['Supported File Formats (30)', 'Images (JPG, JPEG, PNG, WebP, GIF, HEIC, HEIF) / Video (MP4, MOV, WebM, M4V) / Audio (MP3, M4A, WAV, FLAC, AAC, AIFF, OGG) / Documents & Text (PDF, TXT, DOC, DOCX, XLS, XLSX, PPT, PPTX, Pages, Numbers, Keynote)'],
        ['Metadata & Asset Integrity', 'Allowlisted 13-field photographic Exif extraction (automatically stripping GPS location, timestamps, serial numbers, and device identifiers). Canvas & chunked delivery prevents unauthorized scraping during browsing, while authenticated Web save commands (and creator-authorized Work media) deliver original bytes intact.'],
        ['Work Expression Formats (6)', 'Text (Essay) / Music (Audio) / Video / Photography / ZINE & Garments (Object) / Events — authored in ARCHIVE STUDIO and indexed in the Public Catalog.'],
        ['AI & Foundation Model Policy', 'User-uploaded materials and Works are never used by Audrey LLC or external AI providers to train foundation models (Details: <a href="/data-ai/">Data Handling & AI Policy</a>).'],
        ['Operating Company', 'Audrey LLC (Ａｕｄｒｅｙ合同会社) / Founded: April 17, 2024 / Representative: Kento Nakamura / Location: 3-9-13-207 Yamate-cho, Suita-shi, Osaka, Japan'],
      ],
    },
    jsonLd: {
      orgName: 'Audrey LLC',
      orgAltName: 'Ａｕｄｒｅｙ合同会社',
      founderName: 'Kento Nakamura',
      addressLocality: 'Suita-shi',
      addressRegion: 'Osaka',
      streetAddress: '3-9-13-207 Yamate-cho',
      postalCode: '565-0845',
      appDescription: 'Creative Infrastructure Platform uniting primary asset publishing (Upload), optical Exif metadata discovery (Discover), visible Board curation (Save), lossless original file retrieval (Download), and multi-format Work publishing (Work).',
      features: [
        '01. Upload: 30-format creative asset upload with protected in-app preview and privacy-safe 13-field optical Exif indexing',
        '02. Discover: Attribute-based visual discovery across camera make, model, lens, and ISO values plus direct navigation to creator Account Boards',
        '03. Save: One-line save command and Board curation making creative selection and naming visible across Boards and Account Boards',
        '04. Download: Byte-exact original file download via explicit format extension commands on Web for seamless use in external production software',
        '05. Work: Multi-format Work composition in ARCHIVE STUDIO across Text, Music, Video, Photography, ZINE/Garments, and Events, published to the Public Catalog and savable by others',
      ],
    },
  },

  ko: {
    lang: 'ko',
    outRel: 'ko/product/index.html',
    assetPrefix: '../../assets',
    canonical: 'https://adry.jp/ko/product/',
    ogLocale: 'ko_KR',
    pageTitle: 'Adry — Creative Infrastructure Platform | 오드리 합동회사',
    metaDescription: 'Adry는 소재 제공(Upload), Exif 광학 메타데이터 기반 발견(Discover), Board 저장을 통한 선택의 시각화(Save), 원본 파일 취득(Download), 복합 형식 작품 공개(Work)를 통합한 Creative Infrastructure Platform입니다.',
    nav: {
      home: '홈',
      adry: 'Adry',
      product: '프로덕트',
      terms: '이용약관',
      guidelines: '가이드라인',
      privacy: '개인정보처리방침',
      dataAi: '데이터・AI',
      support: '문의',
      commerce: '특정상거래법 표기',
      copyright: '© 2025 Audrey LLC. All rights reserved.',
      breadcrumbHome: '홈',
      breadcrumbProduct: '프로덕트',
    },
    hero: {
      category: 'Creative Infrastructure Platform',
      title: 'Adry',
      webLink: 'Web 앱 열기 (adry-jp.com) ↗',
      iosLink: 'App Store에서 iOS 앱 보기 ↗',
      statement: '원본 소재가 제공되고 발견되어 새로운 작품으로 완성되기까지의 순환을 하나의 기반 위에.',
      summary: 'Adry는 사진·영상·음원·문서 등 1차 소재의 제공부터 광학 메타데이터(Exif)를 통한 발견, Board 저장을 통한 안목의 시각화, 제작 소프트웨어로 직결되는 원본 파일 취득, 그리고 완성된 Work의 공개와 순환까지 일관되게 지원하는 Creative Infrastructure Platform입니다.',
    },
    indexLabel: '프로덕트의 5가지 핵심 흐름',
    flows: [
      {
        num: '01',
        id: 'upload',
        stage: 'Upload',
        shortSub: '소재를 제공하다',
        surface: 'Web · iOS',
        heading: 'Upload｜소재를 제공하다',
        lead: '1차 창작 소재를 무단 유출과 열화로부터 보호하면서, 다음 발견과 제작으로 이어지는 정규 미리보기 및 광학 메타데이터로 네트워크에 제공합니다.',
        cols: 3,
        steps: [
          {
            code: '01.1',
            title: '기기에서 파일 선택',
            img: '01-upload-select.png',
            w: 416,
            h: 880,
            frameClass: 'is-portrait',
            alt: 'Adry 파일 업로드 모달 화면. 사진·동영상 및 파일 선택 버튼, 선택된 IMG_1957.heic, 추가 저장처 Board(Vinyl Archive) 및 공개 권리 확인 체크 상태',
            caption: 'Feed 또는 프로필의 업로드 바에서 사진·영상·음원·문서·텍스트(총 30개 형식)를 선택하고, 제목 조정 및 추가 저장 Board 지정, 공개 권리 확인을 진행합니다.',
          },
          {
            code: '01.2',
            title: '파일 업로드 및 공개 반영 확인',
            img: '01-upload-published.png',
            w: 416,
            h: 880,
            frameClass: 'is-portrait',
            alt: '업로드 완료 후 IMG_1957.heic가 Feed와 MyBoard에 자동 반영되어 표시된 화면',
            caption: '검사가 완료되면 1파일=1Post로 본인의 Feed와 MyBoard(및 지정한 Board)에 자동 반영됩니다. 브라우저에서의 무단 직접 저장은 차단되며 Adry 내에서 즉시 미리보기·재생할 수 있습니다.',
          },
          {
            code: '01.3',
            title: 'Exif 등 메타데이터 확인',
            img: '01-upload-exif-ios.png',
            w: 860,
            h: 1870,
            frameClass: 'is-portrait is-paper',
            alt: 'iOS 앱 파일 상세 화면에서 우측 상단 Exif를 열어 Apple, iPhone 13 Pro Max, 렌즈, 초점거리 5.7mm, F1.5, 1/60초, ISO 200, 해상도 2820×3760, HEIF 형식을 확인하는 화면',
            caption: '공개된 사진 상세 우측 상단의 Exif에서 촬영 정보를 확인합니다. GPS 위치 정보·시리얼 번호 등 개인정보는 자동 제외되고 허용된 최대 13개 광학 항목만 구조화되어 표시됩니다.',
          },
        ],
      },
      {
        num: '02',
        id: 'discover',
        stage: 'Discover',
        shortSub: '소재를 발견하다',
        surface: 'Web · iOS',
        heading: 'Discover｜소재를 발견하다',
        lead: '카메라·렌즈·노출 등 물리적 촬영 속성과 창작자의 Account Board를 기점으로 소재와 사람을 입체적으로 탐색합니다.',
        cols: 2,
        steps: [
          {
            code: '02.1',
            title: 'Feed에서 사진 선택',
            img: '02-discover-feed.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: 'Adry Feed에 정렬된 사진 파일 Post 그리드 화면',
            caption: 'Feed에 배열된 사진과 크리에이티브 리소스 중 관심 있는 파일을 선택해 상세 뷰어를 엽니다.',
          },
          {
            code: '02.2',
            title: 'Exif 정보를 열고 카메라·렌즈 속성 선택',
            img: '02-discover-exif.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: '사진 상세 화면에서 Exif 표를 펼쳐 Apple, iPhone 13 Pro Max, 렌즈명, F1.5, ISO 200 등의 밑줄 링크 값이 표시된 상태',
            caption: '우측 상단 Exif를 펼치면 카메라 제조사·기종·렌즈·초점거리·조리개·ISO 감도 등의 값이 밑줄 링크로 표시됩니다. 원하는 속성 값을 선택해 탐색을 이어갑니다.',
          },
          {
            code: '02.3',
            title: '동일한 속성을 가진 사진 목록 표시',
            img: '02-discover-list.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: '카메라 제조사 Apple 조건과 일치하는 공개 사진 Post 5건이 최신순으로 정렬된 목록 화면',
            caption: '선택한 Exif 속성 값과 일치하는 공개 사진 Post가 최신순 Feed 형식으로 나열되어, 동일한 장비나 조건으로 촬영된 다양한 시선을 비교·발견할 수 있습니다.',
          },
          {
            code: '02.4',
            title: '작가의 Account Board로 이동',
            img: '02-discover-account.png',
            w: 1010,
            h: 688,
            frameClass: 'is-landscape',
            alt: '작가 Kent Nakamura (@kent)의 Account Board 화면에 공개 및 저장된 리소스가 나열된 모습',
            caption: '상세 화면 좌측 상단의 밑줄 표시된 작가 이름을 선택하면 해당 창작자의 Account Board로 이동하여, 작가가 제공·수집한 다른 소재들을 함께 탐색할 수 있습니다.',
          },
        ],
      },
      {
        num: '03',
        id: 'save',
        stage: 'Save',
        shortSub: '무엇을 선택했는가',
        surface: 'Web · iOS',
        heading: 'Save｜무엇을 선택했는가',
        lead: '무엇을 만들었는지뿐 아니라 무엇을 고르고 어떤 이름으로 묶었는지도 창작자의 고유한 관점입니다. Board 저장을 통해 선택의 맥락을 아카이브화합니다.',
        cols: 3,
        steps: [
          {
            code: '03.1',
            title: '타인의 파일 선택',
            img: '03-save-select.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: '파일 상세 화면 하단에 밑줄이 있는 저장 및 신고 버튼이 표시된 모습',
            caption: 'Feed나 탐색 화면에서 셀을 0.4초 길게 누르거나 상세 화면의 저장 버튼을 눌러 저장 모달을 실행합니다.',
          },
          {
            code: '03.2',
            title: 'Board에 저장',
            img: '03-save-modal.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: '저장 모달의 명령어 입력란에 { Vinyl Archive } rambler_session.public 이 입력되고 Vinyl Archive Board가 선택된 화면',
            caption: '1줄 명령어 입력란({ Board명 } 저장명.public)과 저장처 목록에서 대상 Board, 저장 이름, 공개 범위(공개/비공개)를 지정해 저장합니다.',
          },
          {
            code: '03.3',
            title: '저장한 리소스를 Board에서 확인',
            img: '03-save-board.png',
            w: 416,
            h: 920,
            frameClass: 'is-portrait',
            alt: 'Vinyl Archive (@vinyl_archive) Board에 저장명 rambler_session 으로 리소스가 반영된 화면',
            caption: '저장된 리소스는 지정한 Board 및 본인의 Account Board·Feed에 즉시 반영되어, 창작자의 큐레이션 컬렉션으로 축적·공유됩니다.',
          },
        ],
      },
      {
        num: '04',
        id: 'download',
        stage: 'Download',
        shortSub: '소재를 취득하다',
        surface: 'Web Desktop',
        heading: 'Download｜소재를 취득하다',
        lead: '열람 화면에서의 무단 스크래핑은 차단하되, 실제 제작 단계에서는 Web 저장 명령어에 파일 형식을 지정해 재압축 없는 원본 바이트를 즉시 다운로드할 수 있습니다.',
        cols: 3,
        steps: [
          {
            code: '04.1',
            title: 'Web 데스크톱에서 파일 선택',
            img: '04-download-select.png',
            w: 1010,
            h: 896,
            frameClass: 'is-desktop-tall',
            alt: 'Web 데스크톱 파일 상세 화면에서 고해상도 사진 미리보기와 하단 저장 버튼이 표시된 모습',
            caption: 'Web 데스크톱 화면에서 활용하려는 파일 Post를 선택하고 해상도와 원본 포맷을 확인한 뒤 저장 모달을 엽니다.',
          },
          {
            code: '04.2',
            title: '저장 명령어로 파일 형식 지정',
            img: '04-download-command.png',
            w: 1010,
            h: 720,
            frameClass: 'is-desktop-tall',
            alt: 'Web 데스크톱 저장 모달에 확장자를 명시한 { Vinyl Archive } rambler_sleeve_master.heic.public 명령어가 입력된 모습',
            caption: '명령어 입력란에 원본 파일 확장자(.heic / .jpg / .png / .wav / .mp4 / .pdf 등 30개 형식)를 명시하여 저장을 실행합니다.',
          },
          {
            code: '04.3',
            title: '원본 파일을 다운로드하여 제작 소프트웨어에서 활용',
            img: '04-download-complete.png',
            w: 1010,
            h: 720,
            frameClass: 'is-desktop-tall',
            alt: 'Board 저장 완료 알림과 함께 rambler_sleeve_master.heic 원본 파일이 다운로드 반영된 Web 데스크톱 화면',
            caption: 'Board 저장 기록과 동시에 미리보기 변환본이 아닌 원본 파일(원본 포맷·원본 바이트)이 기기에 다운로드되어 사진 현상·디자인·영상 편집·DAW 등 외부 제작 도구에서 바로 사용할 수 있습니다.',
          },
        ],
      },
      {
        num: '05',
        id: 'work',
        stage: 'Work',
        shortSub: '무엇을 만들었는가',
        surface: 'Web · iOS',
        heading: 'Work｜무엇을 만들었는가',
        lead: '수집한 소재와 영감으로 완성한 결과물을 복합 표현 단위인 Work로 구성·공개하여, 다시 타인의 발견과 저장으로 이어지는 창작 순환을 완성합니다.',
        cols: 2,
        steps: [
          {
            code: '05.1',
            title: 'ARCHIVE STUDIO에서 Work 구성',
            img: '05-work-studio.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: 'ARCHIVE STUDIO 편집 화면. 작품명 THE AWAKENING — VINYL & MONOLITH 와 음악·사진·ZINE/의류 형식이 복수 선택된 상태',
            caption: '프로필의 Work에서 ARCHIVE STUDIO를 열고 작품명과 표현 형식(글·음악·영상·사진·ZINE/의류·이벤트 6종 복수 선택 가능), 커버 이미지, 각 형식의 미디어와 사양을 구성합니다.',
          },
          {
            code: '05.2',
            title: '제작한 Work 공개',
            img: '05-work-publish.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: 'ARCHIVE STUDIO 하단에서 ZINE 사양과 한줄 메모 입력 후 공개 상태를 공개로 선택하고 변경 저장 버튼을 누르는 화면',
            caption: '사양·한줄 메모·Feed 표시 방식(카드/Grid)·소재 기기 저장 허용 여부를 설정하고 공개 상태를 공개로 저장하면 Public Catalog 및 고유 공개 URL로 발행됩니다.',
          },
          {
            code: '05.3',
            title: 'Public Catalog 및 형식별 갤러리 감상',
            img: '05-work-gallery.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: '공개된 Work의 사진 감상 갤러리 화면(ARCHIVE A—04 PHOTOGRAPHY / SLEEVE & GROOVE 01)',
            caption: '발행된 Work는 Public Catalog에 색인되며, 로그인 없이 열람 가능한 공개 URL에서 사진·음악·영상·글·사양별 감상 화면과 WORK DETAILS를 확인할 수 있습니다.',
          },
          {
            code: '05.4',
            title: '타인의 열람 및 Feed·Board 저장',
            img: '05-work-share-save.png',
            w: 1010,
            h: 720,
            frameClass: 'is-landscape is-paper',
            alt: '공개된 Work의 SHARE 공유 모달에 LINK CARD 미리보기와 01 Feed에 저장하기, 02 URL 복사 메뉴가 표시된 화면',
            caption: '감상자는 Work 카드를 0.4초 길게 누르거나 SHARE 메뉴의 "01 Feed에 저장하기"를 통해 저장 모달을 열고 자신의 Feed나 원하는 Board에 작품을 저장할 수 있습니다.',
          },
        ],
      },
    ],
    specs: {
      heading: 'Platform Architecture & Specifications',
      note: '현재 운영 중인 Adry 플랫폼의 실제 구현 사양입니다.',
      rows: [
        ['프로덕트명', 'Adry'],
        ['사업 카테고리', 'Creative Infrastructure Platform'],
        ['핵심 워크플로', '01. Upload (소재 제공) / 02. Discover (Exif·작가 탐색) / 03. Save (Board 큐레이션) / 04. Download (원본 파일 취득) / 05. Work (복합 형식 작품 발행 및 공개 카탈로그)'],
        ['지원 플랫폼', 'Web 애플리케이션 (<a href="https://adry-jp.com/" target="_blank" rel="noopener noreferrer">https://adry-jp.com/</a>) / iOS 앱 (<a href="https://apps.apple.com/app/adry/id1618734040" target="_blank" rel="noopener noreferrer">App Store</a>)'],
        ['지원 파일 형식 (30종)', '이미지 (JPG, JPEG, PNG, WebP, GIF, HEIC, HEIF) / 영상 (MP4, MOV, WebM, M4V) / 오디오 (MP3, M4A, WAV, FLAC, AAC, AIFF, OGG) / 문서·텍스트 (PDF, TXT, DOC, DOCX, XLS, XLSX, PPT, PPTX, Pages, Numbers, Keynote)'],
        ['메타데이터 및 원본 보호', '허용 목록 기반 촬영 Exif 추출(최대 13개 항목, GPS 위치·시리얼 번호 등 개인정보 자동 제외). 일반 열람 시 Canvas 렌더링·청크 전송으로 무단 저장을 차단하며, Web 저장 명령어의 명시적 확장자 지정(및 작가가 허용한 Work 소재) 시에만 원본 바이트 다운로드를 수행.'],
        ['Work 표현 형식 (6종)', '글 (Essay) / 음악 (Music) / 영상 (Video) / 사진 (Photography) / ZINE·의류 (Object) / 이벤트 (Event) — ARCHIVE STUDIO 편집 및 Public Catalog 공개 지원.'],
        ['데이터 및 AI 정책', '사용자가 업로드한 소재와 작품을 당사 또는 외부 AI 사업자의 파운데이션 모델 학습 데이터로 사용하지 않습니다 (상세: <a href="/data-ai/">데이터 취급 및 AI 정책</a>).'],
        ['운영 회사', '오드리 합동회사 (Audrey LLC / Ａｕｄｒｅｙ合同会社) / 설립: 2024년 4월 17일 / 대표: 나카무라 켄토 / 소재지: 일본 오사카부 스이타시 야마테초 3-9-13-207'],
      ],
    },
    jsonLd: {
      orgName: '오드리 합동회사',
      orgAltName: 'Audrey LLC',
      founderName: '나카무라 켄토',
      addressLocality: '스이타시',
      addressRegion: '오사카부',
      streetAddress: '야마테초 3-9-13-207',
      postalCode: '565-0845',
      appDescription: '소재 제공(Upload), 광학 Exif 메타데이터 기반 발견(Discover), Board 큐레이션 저장(Save), 원본 바이트 다운로드(Download), 복합 형식 작품 공개(Work)를 통합한 Creative Infrastructure Platform.',
      features: [
        '01. Upload: 30종 크리에이티브 파일 업로드, 무단 다운로드 차단 미리보기, 개인정보가 제거된 13개 항목 광학 Exif 인덱싱',
        '02. Discover: 카메라 제조사·기종·렌즈·ISO 등 Exif 속성 값 기반 사진 탐색 및 작가 Account Board 이동',
        '03. Save: 1줄 저장 명령어와 Board 지정을 통한 리소스 큐레이션 및 선택 맥락 시각화',
        '04. Download: Web 저장 명령어 확장자 지정을 통한 무손실 원본 바이트 다운로드 및 외부 제작 소프트웨어 연동',
        '05. Work: ARCHIVE STUDIO 기반 6종 형식(글·음악·영상·사진·ZINE/의류·이벤트) 작품 제작, Public Catalog 발행, 타인의 열람·저장',
      ],
    },
  },
};

// 🌐 全言語で英字Adryを維持。会社名Audrey LLCとは混同しない。
for (const d of Object.values(LOCALES)) {
  // 📷 更新された入口を既存Uploadフローにも反映。元のPNG17枚は保持する。
  Object.assign(d.flows[0].steps[0], { img: '08-upload-current.jpg', w: 520, h: 463, frameClass: 'is-landscape', alt: featureContent[d.lang].items[8].alt, caption: featureContent[d.lang].items[8].description });
  d.jsonLd.features = featureContent[d.lang].items.map(f => f.title + ': ' + f.description);
  // 🛡️ 機能詳細は本文に残す。検索説明へ全機能名を詰め込まず正本の定義を使う。
  d.pageTitle = profile.locales[d.lang].title;
  d.canonical = profile.locales[d.lang].url;
  d.metaDescription = profile.locales[d.lang].description;
  d.hero.summary = profile.locales[d.lang].definition;
  d.jsonLd.appDescription = d.metaDescription;
}

// 📐 実画像のサイズをHTMLへ出し、遅延読込でも本文・アンカー位置を安定させる。
function featureImageSize(d, file) {
  const sizes = { '06-logic-project.jpg': [600,1600], '07-xcode-metadata.jpg': [600,1480], '08-upload-current.jpg': [520,463], '09-audio-playback.jpg': [600,345], '10-document-view.jpg': [600,1179], '11-published-link.jpg': [600,816], '12-public-catalog.jpg': [1269,1050] };
  if (sizes[file]) return sizes[file];
  const step = d.flows.flatMap(f => f.steps).find(s => s.img === file);
  if (!step) throw new Error('❌ 画面のサイズが未登録: ' + file);
  return [step.w, step.h];
}

function renderFeatures(d) {
  const f = featureContent[d.lang];
  const rows = f.items.map(i => `<tr><th scope="row"><a href="#feature-${i.id}">${escapeHtml(i.title)}</a></th><td>○</td></tr>`).join('\n');
  const cards = f.items.map(i => `<section class="product-feature" id="feature-${i.id}" aria-labelledby="feature-title-${i.id}">
    <h3 id="feature-title-${i.id}" class="product-step-title">${escapeHtml(i.title)}</h3>
    <p class="product-caption">${escapeHtml(i.description)}</p>
    ${i.id === 'exif' ? `<a class="product-access-link" href="${profile.exif.locales[d.lang].url}">${escapeHtml(profile.exif.locales[d.lang].linkLabel)}</a>` : ''}
    ${i.image ? `<figure><a class="product-feature-image" href="${d.assetPrefix}/product/${i.image}" target="_blank" rel="noopener noreferrer"><img src="${d.assetPrefix}/product/${i.image}" alt="${escapeHtml(i.alt)}" width="${featureImageSize(d,i.image)[0]}" height="${featureImageSize(d,i.image)[1]}" loading="lazy" decoding="async"></a><figcaption class="product-caption">${escapeHtml(i.alt)} <a href="${d.assetPrefix}/product/${i.image}" target="_blank" rel="noopener noreferrer">${escapeHtml(f.enlargeLabel)} ↗</a></figcaption></figure>` : ''}
  </section>`).join('\n');
  return `<section class="product-features" id="features" aria-labelledby="heading-features">
    <h2 class="product-flow-title" id="heading-features">${escapeHtml(f.heading)}</h2>
    <p class="product-summary">${escapeHtml(f.intro)}</p>
    <table class="product-feature-table"><thead><tr><th scope="col">${escapeHtml(f.featureLabel)}</th><th scope="col">${escapeHtml(f.releaseLabel)}</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="product-feature-grid">${cards}</div>
  </section>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildJsonLd(d) {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://adry.jp/#organization',
        name: d.jsonLd.orgName,
        alternateName: d.jsonLd.orgAltName,
        legalName: 'Ａｕｄｒｅｙ合同会社',
        url: 'https://adry.jp/',
        logo: 'https://adry.jp/assets/ogp.png',
        foundingDate: '2024-04-17',
        founder: {
          '@type': 'Person',
          name: d.jsonLd.founderName,
        },
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'JP',
          postalCode: d.jsonLd.postalCode,
          addressRegion: d.jsonLd.addressRegion,
          addressLocality: d.jsonLd.addressLocality,
          streetAddress: d.jsonLd.streetAddress,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: 'https://adry.jp/support/',
          email: 'support@adry.jp',
          availableLanguage: ['ja', 'en', 'ko'],
        },
        sameAs: [
          'https://adry-jp.com/',
          'https://apps.apple.com/app/adry/id1618734040',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://adry.jp/#website',
        url: 'https://adry.jp/',
        name: 'Adry Corporate Site',
        publisher: { '@id': 'https://adry.jp/#organization' },
        inLanguage: ['ja', 'en', 'ko'],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': profile.softwareId,
        name: profile.name,
        alternateName: profile.alternateName,
        sameAs: [profile.appStoreUrl],
        hasPart: [{ '@id': profile.softwareId + '-web' }, { '@id': profile.softwareId + '-ios' }],
        applicationCategory: 'DesignApplication',
        applicationSubCategory: 'Creative Infrastructure Platform',
        operatingSystem: 'Web, iOS',
        url: profile.locales.ja.url,
        downloadUrl: 'https://apps.apple.com/app/adry/id1618734040',
        installUrl: 'https://apps.apple.com/app/adry/id1618734040',
        description: d.jsonLd.appDescription,
        inLanguage: ['ja', 'en', 'ko'],
        publisher: { '@id': 'https://adry.jp/#organization' },
        creator: { '@id': 'https://adry.jp/#organization' },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'JPY',
        },
        featureList: d.jsonLd.features,
        screenshot: featureContent[d.lang].items.filter(i => i.image).map(i => 'https://adry.jp/assets/product/' + i.image),
      },
      {
        '@type': 'WebApplication', '@id': profile.softwareId + '-web',
        name: profile.name, url: profile.webUrl, operatingSystem: 'Web',
        isPartOf: { '@id': profile.softwareId }, publisher: { '@id': profile.organization.id },
      },
      {
        '@type': 'MobileApplication', '@id': profile.softwareId + '-ios',
        name: profile.name, url: profile.appStoreUrl, operatingSystem: 'iOS',
        installUrl: profile.appStoreUrl,
        isPartOf: { '@id': profile.softwareId }, publisher: { '@id': profile.organization.id },
      },
      {
        '@type': 'WebPage',
        '@id': `${d.canonical}#webpage`,
        url: d.canonical,
        name: d.pageTitle,
        description: d.metaDescription,
        inLanguage: d.lang,
        dateModified: profile.updatedAt,
        version: profile.specification.revision,
        isPartOf: { '@id': 'https://adry.jp/#website' },
        about: { '@id': 'https://adry.jp/product/#adry' },
        breadcrumb: { '@id': `${d.canonical}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${d.canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: d.nav.breadcrumbHome,
            item: 'https://adry.jp/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: d.nav.breadcrumbProduct,
            item: d.canonical,
          },
        ],
      },
    ],
  };
  return JSON.stringify(graph, null, 2).replace(/</g, '\\u003c');
}

function renderLangSwitcher(activeLang) {
  const langs = [
    { code: 'ja', label: '日本語', href: '/product/' },
    { code: 'en', label: 'English', href: '/en/product/' },
    { code: 'ko', label: '한국어', href: '/ko/product/' },
  ];
  return `<div class="lang-switcher">
${langs.map((l) => `          <a class="lang-btn${l.code === activeLang ? ' is-active' : ''}" href="${l.href}" data-lang-target="${l.code}" hreflang="${l.code}">${l.label}</a>`).join('\n')}
        </div>`;
}

function renderPage(d) {
  const c = currentContent[d.lang];
  const indexItemsHtml = d.flows.map((f) => `          <li class="product-index-item">
            <a class="product-index-link" href="#${f.id}">
              <span class="product-index-num">${f.num}</span>
              <span class="product-index-en">${escapeHtml(f.stage)}</span>
              <span class="product-index-sub">${escapeHtml(f.shortSub)}</span>
            </a>
          </li>`).join('\n');

  const flowsHtml = d.flows.map((f, fIdx) => {
    const stepsHtml = f.steps.map((s, sIdx) => {
      const loadingAttr = (fIdx === 0 && sIdx < 2) ? 'eager' : 'lazy';
      return `          <li class="product-step">
            <div class="product-step-head">
              <span class="product-step-num">${escapeHtml(s.code)}</span>
              <h3 class="product-step-title">${escapeHtml(s.title)}</h3>
            </div>
            <figure class="product-figure">
              <div class="product-frame ${s.frameClass}">
                <img src="${d.assetPrefix}/product/${s.img}" alt="${escapeHtml(s.alt)}" width="${s.w}" height="${s.h}" loading="${loadingAttr}" decoding="async">
              </div>
              <figcaption class="product-caption">${escapeHtml(s.caption)}</figcaption>
            </figure>
          </li>`;
    }).join('\n');

    return `      <section class="product-flow" id="${f.id}" aria-labelledby="heading-${f.id}">
        <div class="product-flow-head">
          <div>
            <div class="product-flow-kicker">
              <span class="product-flow-number">${f.num}</span>
              <span class="product-flow-stage">${escapeHtml(f.stage)}</span>
            </div>
            <span class="product-flow-surface">${escapeHtml(f.surface)}</span>
          </div>
          <div>
            <h2 class="product-flow-title" id="heading-${f.id}">${escapeHtml(f.heading)}</h2>
            <p class="product-flow-lead">${escapeHtml(f.lead)}</p>
          </div>
        </div>
        <ol class="product-steps product-steps-${f.cols}">
${stepsHtml}
        </ol>
      </section>`;
  }).join('\n\n');

  const specRowsHtml = d.specs.rows.map(([term, descHtml]) => `          <div class="product-spec-row">
            <dt class="product-spec-term">${escapeHtml(term)}</dt>
            <dd class="product-spec-desc">${descHtml}</dd>
          </div>`).join('\n');

  return `<!-- 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md -->
<!-- 📘 ロケール別設計: ${path.join("/Users/kent/Adry_Project/adry-company-site", path.dirname(d.outRel), "product_usage_design.md")} -->
<!-- 🛡️ AI・検索エンジン・JS無効クローラーが直接取得できるよう、全本文とJSON-LDをこのHTMLに静的出力する。架空UIや廃止済み操作（Board貼り付け等）を追加しないこと。 -->
<!DOCTYPE html>
<html lang="${d.lang}" data-static-locale="${d.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(d.pageTitle)}</title>
  <meta name="description" content="${escapeHtml(d.metaDescription)}" />
  <meta name="robots" content="${escapeHtml(profile.robots)}" />
  <meta name="theme-color" content="#17181C" id="theme-color" />
  <meta name="apple-itunes-app" content="app-id=1618734040" />

  <link rel="icon" href="/favicon.ico" />
  <link rel="canonical" href="${d.canonical}" />
  <link rel="alternate" hreflang="ja" href="https://adry.jp/product/" />
  <link rel="alternate" hreflang="en" href="https://adry.jp/en/product/" />
  <link rel="alternate" hreflang="ko" href="https://adry.jp/ko/product/" />
  <link rel="alternate" hreflang="x-default" href="https://adry.jp/product/" />

  <meta property="og:title" content="${escapeHtml(d.pageTitle)}" />
  <meta property="og:description" content="${escapeHtml(d.metaDescription)}" />
  <meta property="og:image" content="https://adry.jp/assets/product/02-discover-list.png" />
  <meta property="og:url" content="${d.canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Adry" />
  <meta property="og:locale" content="${d.ogLocale}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(d.pageTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(d.metaDescription)}" />
  <meta name="twitter:image" content="https://adry.jp/assets/product/02-discover-list.png" />

  <link rel="stylesheet" href="${d.assetPrefix}/css/style.css" />
  <script type="application/ld+json">
${buildJsonLd(d)}
  </script>
</head>

<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo-link" href="/">
        <span class="chop-logo" aria-label="Adry"></span>
      </a>
      <nav class="site-nav" aria-label="Primary">
        <a class="nav-link" href="/" data-i18n="navHome">${escapeHtml(d.nav.home)}</a>
        <a class="nav-link" href="${d.canonical}" data-i18n="navAdry">${escapeHtml(d.nav.adry)}</a>
        <a class="nav-link" href="${d.lang === 'ja' ? '/product/' : `/${d.lang}/product/`}" aria-current="page" data-i18n="navProduct">${escapeHtml(d.nav.product)}</a>
        <a class="nav-link" href="/terms/" data-i18n="navTerms">${escapeHtml(d.nav.terms)}</a>
        <a class="nav-link" href="/guidelines/" data-i18n="navGuidelines">${escapeHtml(d.nav.guidelines)}</a>
        <a class="nav-link" href="/privacy/" data-i18n="navPrivacy">${escapeHtml(d.nav.privacy)}</a>
        <a class="nav-link" href="/data-ai/" data-i18n="navDataAi">${escapeHtml(d.nav.dataAi)}</a>
        <a class="nav-link" href="/support/" data-i18n="navSupport">${escapeHtml(d.nav.support)}</a>
        ${renderLangSwitcher(d.lang)}
      </nav>
    </div>
  </header>

  <main class="product-main">
    <article class="product-article">
      <header class="product-hero">
        <div>
          <p class="product-category">${escapeHtml(d.hero.category)}</p>
          <h1 class="product-title">${escapeHtml(d.hero.title)}</h1>
          <p class="product-name-reading">${escapeHtml(featureContent[d.lang].name)}</p>
          <a class="product-access-link" href="#features">${escapeHtml(featureContent[d.lang].linkLabel)}</a>
          <div class="product-access">
            <a class="product-access-link" href="https://adry-jp.com/" target="_blank" rel="noopener noreferrer">${escapeHtml(d.hero.webLink)}</a>
            <a class="product-access-link" href="https://apps.apple.com/app/adry/id1618734040" target="_blank" rel="noopener noreferrer">${escapeHtml(d.hero.iosLink)}</a>
          </div>
        </div>
        <div>
          <p class="product-statement">${escapeHtml(d.hero.statement)}</p>
          <p class="product-summary">${escapeHtml(d.hero.summary)}</p>
        </div>
      </header>

      <section class="product-specs" id="current-specification">
        <h2 class="product-flow-title">${escapeHtml(c.specHeading)}</h2>
        <p>${escapeHtml(c.verified)}: <time datetime="${profile.specification.verifiedAt}">${profile.specification.verifiedAt}</time> · ${profile.specification.revision}</p>
        <p>${escapeHtml(c.specText)}</p>
        <a class="product-access-link" href="${profile.exif.locales[d.lang].url}">${escapeHtml(profile.exif.locales[d.lang].linkLabel)}</a>
      </section>
      <nav class="product-index-nav" aria-label="${escapeHtml(d.indexLabel)}">
        <ol class="product-index-list">
${indexItemsHtml}
        </ol>
      </nav>

${renderFeatures(d)}

${flowsHtml}

      <section class="product-specs" id="feature-history">
        <h2 class="product-flow-title">${escapeHtml(c.historyHeading)}</h2>
        <p>${escapeHtml(c.historyIntro)}</p>
        <ul>${profile.specification.retiredFeatures.map(f => `<li>${escapeHtml(f.labels[d.lang])} — ${escapeHtml(c.retired)}</li>`).join('')}</ul>
        <p>${escapeHtml(c.storeNote)}</p>
        <p>${escapeHtml(c.storeChecked)}: <a href="${profile.appStoreUrl}">${profile.specification.storeSnapshot.version}</a> (${profile.specification.storeSnapshot.checkedAt})</p>
      </section>
      <section class="product-specs" id="specifications" aria-labelledby="heading-specifications">
        <div class="product-specs-head">
          <h2 class="product-specs-title" id="heading-specifications">${escapeHtml(d.specs.heading)}</h2>
          <p class="product-specs-note">${escapeHtml(d.specs.note)}</p>
        </div>
        <dl class="product-spec-list">
${specRowsHtml}
        </dl>
      </section>
    </article>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-top">
        <a class="footer-logo" href="/">
          <span class="chop-logo" aria-label="Adry"></span>
        </a>
        ${renderLangSwitcher(d.lang)}
      </div>
      <div class="footer-links">
        <a class="footer-link" href="${d.lang === 'ja' ? '/product/' : `/${d.lang}/product/`}" data-i18n="navProduct">${escapeHtml(d.nav.product)}</a>
        <a class="footer-link" href="/terms/" data-i18n="navTerms">${escapeHtml(d.nav.terms)}</a>
        <a class="footer-link" href="/guidelines/" data-i18n="navGuidelines">${escapeHtml(d.nav.guidelines)}</a>
        <a class="footer-link" href="/privacy/" data-i18n="navPrivacy">${escapeHtml(d.nav.privacy)}</a>
        <a class="footer-link" href="/data-ai/" data-i18n="navDataAi">${escapeHtml(d.nav.dataAi)}</a>
        <a class="footer-link" href="/support/" data-i18n="navSupport">${escapeHtml(d.nav.support)}</a>
        <a class="footer-link" href="/commerce/" data-i18n="navCommerce">${escapeHtml(d.nav.commerce)}</a>
      </div>
      <div class="footer-bottom" data-i18n="footerCopyright">${escapeHtml(d.nav.copyright)}</div>
    </div>
  </footer>

  <script src="${d.assetPrefix}/js/i18n.js"></script>
</body>
</html>
`;
}

for (const key of Object.keys(LOCALES)) {
  const d = LOCALES[key];
  const fullPath = path.join(siteRoot, d.outRel);
  const output = renderPage(d).replace(/[ \t]+$/gm, '');
  if (process.argv.includes('--check')) {
    // 🛡️ キャッシュ版クエリだけ除いて比較。本文の手編集・原稿との不一致をCIで拒否する。
    const normalize = value => value.replace(/\?v=[a-f0-9]{16}/g, '');
    require('node:assert/strict').equal(normalize(fs.readFileSync(fullPath, 'utf8')), normalize(output), '❌ Product再生成が必要: ' + d.outRel);
    continue;
  }
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, output, 'utf8');
  console.log(`✅ Generated ${fullPath} (${fs.statSync(fullPath).size} bytes)`);
}

require('node:child_process').execFileSync(process.execPath, [path.join(siteRoot, 'generate_exif_pages.js'), ...(process.argv.includes('--check') ? ['--check'] : [])], { stdio: 'inherit' });

// 🔗 生成後もCDNの旧CSS/JSを参照しない。既知11HTMLの参照URLだけを同期。
require('node:child_process').execFileSync(process.execPath, [path.join(siteRoot, 'version_assets.js'), ...(process.argv.includes('--check') ? [] : ['--write'])], { stdio: 'inherit' });
