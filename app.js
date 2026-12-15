import { PRODUCTS } from './products.js';

const I18N = {
  en: {
    navProducts: 'Products',
    navPrinciples: 'Principles',
    navContact: 'Contact',
    heroTitle: 'Local-first software that cuts repetitive work & AI context waste.',
    heroSub: 'Independent software studio building privacy-strict developer tools and offline desktop workflow automation. Zero forced subscriptions, zero cloud telemetry—everything runs on your machine.',
    ctaProducts: 'Explore Products',
    ctaKakao: 'Kakao OpenChat',
    productsTitle: 'Live Software Catalog',
    productsSub: 'Try interactive demos or offline builds directly—instant digital delivery via Polar (USD) & CTEE (KRW).',
    nextBadge: 'SHIPPING NEXT',
    nextTitle: 'Need a repeatable local-first tool for your team or workflow?',
    nextSub: 'Reach out with the repetitive workflow or security bottleneck you want eliminated.',
    ctaDirectChat: '1:1 Inquiry',
    principlesTitle: 'Engineering Principles',
    principlesSub: 'Every tool published by Jinrov Studio follows three strict defaults.',
    p1Title: 'Local-First Privacy',
    p1Body: 'Sensitive configs, API keys, and business spreadsheets never leave your browser or PC. Verified via strict CSP headers and offline SQLite storage.',
    p2Title: 'Zero Dependency Bloat',
    p2Body: 'No heavy cloud accounts, mandatory sign-up walls, or fragile dependency trees. Pure ESM engines and standalone desktop installers.',
    p3Title: 'Transparent Licensing',
    p3Body: 'Clear perpetual one-time licenses and optional update passes—processed cleanly via Polar (global VAT) and CTEE (Korean card receipts).',
    sourceCode: 'GitHub Source'
  },
  ko: {
    navProducts: '제품 목록',
    navPrinciples: '개발 원칙',
    navContact: '문의하기',
    heroTitle: '실무의 반복 업무와 AI 토큰 비용을 줄이는 로컬 우선 소프트웨어를 만듭니다.',
    heroSub: '민감한 사내 설정과 거래 데이터를 외부 서버로 보내지 않는 로컬 우선(Local-First) 개발자 보안 도구와 데스크톱 업무 자동화 프로그램을 만들고 배포합니다.',
    ctaProducts: '출시 제품 보기',
    ctaKakao: '카카오톡 1:1 문의',
    productsTitle: '출시된 소프트웨어 디렉터리',
    productsSub: '브라우저 무료 체험 및 오프라인 설치 버전을 바로 확인하고, Polar(해외 USD) · 크티(국내 카드결제)로 즉시 다운로드하세요.',
    nextBadge: '다음 출시 준비 중',
    nextTitle: '팀이나 실무에서 반복적으로 겪는 비효율·보안 문제가 있나요?',
    nextSub: '자동화하고 싶은 반복 작업이나 불편한 파일 처리 흐름이 있다면 편하게 제안해 주세요.',
    ctaDirectChat: '1:1 도입/제작 문의',
    principlesTitle: 'Jinrov Studio 개발 원칙',
    principlesSub: '모든 제품은 아래 3가지 기준을 기본값으로 설계합니다.',
    p1Title: '100% 로컬 우선 프라이버시',
    p1Body: 'API 키, 설정 파일, 거래처 발주서 원본은 외부 서버로 나가지 않습니다. 브라우저 CSP 잠금 및 PC 오프라인 저장소로만 처리합니다.',
    p2Title: '가볍고 독립적인 실행',
    p2Body: '번거로운 클라우드 회원가입 강제나 무거운 의존성 없이, 브라우저와 단일 실행 파일만으로 바로 동작합니다.',
    p3Title: '투명한 영구 라이선스',
    p3Body: '명확한 단건 영구 라이선스와 선택형 업데이트 패스를 Polar(글로벌 인보이스) · 크티(카드 매출전표)로 안전하게 제공합니다.',
    sourceCode: 'GitHub 저장소'
  }
};

const initialLang = typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ko') ? 'ko' : 'en';

const state = {
  lang: initialLang,
  currency: initialLang === 'ko' ? 'krw' : 'usd',
  currencyTouched: false
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function linkBtn(href, className, text, external = true) {
  const a = el('a', className, text);
  a.href = href;
  if (external) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
  return a;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.replaceChildren();
  const l = state.lang;
  const c = state.currency;

  for (const prod of PRODUCTS) {
    const card = el('article', 'product-card');

    const top = el('div', 'product-top');
    top.appendChild(el('span', 'product-cat', prod.category[l]));
    const badge = el('span', 'live-badge');
    badge.appendChild(el('span', 'live-dot'));
    badge.appendChild(document.createTextNode(`LIVE · ${prod.version}`));
    top.appendChild(badge);
    card.appendChild(top);

    const head = el('div', '');
    head.appendChild(el('h3', 'product-title', prod.name[l]));
    head.appendChild(el('p', 'product-tagline', prod.tagline[l]));
    card.appendChild(head);

    card.appendChild(el('p', 'product-desc', prod.description[l]));

    const pills = el('div', 'badge-row');
    for (const b of prod.badges) {
      pills.appendChild(el('span', 'tech-pill', b[l]));
    }
    card.appendChild(pills);

    const ul = el('ul', 'highlight-list');
    for (const h of prod.highlights[l]) {
      ul.appendChild(el('li', '', h));
    }
    card.appendChild(ul);

    const actions = el('div', 'product-actions');
    actions.appendChild(linkBtn(prod.liveUrl, 'btn btn-outline btn-sm', prod.liveLabel[l]));

    const checkoutItems = prod.checkout[c] || prod.checkout.usd;
    for (const item of checkoutItems) {
      actions.appendChild(
        linkBtn(item.url, item.primary ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm', item.label)
      );
    }

    if (prod.repoUrl) {
      actions.appendChild(linkBtn(prod.repoUrl, 'btn btn-outline btn-sm', I18N[l].sourceCode));
    }

    card.appendChild(actions);
    grid.appendChild(card);
  }
}

function applyCurrency(currency, manual = false) {
  state.currency = currency;
  if (manual) state.currencyTouched = true;
  document.getElementById('currUsdBtn').setAttribute('aria-pressed', String(currency === 'usd'));
  document.getElementById('currKrwBtn').setAttribute('aria-pressed', String(currency === 'krw'));
  renderProducts();
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.getElementById('langEnBtn').setAttribute('aria-pressed', String(lang === 'en'));
  document.getElementById('langKoBtn').setAttribute('aria-pressed', String(lang === 'ko'));

  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (dict[key]) node.textContent = dict[key];
  });

  if (!state.currencyTouched) {
    applyCurrency(lang === 'ko' ? 'krw' : 'usd', false);
  } else {
    renderProducts();
  }
}

document.getElementById('langEnBtn').addEventListener('click', () => applyLanguage('en'));
document.getElementById('langKoBtn').addEventListener('click', () => applyLanguage('ko'));
document.getElementById('currUsdBtn').addEventListener('click', () => applyCurrency('usd', true));
document.getElementById('currKrwBtn').addEventListener('click', () => applyCurrency('krw', true));

applyLanguage(state.lang);
