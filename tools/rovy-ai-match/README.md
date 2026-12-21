# 로비의 AI 취향 궁합 테스트 (`rovy-ai-match`)

**같은 질문에 AI 6곳이 서로 다른 1픽을 낼 때, 내 취향과 가장 붙는 AI가 누군지 8문제(30초)로 찾아주는 무료 웹툴입니다.** 로그인·서버·개인정보 수집 없이 정적 파일만으로 동작하며, 결과 카드를 PNG로 저장하거나 링크를 복사해 친구와 비교할 수 있습니다.

- 라이브: https://jinrov41-spec.github.io/tools/rovy-ai-match/
- 측정 주: **2026-52** (2026-12-20 측정) · 방법론 v7.2
- 데이터 출처: **GenRank.com API v2** (`language=ko`) · **출처: GenRank.com** · **품질/판매 순위 아님**

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 홈 · 8문항 퀴즈 · 결과 화면 |
| `styles.css` | 로비 브랜드 테마(크림 `#F6F1E7`·페이퍼 `#FFFDF7`·머스타드 `#E5A93B`·테라코타 `#B3402A`·잉크 `#1C1B18`), 모바일 우선 반응형(360/390px) |
| `app.js` | 일치율 계산, URL 해시 공유, localStorage 재계산, Canvas 1080×1350 카드 |
| `data.json` | GenRank API v2 정적 스냅샷 (키 없음, 브라우저는 이 파일만 읽음) |
| `og.png` | 허브 썸네일 · OG 이미지 (1080×1350) |
| `scripts/fetch_snapshot.py` | 주간 스냅샷 갱신 스크립트 (Python 3 표준 라이브러리만 사용) |

## 데이터 갱신

```bash
cd tools/rovy-ai-match
GENRANK_API_KEY=... python3 scripts/fetch_snapshot.py
```

- 키는 환경변수에서만 읽으며 코드·`data.json`·캐시에 기록하지 않습니다.
- `/runs?language=ko` → `/models?language=ko` → 8개 카테고리 각각
  `/categories/{key}/rankings?limit=4`, `/matrix?limit=10`, `/citations?limit=30&urls=0`, `/questions?limit=8`
  호출로 **주 34건**입니다. 요청 간 2.1초 간격, ETag(`If-None-Match`) 캐시(`scripts/.cache/`, 커밋 제외), 429 `Retry-After`·5xx 재시도 포함.
- 일요일(KST)은 API 일·분 한도가 기본으로 돌아가므로 **월요일에 갱신**하는 것을 권장합니다.
- 스냅샷은 `weekStart`, `weekLabel`, `methodologyVersion`, `generatedAt`을 함께 저장합니다.

## 화면과 계산 규칙

- 8개 카테고리(2026-52): 외식 프랜차이즈 · 영상 스트리밍 앱 · 은행 및 뱅킹 · 신용카드 · 스터디카페 및 독서실 · 이커머스 플랫폼 · 웹사이트 빌더 · 관광 명소. 선택지는 각 카테고리 GenRank 상위 1~4위입니다.
- **AI별 1픽**: 그 카테고리 4개 선택지 안에서 `/matrix`의 4주 언급 수(`mentions`)가 가장 많은 브랜드. 동률이면 전체 순위가 높은 쪽, 4곳 모두 0이면 "답 없음"으로 그 AI의 일치율 계산에서 제외합니다.
- **일치율**: 내가 응답(선택)한 문항 중 그 AI의 1픽이 내 선택과 같은 비율. "취향 없음"으로 넘긴 문항은 모든 AI 계산에서 제외합니다.
- **출처 성향**: 8개 카테고리 `/categories/{key}/citations`의 `types[].by_model`, `domains[].by_model`을 합쳐 각 AI의 인용 답변 대비 최다 출처 유형과 상위 인용 도메인 2개를 표시합니다.
- **순위 변동**: `/categories/{key}/rankings`의 `rank`와 `previous_rank`를 비교합니다.
- **공유**: 답안은 URL 해시 `#s=v1-01203102`(8자리, 0~3 또는 `x`)에만 들어갑니다. 서버 저장·쿠키·추적 없음. 공유 링크를 열면 그 결과를 보여주고, 내 답안이 저장돼 있으면 선택 일치 수를 비교해 줍니다.
- **재방문**: localStorage에 답안과 당시 AI 1픽을 저장합니다. 다음 주 데이터가 올라온 뒤 다시 열면 새 데이터로 자동 재계산하고 "지난주와 1픽이 달라진 문제"를 알려줍니다.

## 오류·빈 상태

- `data.json` 요청 실패·8초 타임아웃 → 오류 카드와 "다시 불러오기".
- 카테고리 집계 누락 → 해당 문항을 "건너뛰기"로 대체.
- 8문항 모두 "취향 없음" → 별도 빈 결과 안내.
- AI가 답하지 않은 문항 → 칩에 "이 문제엔 답 없음"으로 표시하고 계산에서 제외.

## 출처

- 데이터: GenRank.com API v2 (https://www.genrank.com/api/v2/docs.md) · **Source: GenRank.com**
- GenRank 점수는 AI 6곳이 브랜드를 얼마나 자주·앞서 언급했는지의 집계이며, 브랜드의 품질·판매 순위가 아닙니다. AI 추천은 매주 바뀝니다.
