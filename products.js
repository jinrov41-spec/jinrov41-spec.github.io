/**
 * Data-driven catalog for Jinrov's indie-maker workshop.
 * Add new shipped tools by appending one object to PRODUCTS.
 */

export const PRODUCTS = [
  {
    id: 'rulemint',
    num: '01',
    version: 'v1.0.0',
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
    version: 'v0.1.1-rc7',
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
    checkout: {
      usd: [
        {
          label: 'Standard 1PC ₩99,000 (CTEE)',
          url: 'https://ctee.kr/item/store/125127',
          primary: true
        },
        {
          label: 'Pro 2PC ₩129,000 · In preparation (inquire first)',
          url: 'https://open.kakao.com/o/swGMGB1i',
          primary: false
        }
      ],
      krw: [
        {
          label: '스탠다드 1PC ₩99,000 (크티)',
          url: 'https://ctee.kr/item/store/125127',
          primary: true
        },
        {
          label: '프로 멀티팩 2PC ₩129,000 · 옵션 준비 중 (사전 문의)',
          url: 'https://open.kakao.com/o/swGMGB1i',
          primary: false
        }
      ]
    }
  }
];
