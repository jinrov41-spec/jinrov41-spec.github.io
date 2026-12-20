/**
 * Data-driven catalog for Jinrov's indie-maker workshop.
 * Add new shipped tools by appending one object to PRODUCTS.
 */

export const PRODUCTS = [
  {
    id: 'rulemint',
    num: '01',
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
        },
        {
          label: 'Updates ($9/mo)',
          url: 'https://buy.polar.sh/polar_cl_bZQfZ1XL9wblpZHK3vPBySfRVJgnJ0XQfAnEW16ITix',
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
    num: '02',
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
    num: '03',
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
        }
      ],
      krw: [
        {
          label: 'Launch OS $29 (Gumroad)',
          url: 'https://jinrov.gumroad.com/l/launch-os',
          primary: true
        }
      ]
    }
  }
];
