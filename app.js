import { PRODUCTS } from './products.js';

const I18N = {
  ko: {
    heroTitle: '번거로운 일은 딱 질색, 남의 서버는 불안해서 직접 만듭니다.',
    heroSub: '매일 엑셀 복붙하거나 AI 설정 꼬이는 게 귀찮아서 내가 쓰려고 깎아 올리는 1인 개발자 작업실입니다. 요즘 해킹이나 정보 유출 뉴스가 너무 많아서 내 파일과 키는 외부 서버에 절대 안 올리고, 내 로컬 PC에 둬야 안심이 돼서 전부 로컬 실행 위주로 만듭니다.',
    ctaSeeTools: '만든 프로그램 보기',
    ctaKakao: '카톡 오픈채팅',
    toolsTitle: '만든 프로그램들',
    toolsSub: '전부 로그인 없이 구경·체험 가능',
    nextTag: 'NEXT UP',
    nextTitle: '또 귀찮은 거 생기면 바로 만듭니다.',
    nextBody: '"이거 매일 손으로 하기 진짜 번거로운데" 싶은 작업 있으면 편하게 던져주세요. 범용으로 쓸 만하다 싶으면 다음 도구로 바로 깎아 올립니다.',
    ctaPing: '가볍게 제안하기',
    linksTag: 'ELSEWHERE',
    kakaoRow: '카카오톡 오픈채팅',
    chatHint: '1:1 채팅 ↗',
    footText: 'jinrov 작업실 · 쓸데없는 번거로움을 줄이는 작은 프로그램들',
    codeLabel: 'GitHub'
  },
  en: {
    heroTitle: 'I hate tedious work, and I only trust tools running locally on my own machine.',
    heroSub: 'Solo dev workshop. With hacks and data breaches happening everywhere, I never feel safe uploading my files or API keys to random cloud servers. So I build lightweight, local-first tools for stuff I hate doing by hand—and share them here.',
    ctaSeeTools: 'See Shipped Tools',
    ctaKakao: 'Kakao OpenChat',
    toolsTitle: 'Shipped Tools',
    toolsSub: 'Try every tool locally without signing up',
    nextTag: 'NEXT UP',
    nextTitle: 'Next annoying chore becomes the next tool.',
    nextBody: 'Got a repetitive file workflow or security headache you hate doing by hand? Drop a note—if it bites others too, I will probably build it.',
    ctaPing: 'Send an Idea',
    linksTag: 'ELSEWHERE',
    kakaoRow: 'Kakao OpenChat',
    chatHint: 'Direct chat ↗',
    footText: 'jinrov workshop · small local-first tools for annoying problems',
    codeLabel: 'GitHub'
  }
};

const initialLang = typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'ko';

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

function linkBtn(href, className, text) {
  const a = el('a', className, text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.replaceChildren();
  const l = state.lang;
  const c = state.currency;

  for (const prod of PRODUCTS) {
    const card = el('article', 'bento-card tool-card');

    const top = el('div', 'tool-top');
    top.appendChild(el('span', '', `#${prod.num}`));
    top.appendChild(el('span', '', `LIVE · ${prod.version}`));
    card.appendChild(top);

    card.appendChild(el('h3', 'tool-title', prod.name[l]));
    card.appendChild(el('p', 'maker-quote', prod.makerNote[l]));
    card.appendChild(el('p', 'tool-desc', prod.description[l]));

    const tags = el('div', 'tag-row');
    for (const t of prod.tags) {
      tags.appendChild(el('span', 'mini-tag', t[l]));
    }
    card.appendChild(tags);

    const actions = el('div', 'tool-actions');
    actions.appendChild(linkBtn(prod.liveUrl, 'btn btn-soft btn-sm', prod.liveLabel[l]));

    const checkoutItems = prod.checkout[c] || prod.checkout.usd;
    for (const item of checkoutItems) {
      actions.appendChild(
        linkBtn(item.url, item.primary ? 'btn btn-accent btn-sm' : 'btn btn-soft btn-sm', item.label)
      );
    }

    if (prod.repoUrl) {
      actions.appendChild(linkBtn(prod.repoUrl, 'btn btn-soft btn-sm', I18N[l].codeLabel));
    }

    card.appendChild(actions);
    grid.appendChild(card);
  }
}

function applyCurrency(currency, manual = false) {
  state.currency = currency;
  if (manual) state.currencyTouched = true;
  document.getElementById('currKrwBtn').setAttribute('aria-pressed', String(currency === 'krw'));
  document.getElementById('currUsdBtn').setAttribute('aria-pressed', String(currency === 'usd'));
  renderProducts();
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.getElementById('langKoBtn').setAttribute('aria-pressed', String(lang === 'ko'));
  document.getElementById('langEnBtn').setAttribute('aria-pressed', String(lang === 'en'));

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

document.getElementById('langKoBtn').addEventListener('click', () => applyLanguage('ko'));
document.getElementById('langEnBtn').addEventListener('click', () => applyLanguage('en'));
document.getElementById('currKrwBtn').addEventListener('click', () => applyCurrency('krw', true));
document.getElementById('currUsdBtn').addEventListener('click', () => applyCurrency('usd', true));

applyLanguage(state.lang);
