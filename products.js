/**
 * Data-driven catalog for Jinrov Studio products.
 * Add new products by appending a single object to PRODUCTS.
 */

export const PRODUCTS = [
  {
    id: 'rulemint',
    status: 'live',
    version: 'v1.0.0',
    category: { en: 'Developer Security & AI Tooling', ko: '개발자 보안 · AI 에이전트' },
    name: { en: 'RuleMint', ko: 'RuleMint (룰민트)' },
    tagline: {
      en: 'AI Agent Security Auditor, MCP Token Profiler & Cross-Agent Rule Compiler',
      ko: 'AI 코딩 에이전트 보안 감사 · MCP 토큰 절감 · 멀티 도구 규칙 컴파일러'
    },
    description: {
      en: 'Scans CLAUDE.md, AGENTS.md, .cursor/rules, SKILL.md, and mcp.json across 24 static rules inside browser memory (CSP connect-src \'none\'). Compiles one rulemint.yaml spec across 6 AI tools and ships executable Claude Code PreToolUse safety hooks.',
      ko: 'CLAUDE.md, AGENTS.md, .cursor/rules, SKILL.md, mcp.json을 외부 전송 0건(CSP connect-src \'none\')으로 진단합니다. 24개 정적 규칙, 자동 시크릿 분리, 6개 AI 도구 일괄 컴파일 및 실시간 PreToolUse 차단 훅 4종을 제공합니다.'
    },
    badges: [
      { en: '100% Browser-Local', ko: '100% 브라우저 로컬' },
      { en: 'macOS · Win · Linux', ko: 'macOS · Win · Linux' },
      { en: 'Zero Dependencies', ko: '외부 의존성 0개' }
    ],
    highlights: {
      en: [
        'Free interactive workbench + open Node 18+ CLI (scan & budget)',
        'Pro ($39 / ₩49,000): CLI auto-fix, 4 PreToolUse hooks, 10 stack specs',
        'Team ($129 / ₩149,000): 15 seats, org MCP allowlist, GitHub SARIF CI'
      ],
      ko: [
        '무료 브라우저 워크벤치 + 오픈 CLI (scan · budget) 상시 제공',
        'Pro (₩49,000 / $39): 자동 수정, 차단 훅 4종, 스택 YAML 10종',
        'Team (₩149,000 / $129): 15석, 조직 MCP 정책, GitHub SARIF CI'
      ]
    },
    liveUrl: 'https://rulemint.vercel.app/',
    liveLabel: { en: 'Open Free Workbench', ko: '무료 워크벤치 열기' },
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
          label: 'Policy Pass ($9/mo)',
          url: 'https://buy.polar.sh/polar_cl_bZQfZ1XL9wblpZHK3vPBySfRVJgnJ0XQfAnEW16ITix',
          primary: false
        }
      ],
      krw: [
        {
          label: 'Pro 구매 (₩49,000 · 크티)',
          url: 'https://ctee.kr/item/store/125200',
          primary: true
        },
        {
          label: 'Team 15석 (₩149,000 · 크티)',
          url: 'https://ctee.kr/item/store/125204',
          primary: false
        }
      ]
    }
  },
  {
    id: 'orderdesk',
    status: 'live',
    version: 'v0.1.1-rc7',
    category: { en: 'Desktop Business Automation', ko: '도소매·셀러 엑셀 자동화' },
    name: { en: 'OrderDesk (발주데스크)', ko: '발주데스크 (OrderDesk)' },
    tagline: {
      en: '100% Offline Windows Excel Order Consolidator & Statement PDF/XLSX Publisher',
      ko: '거래처별 발주서 엑셀 자동 취합 · 거래명세서 PDF/XLSX 오프라인 발행 프로그램'
    },
    description: {
      en: 'Map diverse supplier Excel/CSV order formats once, validate missing quantities/prices/VAT automatically, confirm partial shipments, and export clean PDF transaction statements and summary Excel sheets—powered by a local SQLite database with zero cloud uploads.',
      ko: '거래처마다 제각각인 발주서 엑셀(XLSX/CSV)을 한 번만 열 연결해 두면 누락·단가·부가세 검수와 부분 출고 확정을 거쳐 거래명세서 PDF와 정리 엑셀을 PC 오프라인으로 즉시 발행합니다.'
    },
    badges: [
      { en: '100% PC Offline', ko: '100% PC 오프라인' },
      { en: 'Windows 11 Verified', ko: 'Windows 11 실기기 검증' },
      { en: 'Local SQLite DB', ko: '로컬 SQLite 보관' }
    ],
    highlights: {
      en: [
        'Eliminates manual copy-paste errors across supplier order spreadsheets',
        'One-click PDF transaction statement & Excel shipment summary export',
        'Standard 1-PC perpetual license (₩99,000) with 4-part user manuals'
      ],
      ko: [
        '거래처별 다른 엑셀 열 구조 자동 매핑 저장 · 오류/단가/VAT 검수',
        '부분·선택 출고 확정 후 거래명세서 PDF 및 정리 엑셀 원클릭 발행',
        '스탠다드 1PC 영구 라이선스 (₩99,000) · 연습자료 16종 및 매뉴얼 포함'
      ]
    },
    liveUrl: 'https://jinrov41-spec.github.io/Revenue72/',
    liveLabel: { en: 'View Product Page', ko: '상세 페이지 보기' },
    repoUrl: 'https://github.com/jinrov41-spec/Revenue72',
    checkout: {
      usd: [
        {
          label: 'Korea Store (₩99,000 · CTEE)',
          url: 'https://ctee.kr/item/store/125127',
          primary: true
        }
      ],
      krw: [
        {
          label: '스탠다드 구매 (₩99,000 · 크티)',
          url: 'https://ctee.kr/item/store/125127',
          primary: true
        }
      ]
    }
  }
];
