/**
 * Data-driven catalog for Jinrov's indie-maker workshop.
 * PRODUCTS[0..2] (group: 'lobby') render in the Rovy Store at the top,
 * the rest (group: 'archive') render in the compact Archive section below.
 */

/**
 * Kmong self-marketing options (verified 2026-12-29, docs/kmong-self-marketing-links.md).
 * keepUrl: Kmong's 307 redirect drops any query except selfMarketingCode, so the raw
 * link must stay untouched (no UTM). click: explicit GoatCounter slug (store/kmong/...).
 */
const KMONG_OPTIONS = {
  yearend: {
    label: '크몽 ₩5,000~',
    url: 'https://kmong.com/self-marketing/974052/LQkKxd9NZx',
    primary: false,
    keepUrl: true,
    click: 'store/kmong/yearend-kit',
    note: {
      ko: '크몽 옵션 3단계 · STANDARD ₩5,000 / DELUXE ₩7,000 / PREMIUM ₩10,000',
      en: 'Kmong tiers · Standard ₩5,000 / Deluxe ₩7,000 / Premium ₩10,000'
    }
  },
  routine: {
    label: '크몽 ₩5,000~',
    url: 'https://kmong.com/self-marketing/974089/JD1RxqJcVl',
    primary: false,
    keepUrl: true,
    click: 'store/kmong/routine-tracker',
    note: {
      ko: '크몽 옵션 3단계 · STANDARD ₩5,000 / DELUXE ₩7,000 / PREMIUM ₩10,000',
      en: 'Kmong tiers · Standard ₩5,000 / Deluxe ₩7,000 / Premium ₩10,000'
    }
  },
  budget: {
    label: '크몽 ₩5,000',
    url: 'https://kmong.com/self-marketing/975735/m5BrL2InSx',
    primary: false,
    keepUrl: true,
    click: 'store/kmong/budget-kit'
  },
  ledger: {
    label: '크몽 ₩5,000',
    url: 'https://kmong.com/self-marketing/978760/rhDclC6jy3',
    primary: false,
    keepUrl: true,
    click: 'store/kmong/event-ledger'
  },
  launchOs: {
    label: '크몽 한글판 ₩49,000',
    url: 'https://kmong.com/self-marketing/975342/G1MhDNQjOu',
    primary: false,
    keepUrl: true,
    click: 'store/kmong/launch-os-ko',
    note: {
      ko: '한국어판 · 글로벌 $29 Gumroad판과 별개 상품',
      en: 'Korean edition · separate listing from the $29 Gumroad edition'
    }
  }
};

export const PRODUCTS = [
  {
    id: 'rovy-2027-routine',
    group: 'lobby',
    num: '01',
    version: 'v1.0.0',
    name: { en: 'Rovy’s 2027 New Year Routine & Habit Tracker', ko: '2027 로비의 새해 루틴·습관 트래커' },
    makerNote: {
      en: 'New year plans fade by February. So Rovy the black cat praises, teases, and plants a year of grass for every check — in one offline HTML file.',
      ko: '새해 계획은 2월이면 흐려져서, 체크 한 번마다 로비가 1년 잔디를 심어주는 오프라인 HTML 트래커를 만들었습니다.'
    },
    description: {
      en: 'Opens from a single HTML file with no install and no sign-up. Daily checklist, streaks, a 2027 365-day grass heatmap, Rovy’s 5 poses reacting to your rate, weekly or monthly PNG proof cards, and JSON/CSV backup — all in your browser.',
      ko: '설치·가입 없이 HTML 파일 하나로 여는 2027년 루틴·습관 트래커입니다. 오늘의 체크리스트와 연속 달성, 2027년 365일 잔디 히트맵, 달성률에 따라 바뀌는 로비 표정 5종, 주간·월간 인증샷 PNG 카드, JSON·CSV 백업을 담았습니다.'
    },
    tags: [
      { en: 'Single offline HTML', ko: '설치 없는 오프라인 HTML 1개' },
      { en: '365-day 2027 heatmap', ko: '2027년 365일 잔디 히트맵' },
      { en: '5 Rovy poses · PNG cards', ko: '로비 표정 5종 · 인증샷 카드' }
    ],
    liveUrl: 'https://jinrov.gumroad.com/l/rovy-2027-routine',
    liveLabel: { en: 'View on Gumroad', ko: 'Gumroad 상품 페이지' },
    preview: {
      src: './assets/preview-rovy-2027-routine.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'Rovy 2027 routine tracker showing the 365-day 2027 grass heatmap and the JSON/CSV data backup panel.',
        ko: '2027 로비 루틴 트래커 화면. 365일 잔디 히트맵과 JSON·CSV 데이터 보관함이 보입니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '$3', from: false },
      krw: { amount: '₩3,900', from: false }
    },
    checkout: {
      usd: [
        {
          label: 'Gumroad ($3)',
          url: 'https://jinrov.gumroad.com/l/rovy-2027-routine',
          primary: true
        },
        KMONG_OPTIONS.routine
      ],
      krw: [
        {
          label: '크티 ₩3,900',
          url: 'https://ctee.kr/item/store/131476',
          primary: true
        },
        KMONG_OPTIONS.routine
      ]
    }
  },
  {
    id: 'rovy-wallpaper-pack',
    group: 'lobby',
    num: '02',
    version: 'v1.0.0',
    name: { en: 'Rovy Pixel Wallpaper & Sticker Pack', ko: '로비 픽셀 배경화면 & 스티커 팩' },
    makerNote: {
      en: 'Rovy the black cat, glasses on, in warm pixel art. Six wallpapers for phone and PC, plus a dozen transparent stickers made for diaries and notes.',
      ko: '둥근 금테 안경 쓴 검은 고양이 로비를 따뜻한 픽셀 화풍으로 담았습니다. 폰과 PC 배경화면 6종에 다꾸·굿노트용 투명 스티커 12종을 더한 팩입니다.'
    },
    description: {
      en: '18 PNG files in one ZIP: 6 high-resolution wallpapers (3 mobile 9:16 at 1080×1920, 3 desktop 16:9 at 1920×1080) and 12 transparent 512×512 stickers with white die-cut borders. One-time purchase, instant download.',
      ko: '모바일 9:16(1080×1920)과 PC 16:9(1920×1080) 고화질 배경화면 6종, 흰 테두리가 있는 투명 PNG 다꾸·굿노트 스티커 12종(512×512)으로 총 18종 PNG를 담았습니다. 1회 결제로 바로 내려받습니다.'
    },
    tags: [
      { en: '6 wallpapers · mobile & desktop', ko: '모바일·PC 배경화면 6종' },
      { en: '12 transparent PNG stickers', ko: '투명 PNG 스티커 12종' },
      { en: '18 PNGs · one-time purchase', ko: '총 18종 PNG · 1회 결제' }
    ],
    liveUrl: 'https://jinrov.gumroad.com/l/rovy-wallpaper-sticker-pack',
    liveLabel: { en: 'View on Gumroad', ko: 'Gumroad 상품 페이지' },
    preview: {
      src: './assets/preview-rovy-wallpaper-pack.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'Rovy Pixel Wallpaper & Sticker Pack preview showing six cozy black-cat wallpapers in desktop and mobile sizes.',
        ko: '로비 픽셀 배경화면 & 스티커 팩 미리보기. 데스크톱과 모바일 크기의 검은 고양이 로비 배경화면 6종이 보입니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '$2', from: false },
      krw: { amount: '₩2,900', from: false }
    },
    checkout: {
      usd: [
        {
          label: 'Gumroad ($2)',
          url: 'https://jinrov.gumroad.com/l/rovy-wallpaper-sticker-pack',
          primary: true
        }
      ],
      krw: [
        {
          label: '크티 ₩2,900',
          url: 'https://ctee.kr/item/store/131625',
          primary: true
        }
      ]
    }
  },
  {
    id: 'rovy-yearend-kit',
    group: 'lobby',
    num: '03',
    version: 'v1.0.0',
    name: { en: 'Rovy’s Year-End Tax Kit (2026)', ko: '로비의 연말정산 실전 체크리스트 & 자동계산 엑셀 (2026년 귀속)' },
    makerNote: {
      en: 'Year-end tax refunds are decided by what you do before December 31. So Rovy made a kit that shows the exact won amount still on the table.',
      ko: '연말정산은 12월 31일 전에 뭘 하느냐로 금액이 갈려서, 얼마가 달라지는지 숫자로 보여주는 키트를 만들었습니다.'
    },
    description: {
      en: 'One ZIP: a 3-sheet Excel auto-calculator (enter 9 yellow cells for limits, remaining room, and expected extra refund), a 22-item offline single-file HTML checklist where Rovy reacts to every check, and a 12-item January proof-document sheet — 2026 tax year, no install or sign-up.',
      ko: 'ZIP 1개에 자동 계산 엑셀 3시트(노란 칸 9개만 넣으면 한도·잔여·예상 추가 환급액 자동 계산), 체크할 때마다 로비가 반응하는 오프라인 HTML 체크리스트 22항목, 1월 간소화 누락 증빙 12개 체크표를 담았습니다. 2026년 귀속 기준, 설치·가입 없이 바로 씁니다.'
    },
    tags: [
      { en: '3-sheet auto-calculator Excel', ko: '자동계산 엑셀 3시트' },
      { en: '22-item offline HTML checklist', ko: '오프라인 HTML 체크리스트 22항목' },
      { en: '12 January proof documents', ko: '1월 증빙서류 12개 체크표' }
    ],
    liveUrl: 'https://jinrov.gumroad.com/l/rovy-yearend-kit',
    liveLabel: { en: 'View on Gumroad', ko: 'Gumroad 상품 페이지' },
    preview: {
      src: './assets/preview-rovy-yearend-kit.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'Rovy’s Year-End Tax Kit cover showing the auto-calculator Excel sheet beside the offline HTML checklist.',
        ko: '로비의 연말정산 실전 키트 소개 이미지. 자동계산 엑셀 시트와 오프라인 HTML 체크리스트가 보입니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '$3', from: false },
      krw: { amount: '₩3,900', from: false }
    },
    checkout: {
      usd: [
        {
          label: 'Gumroad ($3)',
          url: 'https://jinrov.gumroad.com/l/rovy-yearend-kit',
          primary: true
        },
        KMONG_OPTIONS.yearend
      ],
      krw: [
        {
          label: '크티 ₩3,900',
          url: 'https://ctee.kr/item/store/132351',
          primary: true
        },
        KMONG_OPTIONS.yearend
      ]
    }
  },
  {
    id: 'rovy-budget-sub-kit',
    group: 'lobby',
    num: '04',
    version: 'v1.0.0',
    name: { en: 'Rovy’s 2027 Budget & Subscription Leak-Check Kit', ko: '2027 로비 가계부·구독 점검 키트' },
    makerNote: {
      en: 'Every January I lose track of where the money went and which subscriptions are quietly leaking. So Rovy built a budget and subscription check kit that does the math for you.',
      ko: '1월만 되면 돈이 어디로 샜는지, 구독료가 얼마나 새는지 감이 안 와서 로비가 직접 계산해 주는 가계부·구독 점검 키트를 만들었습니다.'
    },
    description: {
      en: 'Enter the yellow cells and the 5-sheet Excel works it out for you: a dashboard with 8 KPIs and 4 charts, a 500-row monthly ledger, a 30-row subscription leak sheet, and a 4-bucket account split with a 12-month savings projection — saving rate, fixed-cost ratio, and how much cancelling a subscription saves in a year. Plus a single-file offline HTML calculator and a 12-item monthly checklist that reacts as you check. All in one ZIP.',
      ko: '노란 칸만 넣으면 저축률·고정비 비율·"해지하면 1년에 ○○원 절약!"이 자동 계산되는 엑셀 5시트(대시보드 KPI 8개·차트 4개, 500줄 월별 거래장부, 구독료 누수 점검표 30줄, 통장 쪼개기 4버킷·12개월 저축 프로젝션)와 로비가 반응하는 오프라인 HTML 계산기·월간 고정비 체크리스트 12개를 한 ZIP에 담았습니다.'
    },
    tags: [
      { en: '5-sheet auto Excel · 4 charts', ko: '자동 계산 엑셀 5시트 · 차트 4개' },
      { en: '30-row subscription leak sheet', ko: '구독료 누수 점검표 30줄' },
      { en: 'Offline HTML calculator · 12-item checklist', ko: '오프라인 HTML 계산기 · 체크리스트 12개' }
    ],
    liveUrl: 'https://jinrov.gumroad.com/l/rovy-budget-sub-kit',
    liveLabel: { en: 'View on Gumroad', ko: 'Gumroad 상품 페이지' },
    preview: {
      src: './assets/preview-rovy-budget-sub-kit.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'Rovy’s 2027 Budget & Subscription Leak-Check Kit cover: the auto-calculating 5-sheet Excel dashboard beside the offline HTML subscription calculator.',
        ko: '2027 로비 가계부·구독 점검 키트 소개 이미지. 자동 계산 엑셀 대시보드와 오프라인 HTML 구독료 계산기가 보입니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '$4', from: false },
      krw: { amount: '₩4,900', from: false }
    },
    checkout: {
      usd: [
        {
          label: 'Gumroad ($4)',
          url: 'https://jinrov.gumroad.com/l/rovy-budget-sub-kit',
          primary: true
        },
        KMONG_OPTIONS.budget
      ],
      krw: [
        {
          label: '크티 ₩4,900',
          url: 'https://ctee.kr/item/store/135461',
          primary: true
        },
        {
          label: '래피드 ₩4,900',
          url: 'https://www.latpeed.com/products/4ZorE',
          primary: false
        },
        KMONG_OPTIONS.budget
      ]
    }
  },
  {
    id: 'rovy-event-ledger-kit',
    group: 'lobby',
    num: '05',
    version: 'v1.0.0',
    name: { en: 'Rovy’s 2027 Wedding & Funeral Gift Ledger Kit', ko: '2027 로비 축의금·경조사 장부 키트' },
    makerNote: {
      en: 'Every time a wedding or a funeral came around, I had to dig through chat logs to remember how much I had given and received. So Rovy built a ledger that answers it from a single name.',
      ko: '축의금·조의금은 누구한테 얼마 받았는지, 얼마 보냈는지 매번 뒤져야 해서 로비가 이름 하나로 3초에 확인하는 장부를 만들었습니다.'
    },
    description: {
      en: 'One ZIP: a 5-sheet auto-calculating Excel (summary dashboard, 300 sent rows, 200 received rows, a name-by-name lookup sheet, and a guide; 2,940 formulas and 3 charts) plus a single-file offline HTML ledger with instant name search, CSV export/import, and a suggested-amount reference — type a name to see what you received, what you gave, the difference, and how much would be a good amount to give back. All sample names are fictional.',
      ko: '이름 하나로 축의금을 3초에 확인하는 자동계산 엑셀 5시트(요약 대시보드·보낸 내역 300줄·받은 내역 200줄·이름별 주고받기 조회·사용 가이드, 수식 2,940개·차트 3개)와 오프라인 HTML 장부(이름 즉시 검색·CSV 내보내기/불러오기·받은 것 대비 보낼 적정선 참고)를 한 ZIP에 담았습니다. 이름을 넣으면 받은 금액·보낸 금액·차이와 보낼 적정선까지 바로 나옵니다.'
    },
    note: {
      en: 'Excel and HTML do not auto-sync — pick whichever you prefer (CSV transfer).',
      ko: '엑셀·HTML 자동 연동 아님 · 편한 쪽 택1'
    },
    tags: [
      { en: '5-sheet auto Excel · 2,940 formulas', ko: '자동 계산 엑셀 5시트 · 수식 2,940개' },
      { en: 'Name lookup · suggested amount', ko: '이름별 주고받기 조회 · 적정선 참고' },
      { en: 'Offline HTML ledger · CSV backup', ko: '오프라인 HTML 장부 · CSV 백업' }
    ],
    liveUrl: 'https://jinrov.gumroad.com/l/rovy-event-ledger-kit',
    liveLabel: { en: 'View on Gumroad', ko: 'Gumroad 상품 페이지' },
    preview: {
      src: './assets/preview-rovy-event-ledger-kit.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'Rovy’s 2027 Wedding & Funeral Gift Ledger Kit cover: the auto-calculating Excel dashboard beside the offline HTML ledger lookup screen.',
        ko: '2027 로비 축의금·경조사 장부 키트 소개 이미지. 자동 계산 엑셀 대시보드와 오프라인 HTML 장부 조회 화면이 보입니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '$4', from: false },
      krw: { amount: '₩4,900', from: false }
    },
    checkout: {
      usd: [
        {
          label: 'Gumroad ($4)',
          url: 'https://jinrov.gumroad.com/l/rovy-event-ledger-kit',
          primary: true
        },
        KMONG_OPTIONS.ledger
      ],
      krw: [
        {
          label: '크티 ₩4,900',
          url: 'https://ctee.kr/item/store/136163',
          primary: true
        },
        {
          label: '래피드 ₩4,900',
          url: 'https://www.latpeed.com/products/X_v3J',
          primary: false
        },
        KMONG_OPTIONS.ledger
      ]
    }
  },
  {
    id: 'rovy-2027-life-bundle',
    group: 'lobby',
    num: '06',
    version: 'v1.0.0',
    name: { en: 'Rovy’s 2027 Life Kit Bundle (3 Kits)', ko: '2027 로비 생활 키트 3종 번들' },
    makerNote: {
      en: 'Year-end tax, a fresh budget, and wedding gift ledgers come back every January. So I packed all three kits into one ZIP at 28% off.',
      ko: '연말정산·가계부·축의금 장부, 1월마다 돌아오는 세 가지를 한 번에 끝내도록 세 키트를 한 ZIP에 묶었습니다. 정가 13,700원에서 28% 할인.'
    },
    description: {
      en: 'Three offline kits in one ZIP: the Year-End Tax kit (3-sheet Excel + 22-item HTML checklist), the 2027 Budget & Subscription Leak-Check kit (5-sheet Excel with 4 charts + offline HTML calculator), and the Wedding & Funeral Gift Ledger kit (5-sheet Excel with 2,940 formulas + offline HTML ledger). ₩9,900 · $8 (regular ₩13,700, 28% off).',
      ko: '연말정산 실전 키트(엑셀 3시트 + HTML 체크리스트 22), 가계부·구독 점검 키트(엑셀 5시트·차트 4개 + HTML 계산기), 축의금·경조사 장부 키트(엑셀 5시트·수식 2,940개 + HTML 장부)를 한 ZIP에 담았습니다. 9,900원 · $8 (정가 13,700원 · 28% 할인).'
    },
    note: {
      en: 'Not auto-synced — for each kit, pick either Excel or HTML, whichever you prefer.',
      ko: '자동 연동 아님 · 각 키트별 엑셀/HTML 중 편한 쪽 택1'
    },
    tags: [
      { en: '3 kits · Excel 3 + offline HTML 3', ko: '3종 번들 · 엑셀 3 + 오프라인 HTML 3' },
      { en: '28% off · ₩9,900 / $8', ko: '28% 할인 · 9,900원 / $8' },
      { en: 'One ZIP · no install, no login', ko: '설치·로그인 없는 한 ZIP' }
    ],
    liveUrl: 'https://ctee.kr/item/store/136988',
    liveLabel: { en: 'View on CTEE', ko: '크티 상품 페이지' },
    preview: {
      src: './assets/preview-rovy-life-bundle.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'Rovy’s 2027 Life Kit Bundle cover: three kits for ₩9,900 in one ZIP, with the year-end tax, budget and gift ledger screens.',
        ko: '2027 로비 생활 키트 3종 번들 소개 이미지. 연말정산·가계부·축의금 장부 세 키트를 9,900원 한 ZIP에 담은 표지입니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '$8', from: false },
      krw: { amount: '₩9,900', from: false }
    },
    checkout: {
      usd: [
        {
          label: 'Gumroad ($8)',
          url: 'https://jinrov.gumroad.com/l/rovy-2027-life-bundle',
          primary: true
        },
        {
          label: '크티 ₩9,900',
          url: 'https://ctee.kr/item/store/136988',
          primary: false
        },
        {
          label: '래피드 ₩9,900',
          url: 'https://www.latpeed.com/products/UkRKe',
          primary: false
        }
      ],
      krw: [
        {
          label: '크티 ₩9,900',
          url: 'https://ctee.kr/item/store/136988',
          primary: true
        },
        {
          label: '래피드 ₩9,900',
          url: 'https://www.latpeed.com/products/UkRKe',
          primary: false
        },
        {
          label: 'Gumroad $8',
          url: 'https://jinrov.gumroad.com/l/rovy-2027-life-bundle',
          primary: false
        }
      ]
    }
  },
  {
    id: 'rulemint',
    group: 'archive',
    num: '07',
    version: 'v1.0.1',
    name: { en: 'RuleMint', ko: 'RuleMint' },
    makerNote: {
      en: 'Built after leaving 7 MCP servers on alwaysLoad and getting shocked by the token bill. Audits 24 security & bloat rules locally.',
      ko: 'MCP 서버 7개 켜뒀다가 토큰 청구서 보고 기겁해서 직접 만든 AI 에이전트 설정 검사기입니다.'
    },
    description: {
      en: 'Checks CLAUDE.md, AGENTS.md, .cursor/rules, SKILL.md, and mcp.json strictly inside your browser (CSP connect-src \'none\'). Compiles one rulemint.yaml across 6 AI tools and ships executable PreToolUse hooks.',
      ko: 'CLAUDE.md, AGENTS.md, .cursor/rules, SKILL.md, mcp.json을 브라우저 안에서만 100% 로컬로 검사합니다(외부 전송 0건). 단일 YAML로 6개 AI 도구 설정을 한 번에 뽑아줍니다.'
    },
    tags: [
      { en: 'Browser-Local · Zero Upload', ko: '브라우저 100% 로컬' },
      { en: '24 Audit Rules', ko: '24개 진단 규칙' },
      { en: 'Free Workbench + Pro/Team', ko: '무료 워크벤치 + Pro/Team' }
    ],
    liveUrl: 'https://rulemint.vercel.app/',
    liveLabel: { en: 'Try Free', ko: '무료로 써보기' },
    repoUrl: 'https://github.com/jinrov41-spec/rulemint',
    preview: {
      src: './assets/preview-rulemint.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'RuleMint local workbench showing a config editor beside the security and token audit panel.',
        ko: 'RuleMint 로컬 워크벤치 화면. 설정 파일 편집기 옆에 보안·토큰 감사 결과가 표시됩니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '$39', from: true },
      krw: { amount: '₩49,000', from: true }
    },
    checkout: {
      usd: [
        {
          label: 'Pro ($39)',
          url: 'https://buy.polar.sh/polar_cl_TAiGl1iyh3KDb6RQVGkYtyej4wR8kfI8Dukcc43RJx3',
          primary: true
        },
        {
          label: 'Team 15 Seats ($129)',
          url: 'https://buy.polar.sh/polar_cl_nmzaPgdQc0LLTVxiWMuVBFameU1zq9sUb5aSh19qw8r',
          primary: false
        }
      ],
      krw: [
        {
          label: 'Pro ₩49,000 (크티)',
          url: 'https://ctee.kr/item/store/125200',
          primary: true
        },
        {
          label: 'Team ₩149,000 (크티)',
          url: 'https://ctee.kr/item/store/125204',
          primary: false
        }
      ]
    }
  },
  {
    id: 'orderdesk',
    group: 'archive',
    num: '08',
    version: 'v0.1.1-rc10',
    name: { en: 'OrderDesk (발주데스크)', ko: '발주데스크 (OrderDesk)' },
    makerNote: {
      en: 'Tired of manually stitching messy supplier Excel order sheets every morning. Maps columns once and exports clean PDFs offline.',
      ko: '거래처마다 제각각인 발주서 엑셀을 매일 손으로 합치기 싫어서 만든 Windows 오프라인 툴입니다.'
    },
    description: {
      en: 'Windows desktop app that maps supplier XLSX/CSV columns, checks missing prices & VAT, confirms partial shipments, and outputs PDF transaction statements + summary Excel files with local SQLite.',
      ko: '거래처 양식을 한 번만 열 연결해 두면 누락·단가·부가세 검수와 부분 출고를 거쳐 거래명세서 PDF와 정리 엑셀을 PC 오프라인으로 바로 발행합니다.'
    },
    tags: [
      { en: 'Windows 11 Verified', ko: 'Win11 실기기 검증' },
      { en: '100% PC Offline', ko: '100% PC 오프라인' },
      { en: 'Local SQLite', ko: '로컬 SQLite 보관' }
    ],
    liveUrl: 'https://jinrov41-spec.github.io/Revenue72/#sandbox',
    liveLabel: { en: 'Free Browser Trial', ko: '무료 체험하기' },
    repoUrl: 'https://github.com/jinrov41-spec/Revenue72',
    preview: {
      src: './assets/preview-orderdesk.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'OrderDesk dashboard showing first-order setup steps and shipment summary cards.',
        ko: '발주데스크 거래 분석 대시보드 화면. 첫 발주 작업 안내와 출고 현황 카드가 보입니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '₩99,000', from: false },
      krw: { amount: '₩99,000', from: false }
    },
    checkout: {
      usd: [
        {
          label: 'Standard 1PC ₩99,000 (CTEE)',
          url: 'https://ctee.kr/item/store/125127',
          primary: true
        }
      ],
      krw: [
        {
          label: '스탠다드 1PC ₩99,000 (크티)',
          url: 'https://ctee.kr/item/store/125127',
          primary: true
        }
      ]
    }
  },
  {
    id: 'launch-os',
    group: 'archive',
    num: '09',
    version: 'v1.0.0',
    name: { en: 'Launch OS', ko: 'Launch OS' },
    makerNote: {
      en: 'Built for the 20-minute check before publishing a digital product: fees and payout, shipped files, risky claims, listing copy.',
      ko: '디지털 상품을 올리기 전 20분 점검을 위해 만든 오프라인 툴킷입니다. 수수료와 정산, 출시 파일, 위험한 문구, 출시 문구를 한 폴더에서 확인합니다.'
    },
    description: {
      en: 'One offline HTML dashboard (Gumroad fee and Korea payout calculator, price ladder, 24-item checklist, 7-day plan, claims linter), an optional Python CLI to audit and draft listings, and Claude Code skills. No account, no upload.',
      ko: '오프라인 HTML 대시보드(Gumroad 수수료·한국 정산 계산기, 가격 사다리, 24개 체크리스트, 7일 플랜, 위험 문구 검사기), 출시 파일 점검과 문구 초안을 만드는 Python CLI, Claude Code 스킬을 담았습니다. 계정도 업로드도 없습니다.'
    },
    tags: [
      { en: 'Offline dashboard', ko: '오프라인 대시보드' },
      { en: 'Claude Code skills included', ko: 'Claude Code 스킬 포함' },
      { en: 'One-time $29', ko: '1회 결제 $29' }
    ],
    liveUrl: 'https://jinrov.gumroad.com/l/launch-os',
    liveLabel: { en: 'View on Gumroad', ko: 'Gumroad 상품 페이지' },
    preview: {
      src: './assets/preview-launch-os.webp',
      width: 640,
      height: 400,
      alt: {
        en: 'Launch OS price check screen with the Gumroad fee and payout calculator and the price ladder table.',
        ko: 'Launch OS 가격 점검 화면. Gumroad 수수료·실수령액 계산기와 가격 사다리 표가 보입니다.'
      }
    },
    summaryPrice: {
      usd: { amount: '$29', from: false },
      krw: { amount: '$29', from: false }
    },
    checkout: {
      usd: [
        {
          label: 'Launch OS $29 (Gumroad)',
          url: 'https://jinrov.gumroad.com/l/launch-os',
          primary: true
        },
        KMONG_OPTIONS.launchOs
      ],
      krw: [
        {
          label: 'Launch OS $29 (Gumroad)',
          url: 'https://jinrov.gumroad.com/l/launch-os',
          primary: true
        },
        KMONG_OPTIONS.launchOs
      ]
    }
  }
];
