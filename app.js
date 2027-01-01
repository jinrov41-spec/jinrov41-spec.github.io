import { PRODUCTS } from './products.js';

const I18N = {
  ko: {
    skip: '본문 바로가기', brand: '진로브 작업실', language: '언어', currency: '결제 통화',
    heroLine1: '귀찮아서, 못 믿겠어서,', heroLine2: '걍 내가 만듦.',
    heroBody: '또 손이 가는 일, 그냥 넘기기 찜찜한 것. 직접 만들어보고, 전과 뭐가 달랐는지 남겨요.',
    aiNotesTitle: 'AI 실습노트', aiNotesMeta: '직접 써 본 질문과 답을 원본에서 확인하는 방법',
    jellyCalcTitle: '젤리값 계산기', jellyCalcMeta: '배송비 포함 총액과 100g당 가격을 비교하는 무료 도구',
    playTitle: '로비의 무료 놀이터',
    playBody: '설치도 가입도 없이 10초 만에. 결과는 카드 이미지로 저장해 친구한테 보여줘요.',
    topOfferKicker: '이번 시즌 추천 · 1월 연말정산',
    topOfferTitle: '1월 연말정산 서류 체크 키트 (2026년 귀속)',
    topOfferDesc: '1월 15일 간소화 개통 전에 챙길 서류 12가지와 발급처, 자동계산 엑셀·오프라인 체크리스트를 한 ZIP에 담았어요. 먼저 무료 계산기로 항목별 예상 세액공제·절세액을 확인해 보세요.',
    topOfferCta: '크몽에서 키트 보기 · 5,000원부터 ↗',
    topOfferCalc: '무료 계산기로 예상 절세액 보기 →',
    topOfferAlt: '새해 루틴·습관 트래커 · 5,000원부터 ↗',
    topOfferNote: '엑셀·HTML 자동 연동 아님 · 편한 쪽 택1. 키트는 크몽에서 카드·안심결제로 받습니다.',
    playHourlyKind: '시급 팩폭 계산기',
    playHourlyName: '내 진짜 시급 팩폭 계산기',
    playHourlyDesc: '야근·통근까지 넣고 다시 계산한 내 시간의 값. 최저시급 대비 배수, 커피·치킨 환산, 로비의 6단계 팩폭과 결과 카드 PNG 저장.',
    playFortuneKind: '오늘의 운세',
    playFortuneName: '로비의 오늘의 팩폭 운세',
    playFortuneDesc: '닉네임·생일·오늘 기분만 찍으면 오늘의 한 줄 팩폭, 재물운·직장/학업운·인간관계운, 피해야 할 유형, 행운템, 부자 될 확률까지.',
    playYearendKind: '2027년 1월 연말정산 간소화 체크',
    playYearendName: '로비의 연말정산 간소화 서류 체크 계산기',
    playYearendDesc: '1월 15일 개통 예정. 간소화에 안 뜨는 서류 12종과 발급처를 정리하고, 총급여·연금저축·IRP·카드·월세·고향사랑기부금을 넣으면 2026년 귀속 예상 절세액과 절세 포인트 3가지, 로비 세무사 팩폭 등급 카드 저장까지.',
    playSubleakKind: '구독료 누수 탐지기',
    playSubleakName: '로비의 구독료 누수 탐지기',
    playSubleakDesc: '넷플릭스·유튜브 프리미엄·멜론·ChatGPT·쿠팡 와우 같은 구독을 고르고 사용 빈도만 1탭으로 찍으면 월 구독료, 1년에 새는 돈, 치킨·해외항공권 환산, 탐정 로비의 팩폭 등급과 오늘 해지할 TOP 3, 결과 카드 PNG 저장까지.',
    playMatchKind: 'AI 취향 궁합 테스트',
    playMatchName: '로비의 AI 취향 궁합 테스트',
    playMatchDesc: 'ChatGPT·네이버 AI 브리핑·Claude·Gemini·구글 AI 개요·네이버 AI탭, AI 6곳이 같은 질문에 1픽으로 꼽은 브랜드를 8문제로 맞혀보고 내 취향과 제일 붙는 AI 1등과 일치율, 문항별 내 편, 출처 성향, 결과 카드 PNG 저장까지. (측정 주 2026-52 · 출처: GenRank.com)',
    playMeetingKind: '회의 비용 계산기',
    playMeetingName: '로비의 회의 비용 계산기',
    playMeetingDesc: '참석자 수와 직급별 시급(신입·대리·과장·팀장·임원 또는 직접 입력), 회의 시간(30분·1시간·2시간)만 넣으면 총 회의 비용과 1초당 태우는 돈, 커피·치킨·월세 환산, 로비의 팩폭 등급과 회의 줄이는 팁 3가지, 결과 카드 PNG 저장까지.',
    playCardKind: '카드 혜택 계산기',
    playCardName: '첫 카드 손익계산서',
    playCardDesc: '첫 월급 받고 첫 신용카드를 만들기 직전, 전날 밤 내 소비로 직접 따져보는 카드 계산. GenRank 신용카드 8장에 내 월 소비를 넣으면 카드사 공식 약관 기준 1년 순혜택(혜택−연회비)과 내 소비 1위 카드를 계산합니다. (측정 주 2026-52 · 출처: GenRank.com)',
    playGo: '해보기 →',
    heroCta: '로비 놀이터부터 해보기', notesTitle: '어디가 불편했냐면',
    logsTitle: '개발일지 · 제작기',
    logsBody: '직접 만들면서 부딪힌 것들, 삽질과 수정 과정을 그대로 남긴 글. Velog 「우당탕탕 개발일지」 3/3 · Dev.to 3편 · 네이버 블로그.',
    logVelogTitle: '귀찮아서 연말정산·구독료 계산기 직접 만들었는데, 360px 폰에서 ‘추가’ 버튼이 가출함',
    logVelogMeta: 'Velog · 한국어 · 우당탕탕 개발일지 1/3 · 360px 버그와 수정 코드, 수식 1,281개 검증 기록',
    logVelog2Title: '파이썬으로 엑셀 자동계산 파일 직접 만들었는데, Excel Online에서 열자마자 차트가 전부 증발함',
    logVelog2Meta: 'Velog · 한국어 · 우당탕탕 개발일지 2/3 · openpyxl 차트 수정과 Excel Online 재검증 기록',
    logVelog3Title: '연말정산·구독료 누수 무료 계산기 공개했는데, 브라우저를 닫으면 입력값이 날아간다는 걸 뒤늦게 알았다',
    logVelog3Meta: 'Velog · 한국어 · 우당탕탕 개발일지 3/3 · 무료 계산기 2종과 엑셀·HTML 키트 3종 제작기',
    logDevtoTitle: 'I got tired of forgetting launch checks, so I built a zero-network HTML + Python tool (and broke my own linter count)',
    logDevtoMeta: 'Dev.to · English · Launch OS 제작기 (zero-network HTML + Python)',
    logDevto2Title: 'Excel Online wiped every chart in my openpyxl workbook — the culprit was two hex characters',
    logDevto2Meta: 'Dev.to · English · Excel Online 차트 증발 (openpyxl)',
    logDevto3Title: 'I shipped two free no-server calculators, then realized closing the tab wipes your inputs',
    logDevto3Meta: 'Dev.to · English · 무료 계산기 2종 + 2027 3종 번들 제작기',
    logNaverTitle: '2027 연말정산·가계부·축의금 정리, 무료 웹툴이랑 엑셀·HTML 키트 써본 후기',
    logNaverMeta: '네이버 블로그 · 한국어 · 검색 유입 첫 글 (댓글·서이추 2명·공감 1)',
    toolsTitle: '만든 것 · 로비 스토어', toolsBody: '로비 시리즈 6종. 미리보기를 눌러 먼저 구경해 보세요.',
    archiveTitle: '그 외 작업물 · Archive', archiveBody: 'RuleMint · 발주데스크 · Launch OS — 실무·개발 도구 모음',
    contactTitle: '또 하기 싫은 일이 있나요?',
    contactBody: '뭐가 제일 번거로운지 한마디 남겨주세요. 도구를 쓰다 막힌 것도 여기로 받습니다.',
    downloadResources: '다운로드 자료', customWork: '맞춤 의뢰',
    kmongWork: '외주·의뢰 (크몽)',
    kmongExcelMatch: '거래처 엑셀 품목코드 매칭·오류 행 정리',
    kmongExcelWebtool: '엑셀 자동화·설치 없는 업무 웹툴 제작',
    kmongShortform: 'AI 나레이션 쇼츠·릴스 숏폼 제작',
    scaleLog: "계근표 일계표·매입매출원장 자동정리 엑셀", skuService: "엑셀 품목코드 매칭 의뢰",
    ebook: "AI가 쓴 상세페이지, 출시 전 검수 7가지",
    ebookLatpeed: 'Latpeed에서 전자책 구매', ebookGumroad: 'Gumroad에서 전자책 구매',
    ebookLanguage: '전자책 본문은 한국어입니다.', ebookGumroadCurrency: 'Gumroad 결제 통화는 결제 화면에서 확인해 주세요.',
    ebookEnglish: '영어판 PDF · AI 상세페이지 검수', ebookEnglishAria: 'Gumroad에서 영어판 전자책 상품 페이지 보기',
    chat: '카톡으로 이야기하기', footer: '귀찮아서 시작한 것들',
    purchase: '구매 옵션', code: 'GitHub', project: '프로젝트 페이지', krwNotice: '이 상품의 결제는 원화(KRW)입니다.',
    previewOpen: '미리보기 크게 보기', previewClose: '닫기', priceFrom: '{price}~',
    usdNotice: 'Gumroad 옵션은 달러(USD) 결제, 크몽 한글판은 원화(₩49,000) 결제입니다.',
    'launch-os': {
      kind: '출시 툴킷 · 오프라인 + Claude Code',
      title: 'Launch OS',
      caption: '혼자 파는 사람을 위한 출시 점검',
      desc: '가격을 넣으면 Gumroad 수수료와 실수령액, 한국 정산 기준을 계산해 줍니다. 출시 전 파일 점검과 위험 문구 검사, 24개 체크리스트, 7일 플랜, 출시 문구 초안까지 오프라인으로 돌아갑니다.',
      tags: ['오프라인 대시보드', 'Claude Code 스킬 포함'],
      trial: 'Gumroad 상품 페이지'
    },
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
    },
    'rovy-2027-routine': {
      kind: '습관 트래커 · 오프라인 HTML 1개',
      title: '2027 로비의 새해 루틴·습관 트래커',
      caption: '365일 잔디 히트맵 · 인증샷 카드',
      desc: '설치·가입 없이 HTML 파일 하나로 여는 2027년 루틴·습관 트래커입니다. 오늘의 체크리스트와 연속 달성, 2027년 365일 잔디 히트맵, 달성률에 따라 바뀌는 로비 표정 5종, 주간·월간 인증샷 PNG 카드, JSON·CSV 백업까지 오프라인에서 동작합니다.',
      tags: ['설치·가입 없는 HTML 1개', '365일 잔디 히트맵', '로비 표정 5종 · PNG 카드'],
      trial: 'Gumroad 상품 페이지'
    },
    'rovy-wallpaper-pack': {
      kind: '픽셀 배경화면·스티커 · PNG 18종',
      title: '로비 픽셀 배경화면 & 스티커 팩',
      caption: '모바일 9:16 · PC 16:9 6종 + 투명 스티커 12종',
      desc: '모바일 9:16(1080×1920)과 PC 16:9(1920×1080) 고화질 배경화면 6종, 흰 테두리가 있는 투명 PNG 다꾸·굿노트 스티커 12종(512×512)으로 총 18종 PNG를 담았습니다. 1회 결제로 바로 내려받습니다.',
      tags: ['모바일·PC 배경화면 6종', '투명 PNG 스티커 12종', '총 18종 PNG · 1회 결제'],
      trial: 'Gumroad 상품 페이지'
    },
    'rovy-yearend-kit': {
      kind: '연말정산 실전 키트 · 엑셀 3시트 + 오프라인 HTML',
      title: '로비의 연말정산 실전 체크리스트 & 자동계산 엑셀 (2026년 귀속)',
      caption: '1월 증빙서류 12종 체크 · 예상 추가 환급액 자동 계산',
      desc: '2027년 1월 간소화 서류를 챙길 때 바로 쓰는 2026년 귀속 연말정산 실전 키트입니다. 노란 칸 9개만 넣으면 한도·잔여·예상 추가 환급액이 자동 계산되는 엑셀 3시트, 체크할 때마다 로비가 반응하는 오프라인 HTML 체크리스트 22항목, 1월 간소화 누락 증빙 12개 체크표까지 ZIP 하나에 담았습니다.',
      tags: ['자동계산 엑셀 3시트', '오프라인 HTML 체크리스트 22항목', '1월 증빙서류 12개 체크표'],
      trial: 'Gumroad 상품 페이지'
    },
    'rovy-budget-sub-kit': {
      kind: '가계부·구독 점검 키트 · 엑셀 5시트 + 오프라인 HTML',
      title: '2027 로비 가계부·구독 점검 키트',
      caption: '저축률·고정비 비율·연간 구독료 누수 자동 계산 · 차트 4개',
      desc: '노란 칸만 넣으면 저축률·고정비 비율과 "해지하면 1년에 ○○원 절약!"이 자동 계산되는 엑셀 5시트(대시보드 KPI 8개·차트 4개, 500줄 월별 거래장부, 구독료 누수 점검표 30줄, 통장 쪼개기 4버킷·12개월 저축 프로젝션)와 로비가 반응하는 오프라인 HTML 계산기·월간 고정비 체크리스트 12개를 한 ZIP에 담았습니다.',
      tags: ['자동 계산 엑셀 5시트 · 차트 4개', '구독료 누수 점검표 30줄', '오프라인 HTML 계산기 · 체크리스트 12개'],
      trial: 'Gumroad 상품 페이지'
    },
    'rovy-event-ledger-kit': {
      kind: '축의금·경조사 장부 키트 · 엑셀 5시트 + 오프라인 HTML',
      title: '2027 로비 축의금·경조사 장부 키트',
      caption: '이름 하나로 축의금 3초 확인 · 보낼 적정선 자동 참고',
      desc: '이름 하나로 축의금을 3초에 확인하는 자동계산 엑셀 5시트(요약 대시보드·보낸 내역 300줄·받은 내역 200줄·이름별 주고받기 조회·사용 가이드, 수식 2,940개·차트 3개)와 오프라인 HTML 장부(이름 즉시 검색·CSV 내보내기/불러오기·받은 것 대비 보낼 적정선 참고)를 한 ZIP에 담았습니다. 이름을 넣으면 받은 금액·보낸 금액·차이와 보낼 적정선까지 바로 나옵니다.',
      note: '엑셀·HTML 자동 연동 아님 · 편한 쪽 택1',
      tags: ['자동 계산 엑셀 5시트 · 수식 2,940개', '이름별 주고받기 조회 · 적정선 참고', '오프라인 HTML 장부 · CSV 백업'],
      trial: 'Gumroad 상품 페이지'
    },
    'rovy-2027-life-bundle': {
      kind: '생활 키트 3종 번들 · 정가 13,700원 → 9,900원 (28% 할인)',
      title: '2027 로비 생활 키트 3종 번들',
      caption: '연말정산 + 가계부·구독 + 축의금·경조사 장부 · 엑셀 3 + 오프라인 HTML 3 한 ZIP',
      desc: '연말정산 실전 키트(자동계산 엑셀 3시트 + 오프라인 HTML 체크리스트 22항목), 2027 가계부·구독 점검 키트(엑셀 5시트·차트 4개 + HTML 계산기), 축의금·경조사 장부 키트(엑셀 5시트·수식 2,940개 + HTML 장부)를 한 ZIP에 담았습니다. 9,900원 · $8 (정가 13,700원 · 28% 할인). 각 키트별로 엑셀과 HTML은 자동 연동되지 않으니 편한 쪽 하나를 택해 쓰면 됩니다.',
      note: '자동 연동 아님 · 각 키트별 엑셀/HTML 중 편한 쪽 택1',
      tags: ['3종 번들 · 엑셀 3 + 오프라인 HTML 3', '28% 할인 · 9,900원 / $8', '설치·로그인 없는 한 ZIP'],
      trial: '크티 상품 페이지'
    }
  },
  en: {
    skip: 'Skip to main content', brand: 'Jinrov Workshop', language: 'Language', currency: 'Checkout currency',
    heroLine1: 'Too tedious to repeat. Too iffy to trust.', heroLine2: 'So I made it myself.',
    heroBody: 'If a task keeps taking extra steps, or a result just feels off, I try building something and show what actually changed.',
    aiNotesTitle: 'AI practice notes (Korean)', aiNotesMeta: 'Try a question and check the answer against the source.',
    jellyCalcTitle: 'Jelly Price Calculator', jellyCalcMeta: 'Compare totals with shipping and prices per 100 g. Free tool in Korean.',
    playTitle: 'Rovy’s Free Playground',
    playBody: 'No install, no sign-up, 10 seconds. Save the result card as an image and show your friends. (Tools are in Korean.)',
    topOfferKicker: 'Pick for this season · January year-end tax',
    topOfferTitle: 'January year-end tax document check kit (2026)',
    topOfferDesc: 'The 12 documents and where to get them before the simplified service opens Jan 15, plus an auto-calculating Excel and offline checklist in one ZIP. Try the free calculator first for an estimate of your tax credit and saving. (Kit and calculator are in Korean.)',
    topOfferCta: 'View the kit on Kmong · from ₩5,000 ↗',
    topOfferCalc: 'Open the free tax-saving calculator →',
    topOfferAlt: 'New Year routine & habit tracker · from ₩5,000 ↗',
    topOfferNote: 'Excel and HTML do not auto-sync — pick whichever you prefer. The kit checks out on Kmong with card payment.',
    playHourlyKind: 'Hourly wage roast',
    playHourlyName: 'My Real Hourly Wage, Roasted',
    playHourlyDesc: 'Add overtime and commute, then see what your hour is really worth: multiple of the 2026 minimum wage, coffee and chicken conversions, Rovy’s 6-tier roast, and a PNG result card.',
    playFortuneKind: 'Fortune of the day',
    playFortuneName: 'Rovy’s Daily Roast Fortune',
    playFortuneDesc: 'Pick a nickname, birthday and today’s mood for a one-line roast, wealth / work / social scores, a type to avoid, a lucky item, and your odds of getting rich.',
    playYearendKind: 'Year-end tax simplified-document check (Jan 2027)',
    playYearendName: 'Rovy’s Year-End Tax Simplified-Service Document Check',
    playYearendDesc: 'Opens Jan 15 (scheduled). Lists 12 documents the simplified service often misses, and turns gross salary, pension savings · IRP, card spending, rent and hometown donation into an estimated 2026 tax saving, 3 saving points, Rovy’s tax-roast grade and a PNG result card. (Tool is in Korean)',
    playSubleakKind: 'Subscription leak detector',
    playSubleakName: 'Rovy’s Subscription Leak Detector',
    playSubleakDesc: 'Pick subscriptions like Netflix, YouTube Premium, Melon, ChatGPT or Coupang Wow and tap how often you use each. See your monthly total, the money leaking each year, chicken and flight-ticket conversions, detective Rovy’s roast grade, today’s top 3 to cancel, and a PNG result card.',
    playMatchKind: 'AI taste match',
    playMatchName: 'Rovy’s AI Taste Match',
    playMatchDesc: 'ChatGPT, Naver AI, Claude, Gemini and more disagree on the same question. Pick your favorite in 8 quick questions to see which AI matches your taste, where your picks agree, what sources each AI cites, and a PNG result card. (Tool is in Korean · data week 2026-52 · Source: GenRank.com)',
    playMeetingKind: 'Meeting cost calculator',
    playMeetingName: 'Rovy’s Meeting Cost Calculator',
    playMeetingDesc: 'Enter attendees, hourly rates and meeting length to see what the meeting is burning: total cost, cost per second, coffee / chicken / rent conversions, Rovy’s roast grade, 3 tips to shorten meetings, and a PNG result card. (Tool is in Korean)',
    playCardKind: 'Credit card benefit calculator',
    playCardName: 'First Card P&L Calculator',
    playCardDesc: 'The night before your first credit card: put in your monthly spending and see the year’s net benefit (benefits − annual fee) for 8 cards from GenRank week 2026-52 under each card’s official terms, and which card wins on your spending. (Tool is in Korean · Source: GenRank.com)',
    playGo: 'Try it →',
    heroCta: 'Start in Rovy’s playground', notesTitle: 'What got in the way',
    logsTitle: 'Maker logs · Build notes',
    logsBody: 'Honest notes on what I built, what broke, and how I fixed it. Velog «Wudangtangtang dev log» 3/3 · 3 Dev.to posts · Naver Blog.',
    logVelogTitle: 'I built my own year-end tax & subscription calculators — then the Add button ran away on a 360px phone',
    logVelogMeta: 'Velog · Korean · Wudangtangtang dev log 1/3 · the 360px bug, the fix code, and the 1,281-formula check',
    logVelog2Title: 'I built an auto-calculating Excel file in Python, and Excel Online wiped every chart the moment I opened it',
    logVelog2Meta: 'Velog · Korean · Wudangtangtang dev log 2/3 · openpyxl chart fixes and Excel Online re-checks',
    logVelog3Title: 'I shipped two free year-end tax & subscription calculators — then found closing the browser wipes your inputs',
    logVelog3Meta: 'Velog · Korean · Wudangtangtang dev log 3/3 · how the two free calculators and three Excel + HTML kits were built',
    logDevtoTitle: 'I got tired of forgetting launch checks, so I built a zero-network HTML + Python tool (and broke my own linter count)',
    logDevtoMeta: 'Dev.to · English · How I built Launch OS (zero-network HTML + Python)',
    logDevto2Title: 'Excel Online wiped every chart in my openpyxl workbook — the culprit was two hex characters',
    logDevto2Meta: 'Dev.to · English · The Excel Online chart wipe (openpyxl)',
    logDevto3Title: 'I shipped two free no-server calculators, then realized closing the tab wipes your inputs',
    logDevto3Meta: 'Dev.to · English · Two free calculators + the 2027 3-kit bundle build log',
    logNaverTitle: 'Year-end tax, budget and gift ledgers for 2027 — free web tools plus Excel & HTML kit notes (Korean)',
    logNaverMeta: 'Naver Blog · Korean · first search post (comments · 2 neighbor requests · 1 like)',
    toolsTitle: 'Things I made · Rovy Store', toolsBody: 'Six Rovy releases. Open a preview to take a closer look.',
    archiveTitle: 'More work · Archive', archiveBody: 'RuleMint · OrderDesk · Launch OS — practical and developer tools',
    contactTitle: 'What do you hate doing twice?',
    contactBody: 'Tell me which bit is a pain. If one of the tools gives you trouble, let me know here too.',
    downloadResources: 'Downloads', customWork: 'Custom work',
    kmongWork: 'Custom work (Kmong)',
    kmongExcelMatch: 'Excel SKU-code matching & error-row cleanup',
    kmongExcelWebtool: 'Excel automation & no-install web tools',
    kmongShortform: 'AI-narrated Shorts · Reels production',
    scaleLog: "Weighbridge daily log and ledger spreadsheet", skuService: "Excel SKU-matching service",
    ebook: "AI-written product pages: 7 checks before launch",
    ebookLatpeed: 'Buy the e-book on Latpeed', ebookGumroad: 'Buy the e-book on Gumroad',
    ebookLanguage: 'The e-book is written in Korean.', ebookGumroadCurrency: 'Check the currency shown at Gumroad checkout.',
    ebookEnglish: 'English PDF · AI product page checklist', ebookEnglishAria: 'View the English e-book on Gumroad',
    chat: 'Talk on Kakao', footer: 'Things that started with an annoyance',
    purchase: 'Purchase options', code: 'GitHub', project: 'Project page', krwNotice: 'Checkout for this product is in KRW.',
    previewOpen: 'enlarge preview', previewClose: 'Close', priceFrom: 'from {price}',
    usdNotice: 'The Gumroad option is charged in USD; the Kmong Korean edition is ₩49,000 in KRW.',
    'launch-os': {
      kind: 'Launch toolkit · Offline + Claude Code',
      title: 'Launch OS',
      caption: 'Pre-launch check for solo sellers',
      desc: 'Type a price to see the Gumroad fee, what you keep, and the Korea payout threshold. Audit the files you ship, lint risky claims, and keep a 24-item checklist, 7-day plan, and listing drafts — offline.',
      tags: ['Offline dashboard', 'Claude Code skills included'],
      trial: 'View on Gumroad'
    },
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
    },
    'rovy-2027-routine': {
      kind: 'Habit tracker · Single offline HTML',
      title: 'Rovy’s 2027 New Year Routine & Habit Tracker',
      caption: '365-day grass heatmap · proof cards',
      desc: 'A 2027 routine and habit tracker that opens from a single HTML file — no install, no sign-up. Daily checklist and streaks, a 365-day grass heatmap, 5 reactive Rovy poses, weekly and monthly PNG proof cards, and JSON/CSV backups, all offline in your browser.',
      tags: ['Single HTML, no sign-up', '365-day grass heatmap', '5 Rovy poses · PNG cards'],
      trial: 'View on Gumroad'
    },
    'rovy-wallpaper-pack': {
      kind: 'Pixel wallpapers & stickers · 18 PNGs',
      title: 'Rovy Pixel Wallpaper & Sticker Pack',
      caption: '6 mobile 9:16 & desktop 16:9 + 12 transparent stickers',
      desc: '18 PNG files in one ZIP: 6 high-resolution wallpapers (3 mobile 9:16 at 1080×1920, 3 desktop 16:9 at 1920×1080) and 12 transparent 512×512 stickers with white die-cut borders. One-time purchase, instant download.',
      tags: ['6 wallpapers · mobile & desktop', '12 transparent PNG stickers', '18 PNGs · one-time purchase'],
      trial: 'View on Gumroad'
    },
    'rovy-yearend-kit': {
      kind: 'Year-end tax kit · 3-sheet Excel + offline HTML',
      title: 'Rovy’s Year-End Tax Practical Checklist & Auto-Calculator Excel (2026)',
      caption: 'January proof docs · auto refund estimate',
      desc: 'A 2026 year-end tax kit to use while gathering January simplified-service documents. A 3-sheet Excel auto-calculator (enter 9 yellow cells for limits, remaining room, and expected extra refund), a 22-item offline HTML checklist where Rovy reacts to every check, and a 12-item sheet of documents the January simplified service often misses — all in one ZIP.',
      tags: ['3-sheet auto-calculator Excel', '22-item offline HTML checklist', '12 January proof documents'],
      trial: 'View on Gumroad'
    },
    'rovy-budget-sub-kit': {
      kind: 'Budget & subscription kit · 5-sheet Excel + offline HTML',
      title: 'Rovy’s 2027 Budget & Subscription Leak-Check Kit',
      caption: 'Saving rate · fixed-cost ratio · yearly subscription leak, auto-calculated',
      desc: 'Enter the yellow cells and the 5-sheet Excel works it out for you: a dashboard with 8 KPIs and 4 charts, a 500-row monthly ledger, a 30-row subscription leak sheet, and a 4-bucket account split with a 12-month savings projection — saving rate, fixed-cost ratio, and how much cancelling a subscription saves in a year. Plus a single-file offline HTML calculator and a 12-item monthly checklist that reacts as you check. All in one ZIP.',
      tags: ['5-sheet auto Excel · 4 charts', '30-row subscription leak sheet', 'Offline HTML calculator · 12-item checklist'],
      trial: 'View on Gumroad'
    },
    'rovy-event-ledger-kit': {
      kind: 'Wedding & funeral ledger kit · 5-sheet Excel + offline HTML',
      title: 'Rovy’s 2027 Wedding & Funeral Gift Ledger Kit',
      caption: 'Look up a name in 3 seconds · suggested amount to give',
      desc: 'One ZIP: a 5-sheet auto-calculating Excel (summary dashboard, 300 sent rows, 200 received rows, a name-by-name lookup sheet, and a guide; 2,940 formulas and 3 charts) plus a single-file offline HTML ledger with instant name search, CSV export/import, and a suggested-amount reference — type a name to see what you received, what you gave, the difference, and how much would be a good amount to give back.',
      note: 'Excel and HTML do not auto-sync — pick whichever you prefer (CSV transfer).',
      tags: ['5-sheet auto Excel · 2,940 formulas', 'Name lookup · suggested amount', 'Offline HTML ledger · CSV backup'],
      trial: 'View on Gumroad'
    },
    'rovy-2027-life-bundle': {
      kind: '3-kit life bundle · ₩13,700 → ₩9,900 (28% off)',
      title: 'Rovy’s 2027 Life Kit Bundle (3 Kits)',
      caption: 'Year-end tax + budget & subscription + wedding gift ledger · 3 Excel + 3 offline HTML in one ZIP',
      desc: 'One ZIP with three offline kits: the Year-End Tax kit (3-sheet auto Excel + 22-item offline HTML checklist), the 2027 Budget & Subscription Leak-Check kit (5-sheet Excel with 4 charts + HTML calculator), and the Wedding & Funeral Gift Ledger kit (5-sheet Excel with 2,940 formulas + HTML ledger). ₩9,900 · $8 (regular ₩13,700, 28% off). Within each kit, Excel and HTML do not auto-sync — pick whichever you prefer.',
      note: 'Not auto-synced — for each kit, pick either Excel or HTML, whichever you prefer.',
      tags: ['3 kits · 3 Excel + 3 offline HTML', '28% off · ₩9,900 / $8', 'One ZIP · no install, no login'],
      trial: 'View on CTEE'
    }
  }
};

const CHECKOUT_TEXT = {
  en: {
    'Pro ₩49,000 (크티)': 'Pro ₩49,000 (CTEE)',
    'Team ₩149,000 (크티)': 'Team ₩149,000 (CTEE)',
    '스탠다드 1PC ₩99,000 (크티)': 'Standard 1PC ₩99,000 (CTEE)',
    '크티 ₩3,900': 'CTEE ₩3,900',
    '크티 ₩2,900': 'CTEE ₩2,900',
    '크티 ₩4,900': 'CTEE ₩4,900',
    '래피드 ₩4,900': 'Latpeed ₩4,900',
    '크티 ₩9,900': 'CTEE ₩9,900',
    '래피드 ₩9,900': 'Latpeed ₩9,900',
    '크몽 ₩5,000~': 'Kmong ₩5,000~',
    '크몽 ₩5,000': 'Kmong ₩5,000',
    '크몽 한글판 ₩49,000': 'Kmong Korean edition ₩49,000',
  },
  ko: {
    'Team 15 Seats ($129)': 'Team 15석 ($129)',
    'Standard 1PC ₩99,000 (CTEE)': '스탠다드 1PC ₩99,000 (크티)',
  }
};

const lang = navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'ko';
const state = { lang, currency: lang === 'ko' ? 'krw' : 'usd', currencyTouched: false };
const grid = document.getElementById('productsGrid');
const archiveGrid = document.getElementById('archiveGrid');
const langBtns = { ko: document.getElementById('langKoBtn'), en: document.getElementById('langEnBtn') };
const currencyBtns = { krw: document.getElementById('currKrwBtn'), usd: document.getElementById('currUsdBtn') };
const previewDialog = document.getElementById('previewDialog');
const previewDialogTitle = document.getElementById('previewDialogTitle');
const previewDialogImage = document.getElementById('previewDialogImage');
const previewDialogClose = document.getElementById('previewDialogClose');

function el(tag, className = '', text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function addUtm(url, source, medium, campaign) {
  try {
    const u = new URL(url);
    u.searchParams.set('utm_source', source);
    u.searchParams.set('utm_medium', medium);
    u.searchParams.set('utm_campaign', campaign);
    return u.toString();
  } catch (_) {
    return url;
  }
}

function shopKey(url) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    if (host.includes('gumroad')) return 'gumroad';
    if (host.includes('ctee')) return 'ctee';
    if (host.includes('latpeed')) return 'latpeed';
    if (host.includes('polar')) return 'polar';
    if (host.includes('kmong')) return 'kmong';
    return host.split('.')[0] || 'link';
  } catch (_) {
    return 'link';
  }
}

function externalLink(href, className, text, arrow = '↗', clickSlug = '') {
  const a = el('a', className);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  if (clickSlug) a.dataset.goatcounterClick = clickSlug;
  a.append(el('span', '', text));
  if (arrow) {
    const glyph = el('span', 'arrow', arrow);
    glyph.setAttribute('aria-hidden', 'true');
    a.append(glyph);
  }
  return a;
}

function openPreview(product) {
  const copy = I18N[state.lang][product.id];
  previewDialogTitle.textContent = copy.title;
  previewDialogImage.src = product.preview.src;
  previewDialogImage.alt = product.preview.alt[state.lang];
  if (typeof previewDialog.showModal === 'function') {
    if (!previewDialog.open) previewDialog.showModal();
  } else {
    previewDialog.setAttribute('open', '');
  }
}

function closePreview() {
  if (typeof previewDialog.close === 'function') previewDialog.close();
  else previewDialog.removeAttribute('open');
}

previewDialogClose.addEventListener('click', closePreview);
previewDialog.addEventListener('click', event => {
  if (event.target === previewDialog) closePreview();
});

function renderProducts() {
  const dict = I18N[state.lang];
  const openProducts = new Set(
    [...grid.querySelectorAll('details[open]'), ...archiveGrid.querySelectorAll('details[open]')]
      .map(node => node.dataset.product)
  );
  const next = document.createDocumentFragment();
  const nextArchive = document.createDocumentFragment();
  for (const product of PRODUCTS) {
    const copy = dict[product.id];
    if (!copy) continue;
    const archive = product.group === 'archive';
    const groupSlug = archive ? 'archive' : 'store';
    const card = el('article', archive ? 'product product--archive' : 'product');
    card.setAttribute('aria-labelledby', 'product-' + product.id);

    const top = el('div', 'product-meta');
    top.append(el('span', 'product-num', product.num), el('span', 'product-kind', copy.kind));
    const title = el('h3', 'product-title', copy.title);
    title.id = 'product-' + product.id;
    const caption = el('p', 'product-caption', copy.caption);
    if (product.id === 'orderdesk') caption.lang = state.lang === 'en' ? 'ko' : 'en';

    const tags = el('ul', 'product-tags');
    for (const label of copy.tags) tags.append(el('li', '', label));
    const intro = el('div', 'product-intro');
    intro.append(top, title, caption);
    if (product.preview) {
      const figure = el('figure', 'product-preview');
      const trigger = el('button', 'preview-button');
      trigger.type = 'button';
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-label', copy.title + ' ' + dict.previewOpen);
      const img = document.createElement('img');
      img.src = product.preview.src;
      img.alt = product.preview.alt[state.lang];
      img.width = product.preview.width;
      img.height = product.preview.height;
      img.loading = 'lazy';
      img.decoding = 'async';
      trigger.append(img);
      trigger.addEventListener('click', () => openPreview(product));
      figure.append(trigger);
      intro.append(figure);
    }
    const body = el('div', 'product-body');
    body.append(el('p', 'product-description', copy.desc), tags);
    if (copy.note) body.append(el('p', 'product-note', copy.note));
    card.append(intro, body);

    const action = el('div', 'product-actions');
    // Store kits: the first button is the primary checkout for the current language/currency
    // (ko + KRW -> CTEE in won, not Gumroad in USD). Archive keeps its free-trial button.
    const checkoutList = product.checkout[state.currency] || [];
    const paid = archive ? null : (checkoutList.find(item => item.primary) || checkoutList[0]);
    const mainHref = paid
      ? (paid.keepUrl ? paid.url : addUtm(paid.url, 'hub_store', 'card_main', product.id))
      : addUtm(product.liveUrl, 'hub_store', archive ? 'archive_card' : 'card_view', product.id);
    const mainLabel = paid
      ? (state.lang === 'ko' ? '바로 받기 · ' : 'Buy · ') + (CHECKOUT_TEXT[state.lang][paid.label] || paid.label)
      : copy.trial;
    action.append(externalLink(mainHref, 'quiet-link trial-link', mainLabel, '↗', groupSlug + '/' + product.id + '/view'));
    if (product.repoUrl) action.append(externalLink(product.repoUrl, 'quiet-link', product.id === 'orderdesk' ? dict.project : dict.code, '↗', 'archive/' + product.id + '/code'));
    body.append(action);

    const optionItems = checkoutList.filter(item => item !== paid);
    if (optionItems.length) {
      const options = el('details', 'purchase');
      options.dataset.product = product.id;
      options.open = openProducts.has(product.id);
      const summary = el('summary', 'purchase-summary');
      const summaryLabel = el('span', 'purchase-label');
      summaryLabel.append(el('span', '', dict.purchase + ' · '));
      const summaryPrice = product.summaryPrice[state.currency];
      summaryLabel.append(el('span', 'purchase-price', summaryPrice.from ? dict.priceFrom.replace('{price}', summaryPrice.amount) : summaryPrice.amount));
      summary.append(summaryLabel);
      const plus = el('span', 'summary-icon');
      plus.setAttribute('aria-hidden', 'true');
      summary.append(plus);
      options.append(summary);
      if (product.id === 'orderdesk' && state.currency === 'usd') options.append(el('p', 'currency-note', dict.krwNotice));
      if (product.id === 'launch-os') options.append(el('p', 'currency-note', dict.usdNotice));
      const list = el('ul', 'purchase-list');
      for (const item of optionItems) {
        const li = el('li');
        // keepUrl items (Kmong self-marketing links) must be used raw: the 307 redirect drops any query.
        const href = item.keepUrl ? item.url : addUtm(item.url, 'hub_store', 'purchase_option', product.id);
        const slug = item.click || (groupSlug + '/' + product.id + '/' + shopKey(item.url));
        li.append(externalLink(href, 'purchase-link', CHECKOUT_TEXT[state.lang][item.label] || item.label, '↗', slug));
        if (item.note) li.append(el('p', 'purchase-option-note', item.note[state.lang] || item.note.ko));
        list.append(li);
      }
      options.append(list);
      body.append(options);
    }
    if (archive) nextArchive.append(card);
    else next.append(card);
  }
  grid.replaceChildren(next);
  archiveGrid.replaceChildren(nextArchive);
  // Re-bind data-goatcounter-click on links rendered after count.js first ran.
  if (window.goatcounter && typeof window.goatcounter.bind_events === 'function') {
    window.goatcounter.bind_events();
  }
}

function update() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.title = state.lang === 'ko'
    ? '진로브 작업실 | 귀찮아서, 못 믿겠어서, 걍 내가 만듦.'
    : 'Jinrov Workshop | So I made it myself.';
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
