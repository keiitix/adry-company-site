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
// 📘 本人提供画像の出典/寸法: /Users/kent/Adry_Project/adry-company-site/assets/product/product_images_usage_design.md
const screenshots = require('./product/screenshots.json').images;

// 📘 現行写真仕様の原稿: /Users/kent/Adry_Project/adry-company-site/product/product_usage_design.md
const LOCALES = require('./product/workflow_content.json');

// 🌐 全言語で英字Adryを維持。会社名Audrey LLCとは混同しない。
for (const d of Object.values(LOCALES)) {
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
  if (screenshots[file]) return [screenshots[file].width, screenshots[file].height];
  const sizes = { '13-exif-canon-r50.jpg': [1024,1289], '06-logic-project.jpg': [600,1600], '07-xcode-metadata.jpg': [600,1480], '08-upload-current.jpg': [520,463], '09-audio-playback.jpg': [600,345], '10-document-view.jpg': [600,1179], '11-published-link.jpg': [600,816], '12-public-catalog.jpg': [1269,1050] };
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
        screenshot: [...new Set([...featureContent[d.lang].items.map(i => i.image), ...d.flows.flatMap(f => f.steps.map(s => s.img))].filter(Boolean))].map(file => 'https://adry.jp/assets/product/' + file),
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
            ${s.img && s.imageCaption ? `<p class="product-caption">${escapeHtml(s.caption)}</p>` : ''}
            ${s.img ? `<figure class="product-figure">
              <div class="product-frame ${s.frameClass}">
                <img src="${d.assetPrefix}/product/${s.img}" alt="${escapeHtml(s.alt)}" width="${s.w}" height="${s.h}" loading="${loadingAttr}" decoding="async">
              </div>
              <figcaption class="product-caption">${escapeHtml(s.imageCaption || s.caption)}</figcaption>
            </figure>` : `<p class="product-caption">${escapeHtml(s.caption)}</p>`}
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
  <meta property="og:image" content="https://adry.jp/assets/product/20-feed-ios.png" />
  <meta property="og:url" content="${d.canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Adry" />
  <meta property="og:locale" content="${d.ogLocale}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(d.pageTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(d.metaDescription)}" />
  <meta name="twitter:image" content="https://adry.jp/assets/product/20-feed-ios.png" />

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
        <h3>${escapeHtml(c.scopeHeading)}</h3><p>${escapeHtml(c.scopeText)}</p>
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
