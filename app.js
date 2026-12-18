import { PRODUCTS } from './products.js';

const I18N = {
  ko: {
    skip: '본문 바로가기', workshop: ' 작업실', language: '언어', currency: '결제 통화',
    heroTag: '1인 개발자 작업실', heroLine1: '반복 작업은 줄이고,', heroLine2: '파일은 내 컴퓨터에.',
    heroBody: '거래처마다 다른 발주서, 도구마다 다른 AI 설정. 매번 손보기 번거로워 제가 먼저 쓰려고 만들었습니다.',
    seeTools: '만든 도구 보기', toolsTag: '도구 목록', toolsTitle: '만든 도구', toolsBody: '샘플로 먼저 써보고, 필요한 도구만 골라보세요.',
    contactTag: '작업실에 한마디', contactTitle: '아직도 손으로 하는 일이 있나요?',
    contactBody: '어느 단계에서 자꾸 손이 가는지 알려주세요. 프로그램 사용 질문도 여기로 받습니다.',
    moreTag: "작업실에서", moreTitle: "글과 상품",
    moreBody: "진로브를 소개하는 글과, 지금 살펴볼 수 있는 상품을 모았습니다.",
    postypeFirst: "진로브 첫 글", naverIntro: "포스타입 첫 글 소개", instagramPromo: "인스타그램 알림 글",
    scaleLog: "계근표 일계표·매입매출원장 자동정리 엑셀", skuService: "엑셀 품목코드 매칭 의뢰",
    ebook: "AI가 쓴 상세페이지, 출시 전 검수 7가지", naverBlog: "네이버 블로그",
    chat: '카톡으로 이야기하기', footer: '직접 쓰려고 만든 작은 프로그램들',
    purchase: '구매 옵션', code: 'GitHub', project: '프로젝트 페이지', krwNotice: '이 상품의 결제는 원화(KRW)입니다.',
    orderdesk: {
      kind: '발주서 검수 · Windows 11 x64',
      title: '발주데스크',
      caption: 'OrderDesk',
      desc: '거래처별 엑셀·CSV 열을 맞추고 단가, 부가세, 출고수량을 확인하세요. 정식판은 거래명세서 PDF와 정리 엑셀을 PC에 저장합니다.',
      tags: ['PC 오프라인', '양식 저장·재사용'],
      trial: '무료 브라우저 체험'
    },
    rulemint: {
      kind: 'AI 도구 설정 · 브라우저',
      title: 'RuleMint',
      caption: 'AI 설정 검사',
      desc: 'CLAUDE.md, AGENTS.md, MCP 설정 등에 키가 남아 있거나 설정이 너무 커졌는지 무료 워크벤치에서 확인해 보세요.',
      tags: ['24개 진단 규칙', '브라우저 안에서 검사'],
      trial: '무료 워크벤치'
    }
  },
  en: {
    skip: 'Skip to main content', workshop: ' workshop', language: 'Language', currency: 'Checkout currency',
    heroTag: 'An independent software workshop', heroLine1: 'Less busywork.', heroLine2: 'Files stay on your computer.',
    heroBody: 'Every supplier sends a different spreadsheet. Every AI tool has its own settings. I built the tools I wanted to use myself.',
    seeTools: 'Explore the tools', toolsTag: 'The catalog', toolsTitle: 'Tools I’ve built', toolsBody: 'Start with the sample and see if it fits the way you work.',
    contactTag: 'From your desk to mine', contactTitle: 'Still doing something by hand?',
    contactBody: 'Tell me which part keeps tripping you up. Questions about the tools are welcome too.',
    moreTag: "From the workshop", moreTitle: "Posts and products",
    moreBody: "Meet the workshop and browse the products and services available now.",
    postypeFirst: "First workshop post", naverIntro: "Postype first-post intro", instagramPromo: "Instagram announcement",
    scaleLog: "Weighbridge daily log and ledger spreadsheet", skuService: "Excel SKU-matching service",
    ebook: "AI-written product pages: 7 checks before launch", naverBlog: "Naver Blog",
    chat: 'Talk on Kakao', footer: 'Small tools I made to use myself',
    purchase: 'Purchase options', code: 'GitHub', project: 'Project page', krwNotice: 'Checkout for this product is in KRW.',
    orderdesk: {
      kind: 'Order review · Windows 11 x64',
      title: 'OrderDesk',
      caption: '발주데스크',
      desc: 'Map supplier spreadsheets and CSVs, then review prices, VAT, and quantities shipped. The Windows edition saves PDF statements and clean Excel files to your PC.',
      tags: ['Offline desktop app', 'Reusable column mappings'],
      trial: 'Free browser trial'
    },
    rulemint: {
      kind: 'AI settings audit · Browser',
      title: 'RuleMint',
      caption: 'AI settings audit',
      desc: 'Check CLAUDE.md, AGENTS.md, and MCP settings for embedded secrets or oversized instructions in the free workbench.',
      tags: ['24 audit rules', 'Runs in your browser'],
      trial: 'Free workbench'
    }
  }
};

const CHECKOUT_TEXT = {
  en: {
    'Pro ₩49,000 (크티)': 'Pro ₩49,000 (CTEE)',
    'Team ₩149,000 (크티)': 'Team ₩149,000 (CTEE)',
    '스탠다드 1PC ₩99,000 (크티)': 'Standard 1PC ₩99,000 (CTEE)',
    '프로 멀티팩 2PC ₩129,000 · 옵션 준비 중 (사전 문의)': 'Pro 2PC ₩129,000 · In preparation (inquire first)'
  },
  ko: {
    'Team 15 Seats ($129)': 'Team 15석 ($129)',
    'Updates ($9/mo)': '업데이트 ($9/월)',
    'Standard 1PC ₩99,000 (CTEE)': '스탠다드 1PC ₩99,000 (크티)',
    'Pro 2PC ₩129,000 · In preparation (inquire first)': '프로 멀티팩 2PC ₩129,000 · 옵션 준비 중 (사전 문의)'
  }
};

const lang = navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'ko';
const state = { lang, currency: lang === 'ko' ? 'krw' : 'usd', currencyTouched: false };
const grid = document.getElementById('productsGrid');
const langBtns = { ko: document.getElementById('langKoBtn'), en: document.getElementById('langEnBtn') };
const currencyBtns = { krw: document.getElementById('currKrwBtn'), usd: document.getElementById('currUsdBtn') };

function el(tag, className = '', text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function externalLink(href, className, text, arrow = '↗') {
  const a = el('a', className);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.append(el('span', '', text));
  if (arrow) {
    const glyph = el('span', 'arrow', arrow);
    glyph.setAttribute('aria-hidden', 'true');
    a.append(glyph);
  }
  return a;
}

function renderProducts() {
  const dict = I18N[state.lang];
  const openProducts = new Set([...grid.querySelectorAll('details[open]')].map(node => node.dataset.product));
  const next = document.createDocumentFragment();
  for (const product of PRODUCTS) {
    const copy = dict[product.id];
    if (!copy) continue;
    const card = el('article', 'product');
    card.setAttribute('aria-labelledby', 'product-' + product.id);

    const top = el('div', 'product-meta');
    top.append(el('span', 'product-number', product.num), el('span', 'product-kind', copy.kind));
    const title = el('h3', 'product-title', copy.title);
    title.id = 'product-' + product.id;
    const caption = el('p', 'product-caption', copy.caption);
    if (product.id === 'orderdesk') caption.lang = state.lang === 'en' ? 'ko' : 'en';

    const tags = el('ul', 'product-tags');
    for (const label of copy.tags) tags.append(el('li', '', label));
    card.append(top, title, caption, el('p', 'product-description', copy.desc), tags);

    const action = el('div', 'product-actions');
    action.append(externalLink(product.liveUrl, 'button primary', copy.trial));
    if (product.repoUrl) action.append(externalLink(product.repoUrl, 'quiet-link', product.id === 'orderdesk' ? dict.project : dict.code));
    card.append(action);

    const options = el('details', 'purchase');
    options.dataset.product = product.id;
    options.open = openProducts.has(product.id);
    const summary = el('summary', 'purchase-summary');
    summary.append(el('span', '', dict.purchase));
    const plus = el('span', 'summary-icon');
    plus.setAttribute('aria-hidden', 'true');
    summary.append(plus);
    options.append(summary);
    if (product.id === 'orderdesk' && state.currency === 'usd') options.append(el('p', 'currency-note', dict.krwNotice));
    const list = el('ul', 'purchase-list');
    for (const item of product.checkout[state.currency]) {
      const li = el('li');
      li.append(externalLink(item.url, 'purchase-link', CHECKOUT_TEXT[state.lang][item.label] || item.label));
      list.append(li);
    }
    options.append(list);
    card.append(options);
    next.append(card);
  }
  grid.replaceChildren(next);
}

function update() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang;
  for (const [name, button] of Object.entries(langBtns)) button.setAttribute('aria-pressed', String(name === state.lang));
  for (const [name, button] of Object.entries(currencyBtns)) button.setAttribute('aria-pressed', String(name === state.currency));
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = dict[node.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => { node.setAttribute('aria-label', dict[node.dataset.i18nAria]); });
  renderProducts();
}

for (const [value, button] of Object.entries(langBtns)) {
  button.addEventListener('click', () => {
    if (state.lang === value) return;
    state.lang = value;
    if (!state.currencyTouched) state.currency = state.lang === 'ko' ? 'krw' : 'usd';
    update();
  });
}
for (const [value, button] of Object.entries(currencyBtns)) {
  button.addEventListener('click', () => {
    state.currencyTouched = true;
    if (state.currency === value) return;
    state.currency = value;
    update();
  });
}
update();
