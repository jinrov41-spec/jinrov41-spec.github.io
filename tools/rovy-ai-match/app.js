(() => {
  'use strict';

  const STORAGE_KEY = 'rovyAiMatch_v2';
  // v1 공유 링크는 옛 문항 순서로 저장돼 있었다. 현재 순서로 옮겨 읽기 위한 매핑.
  const LEGACY_V1_ORDER = [
    'services-restaurant-brands',
    'software-entertainment-videostreaming',
    'services-financial-banks',
    'services-financial-creditcards',
    'places-study-cafes',
    'software-ecommerce-platforms',
    'software-ecommerce-sitebuilders',
    'places-travel-attractions'
  ];
  const DATA_URL = './data.json';
  const SAns = '"Pretendard","Apple SD Gothic Neo","Malgun Gothic","Noto Sans CJK KR","Noto Sans KR",system-ui,sans-serif';

  const SHORT_COLORS = {
    'ChatGPT': '#10A37F',
    '네이버 AI 브리핑': '#00C471',
    'Claude': '#E0794F',
    'Gemini': '#5B8DEF',
    '구글 AI 개요': '#F2B705',
    '네이버 AI탭': '#00A6C0'
  };
  const MODEL_COLORS = {
    'openai/gpt-6-luna': '#10A37F',
    'serpapi/naver-ai-overview': '#00C471',
    'anthropic/claude-haiku-5.5': '#E0794F',
    'google/gemini-3.5-flash-lite': '#5B8DEF',
    'serpapi/google-ai-overview': '#F2B705',
    'serpapi/naver-ai-mode': '#00A6C0'
  };
  const PALETTE = ['#7E5406', '#B3402A', '#E5A93B', '#6A6254', '#7A6A4F', '#C77C2E'];
  const TYPE_LABELS = {
    portal: '포털·블로그',
    social: '소셜',
    community: '커뮤니티',
    directory: '예약·디렉터리',
    shopping: '쇼핑',
    media: '언론·미디어',
    reference: '백과·참고',
    public: '공공기관',
    other: '기타 사이트'
  };
  const PERSONA = {
    'openai/gpt-6-luna': '제일 먼저 떠오르는 무난한 1픽을 집는 안전빵 대장. 고민 길어지면 일단 ChatGPT부터 연다냥.',
    'serpapi/naver-ai-overview': '동네 후기와 블로그까지 훑어서 고르는 실속파. 검색창에 네이버부터 치는 타입이다냥.',
    'anthropic/claude-haiku-5.5': '이유와 근거를 꼬박꼬박 따져보는 신중파. 누가 좋다고 해도 한 번 더 확인한다냥.',
    'google/gemini-3.5-flash-lite': '영상이랑 커뮤니티 반응을 귀신같이 캐는 트렌드 탐험가. 숏폼으로 세상 돌아가는 걸 안다냥.',
    'serpapi/google-ai-overview': '검색 결과 맨 위에서 답을 찾는 깔끔한 정리파. 출처부터 눈으로 확인한다냥.',
    'serpapi/naver-ai-mode': '네이버 안에서 다 끝내는 동네 실속파. 플레이스 평점부터 보고 움직인다냥.'
  };

  const VIEW_IDS = { loading: 'loadingView', error: 'errorView', home: 'view-home', quiz: 'view-quiz', result: 'view-result' };

  const state = {
    data: null,
    view: 'loading',
    answers: [],
    current: 0,
    locked: false,
    shared: false,
    rovy: null,
    lastResult: null,
    shareFile: null,
    toastTimer: 0
  };

  const $ = (id) => document.getElementById(id);

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function modelColorFor(model) {
    if (!model) return PALETTE[0];
    if (MODEL_COLORS[model.id]) return MODEL_COLORS[model.id];
    if (SHORT_COLORS[model.short]) return SHORT_COLORS[model.short];
    let h = 0;
    for (const ch of String(model.id || model.short || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return PALETTE[h % PALETTE.length];
  }

  function focusQuiet(el) {
    if (!el || typeof el.focus !== 'function') return;
    try { el.focus({ preventScroll: true }); } catch (_) { try { el.focus(); } catch (__) {} }
  }

  function toast(message) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('show');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => el.classList.remove('show'), 3000);
  }

  function showView(name) {
    state.view = name;
    Object.entries(VIEW_IDS).forEach(([key, id]) => {
      const el = $(id);
      if (el) el.hidden = key !== name;
    });
    if (name !== 'quiz') {
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (_) { window.scrollTo(0, 0); }
    }
  }

  /* ---------- Data helpers ---------- */

  function modelPick(q, modelId) {
    let best = null;
    for (const opt of q.options || []) {
      const cell = opt.cells && opt.cells[modelId];
      const mentions = Number(cell && cell.mentions) || 0;
      if (mentions <= 0) continue;
      const rank = opt.rank == null ? 999 : opt.rank;
      if (!best || mentions > best.mentions || (mentions === best.mentions && rank < best.rank)) {
        best = { mentions, rank, id: opt.id };
      }
    }
    return best ? best.id : null;
  }

  function optionById(q, id) {
    return (q.options || []).find((o) => o.id === id) || null;
  }

  function normalizeAnswers(arr) {
    const qs = state.data ? state.data.questions : [];
    return qs.map((q, i) => {
      const a = arr ? arr[i] : null;
      const max = (q.options || []).length;
      if (typeof a === 'number' && Number.isInteger(a) && a >= 0 && a < max) return a;
      return 'x';
    });
  }

  function encodeAnswers(answers) {
    return 'v2-' + normalizeAnswers(answers).map((a) => (a === 'x' ? 'x' : String(a))).join('');
  }

  function decodeChars(chars, qs) {
    if (chars.length !== qs.length) return null;
    const out = [];
    for (let i = 0; i < qs.length; i++) {
      const ch = chars[i];
      if (ch === 'x') { out.push('x'); continue; }
      const n = Number(ch);
      if (!(n >= 0 && n < (qs[i].options || []).length)) return null;
      out.push(n);
    }
    return out;
  }

  function decodeAnswers(code) {
    if (!state.data) return null;
    const m = /^(v1|v2)-([0-3x]+)$/.exec(String(code || ''));
    if (!m) return null;
    const qs = state.data.questions;
    if (m[1] === 'v2') return decodeChars(m[2], qs);
    // v1: 옛 문항 순서 → 현재 순서로 재배열. 매핑이 없으면 현재 순서로 간주한다.
    const chars = m[2];
    if (chars.length !== qs.length) return null;
    const legacyChars = qs.map((q, i) => {
      const li = LEGACY_V1_ORDER.indexOf(q.categoryKey);
      return li >= 0 ? chars[li] : chars[i];
    });
    return decodeChars(legacyChars, qs);
  }

  function arraysEqual(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((v, i) => v === b[i]);
  }

  function readStored() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || !Array.isArray(obj.answers)) return null;
      if (!state.data || obj.answers.length !== state.data.questions.length) return null;
      obj.answers = normalizeAnswers(obj.answers);
      return obj;
    } catch (_) {
      return null;
    }
  }

  function writeStored(answers) {
    try {
      const pickDigest = {};
      for (const m of state.data.models) {
        pickDigest[m.id] = state.data.questions.map((q) => modelPick(q, m.id));
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: 1,
        weekStart: state.data.weekStart,
        weekLabel: state.data.weekLabel,
        answers: normalizeAnswers(answers),
        pickDigest,
        savedAt: new Date().toISOString()
      }));
    } catch (_) { /* private mode / storage disabled: the test still works */ }
  }

  function changedPicks(stored) {
    const names = [];
    if (!stored || !stored.pickDigest) return { count: 0, names };
    state.data.questions.forEach((q, i) => {
      let changed = false;
      for (const m of state.data.models) {
        const oldArr = stored.pickDigest[m.id];
        if (!Array.isArray(oldArr)) continue;
        const oldPick = oldArr[i] == null ? null : oldArr[i];
        const nowPick = modelPick(q, m.id);
        if (oldPick !== nowPick) { changed = true; break; }
      }
      if (changed) names.push(q.categoryName);
    });
    return { count: names.length, names };
  }

  /* ---------- Scoring ---------- */

  function computeResult(answers, data) {
    const qs = data.questions;
    const models = data.models;
    const norm = normalizeAnswers(answers);
    let answeredCount = 0;
    norm.forEach((a) => { if (typeof a === 'number') answeredCount++; });

    const perModel = models.map((model) => {
      let match = 0;
      let denom = 0;
      const details = qs.map((q, i) => {
        const choice = norm[i];
        if (typeof choice !== 'number') return { i, q, choice: null, pick: null, state: 'skip' };
        const pick = modelPick(q, model.id);
        if (pick == null) return { i, q, choice, pick: null, state: 'na' };
        denom++;
        const chosenOpt = q.options[choice];
        const agree = !!(chosenOpt && pick === chosenOpt.id);
        if (agree) match++;
        return { i, q, choice, pick, agree, state: agree ? 'agree' : 'disagree' };
      });
      return { model, match, denom, rate: denom ? Math.round((match / denom) * 100) : null, details };
    });

    const sorted = [...perModel].sort((a, b) => {
      const ar = a.rate == null ? -1 : a.rate;
      const br = b.rate == null ? -1 : b.rate;
      if (br !== ar) return br - ar;
      if (b.match !== a.match) return b.match - a.match;
      return (b.model.weight || 0) - (a.model.weight || 0);
    });
    const top = sorted[0] || null;
    const topRate = top && top.rate != null ? top.rate : null;
    const tiedTop = top && top.rate != null ? sorted.filter((p) => p.rate === top.rate) : [];
    const rankable = perModel.filter((p) => p.denom > 0 && p.rate != null);
    const worst = rankable.length
      ? [...rankable].sort((a, b) => (a.rate - b.rate) || ((a.model.weight || 0) - (b.model.weight || 0)))[0]
      : null;

    return { norm, perModel, sorted, top, topRate, tiedTop, worst, answeredCount };
  }

  function headlinePlain(res) {
    if (!res.top || res.top.rate == null) return '이번 주 답 없음파!';
    if (res.topRate === 0) return '어느 AI도 못 맞힌 이단아파!';
    return res.top.model.short + '파!';
  }

  function titleHtml(res) {
    if (!res.top || res.top.rate == null) return '나는 <span class="hl">이번 주 답 없음파!</span>';
    if (res.topRate === 0) return '나는 <span class="hl hl-pink">어느 AI도 못 맞힌 이단아파!</span>';
    return `나는 <span class="hl">${esc(res.top.model.short)}파!</span>`;
  }

  function rateLine(res) {
    const top = res.top;
    const totalQ = state.data.questions.length;
    const skipped = totalQ - res.answeredCount;
    if (!top || top.rate == null) return '이번 주엔 비교할 수 있는 응답이 없었다.';
    let text = `${top.denom}문제 중 ${top.match}개 일치 · ${top.rate}%`;
    const extras = [];
    if (top.denom !== res.answeredCount) extras.push(`내 응답 ${res.answeredCount}문제 기준`);
    if (skipped > 0) extras.push(`넘긴 ${skipped}문제 제외`);
    if (res.tiedTop.length > 1) extras.push(`${res.tiedTop.length}곳 공동 1위`);
    return text + (extras.length ? ` (${extras.join(' · ')})` : '');
  }

  function baseRoast(res) {
    if (!res.top || res.top.rate == null) return '이번 주엔 로비도 할 말을 잃었다냥. 다음 주에 다시 보자냥.';
    if (res.topRate === 0) return '6곳이 하나같이 딴 길을 갔다냥. 네 취향은 아직 AI가 못 따라왔다는 뜻이다냥!';
    const base = PERSONA[res.top.model.id] || '취향이 또렷한 탐험가다냥.';
    let prefix = '';
    if (res.topRate >= 75) prefix = '취향이 아주 또렷하다냥! ';
    else if (res.topRate < 50) prefix = '아무 AI도 못 맞힐 뻔한 독특한 취향이다냥! ';
    if (res.tiedTop.length > 1) prefix += `${res.tiedTop.length}곳이 공동 1위다냥. `;
    return prefix + base;
  }

  function patternLine(res) {
    if (!res.top || res.top.rate == null || res.topRate === 0) return '';
    const qs = state.data.questions;
    const norm = res.norm || [];
    const picked = [];
    qs.forEach((q, i) => {
      const a = norm[i];
      if (typeof a === 'number' && q.options && q.options[a]) picked.push({ q, opt: q.options[a] });
    });
    if (!picked.length) return '';
    const rank1Only = picked.length >= 4 && picked.every(({ opt }) => opt.rank === 1);
    if (rank1Only) return '1~4위 중 1위만 골랐다냥. 검색 맨 위만 누르는 타입이다냥.';
    if (res.topRate <= 25) return 'AI 6곳이 다 틀렸다냥. 오히려 상위 1% 독고다이 취향이다냥.';
    const stream = picked.find(({ q }) => q.categoryKey === 'software-entertainment-videostreaming');
    if (stream && /TVING|티빙/i.test(stream.opt.name)) return '넷플릭스 대신 TVING 고른 순간 취향 증명 끝났다냥.';
    const bank = picked.find(({ q }) => q.categoryKey === 'services-financial-banks');
    if (bank && /신한|국민|KB/i.test(bank.opt.name)) return '카카오뱅크·토스뱅크 대신 시중은행을 고른 안정파다냥.';
    return '';
  }

  function roastLine(res) {
    const base = baseRoast(res);
    const pattern = patternLine(res);
    return pattern ? `${base} ${pattern}` : base;
  }

  /* ---------- Data loading ---------- */

  async function loadData() {
    showView('loading');
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 8000);
    try {
      const res = await fetch(DATA_URL, { signal: ctrl.signal, cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!data || !Array.isArray(data.models) || !Array.isArray(data.questions) || !data.questions.length) {
        throw new Error('invalid snapshot');
      }
      state.data = data;
      setupFromData();
      initRoute();
    } catch (err) {
      const aborted = err && err.name === 'AbortError';
      $('errorDetail').textContent = aborted
        ? '데이터 응답이 너무 늦어서 요청을 멈췄습니다. 다시 시도해 주세요.'
        : 'GenRank 스냅샷을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
      showView('error');
      focusQuiet($('errorTitle'));
    } finally {
      window.clearTimeout(timer);
    }
  }

  function setupFromData() {
    const data = state.data;
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(data.weekStart || ''));
    const shortDate = m ? `${Number(m[2])}/${Number(m[3])}` : String(data.weekStart || '');
    $('weekTag').textContent = `${shortDate} 측정 · GenRank`;
    $('weekTag').title = `측정 주 ${data.weekLabel} · 출처: GenRank.com`;
    $('footAttr').textContent = `측정 주 ${data.weekLabel} (${data.weekStart} 측정) · 출처: GenRank.com · 품질/판매 순위 아님`;
    $('homeDataLine').textContent = `데이터: GenRank API v2 · ${data.weekLabel}주 (${data.weekStart} 측정) · 방법론 v${data.methodologyVersion}`;

    const roster = $('rosterList');
    roster.innerHTML = '';
    data.models.forEach((m) => {
      const li = document.createElement('li');
      li.className = 'roster-chip';
      li.innerHTML = `<span class="roster-dot" style="background:${modelColorFor(m)}"></span>${esc(m.short)}`;
      roster.appendChild(li);
    });
  }

  function prepareHome() {
    const stored = readStored();
    const btn = $('resumeBtn');
    if (stored) {
      btn.hidden = false;
      if (stored.weekStart && stored.weekStart !== state.data.weekStart) {
        btn.textContent = `지난주(${stored.weekLabel || stored.weekStart}) 답안을 이번 주 데이터로 다시 보기`;
      } else {
        btn.textContent = '지난번 답안으로 결과 다시 보기';
      }
    } else {
      btn.hidden = true;
    }
  }

  function initRoute() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#s=')) {
      let code = '';
      try { code = decodeURIComponent(hash.slice(3)); } catch (_) { code = hash.slice(3); }
      const answers = decodeAnswers(code);
      if (answers) {
        const stored = readStored();
        const sameAsStored = !!(stored && arraysEqual(stored.answers, answers));
        state.answers = answers;
        state.shared = !sameAsStored;
        state.source = sameAsStored ? 'own' : 'shared';
        renderResult({ fromShared: !sameAsStored, recalc: false, stored });
        showView('result');
        focusQuiet($('resultTitle'));
        return;
      }
      toast('공유 링크를 읽지 못했다. 처음부터 다시 해보자.');
      try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (_) {}
    }
    prepareHome();
    showView('home');
  }

  /* ---------- Quiz ---------- */

  function startQuiz() {
    const Q = state.data.questions.length;
    state.answers = Array(Q).fill(null);
    state.current = 0;
    state.locked = false;
    state.shared = false;
    state.recalc = null;
    try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (_) {}
    showView('quiz');
    renderQuestion();
  }

  function movementInfo(opt) {
    if (opt.previousRank == null) return { cls: 'new', text: 'NEW · 지난주 순위 없음' };
    if (opt.previousRank > opt.rank) return { cls: 'up', text: `▲ ${opt.previousRank - opt.rank}단계 · 지난주 ${opt.previousRank}위` };
    if (opt.previousRank < opt.rank) return { cls: 'down', text: `▼ ${opt.rank - opt.previousRank}단계 · 지난주 ${opt.previousRank}위` };
    return null;
  }

  function renderQuestion() {
    const data = state.data;
    const Q = data.questions.length;
    const i = Math.min(Math.max(state.current, 0), Q - 1);
    state.current = i;
    state.locked = false;
    const q = data.questions[i];
    const opts = (q.options || []).slice(0, 4);

    $('qCount').textContent = `Q${i + 1} / ${Q}`;
    $('qCat').textContent = `${q.emoji || '🐾'} ${q.categoryName}`;
    $('qProgress').setAttribute('aria-valuemax', String(Q));
    $('qProgress').setAttribute('aria-valuenow', String(i + 1));
    $('qProgressFill').style.width = `${((i + 1) / Q) * 100}%`;
    $('qHint').textContent = q.hint || q.categoryName;
    $('qPrompt').textContent = q.prompt || `${q.categoryName}, 어디가 좋아?`;

    const optionsEl = $('options');
    optionsEl.innerHTML = '';
    const noneLabel = $('noneBtn').querySelector('span');

    if (!opts.length) {
      $('qSub').textContent = '이 문제는 이번 주 집계가 없다. 넘어가자.';
      const msg = document.createElement('p');
      msg.className = 'change-empty';
      msg.textContent = '이 문제는 이번 주 집계가 없어서 건너뛴다.';
      optionsEl.appendChild(msg);
      noneLabel.textContent = '이 문제 건너뛰기 →';
    } else {
      $('qSub').textContent = '이번 주 1~4위 중 하나만 고르면 된다';
      noneLabel.textContent = '취향 없음 · 다 상관없다';
      opts.forEach((opt, idx) => {
        const mv = movementInfo(opt);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option';
        btn.dataset.rank = String(opt.rank || idx + 1);
        btn.dataset.idx = String(idx);
        btn.setAttribute('aria-pressed', state.answers[i] === idx ? 'true' : 'false');
        btn.setAttribute('aria-label', `${opt.rank || idx + 1}위 ${opt.name}${mv ? ', ' + mv.text.replace(/[▲▼–]/g, '').trim() : ''}`);
        btn.innerHTML = `
          <span class="opt-rank" aria-hidden="true">${esc(opt.rank != null ? opt.rank : idx + 1)}</span>
          <span class="opt-body">
            <span class="opt-name">${esc(opt.name)}</span>
            ${mv ? `<span class="opt-move ${mv.cls}">${esc(mv.text)}</span>` : ''}
          </span>
          <span class="opt-go" aria-hidden="true">→</span>`;
        btn.addEventListener('click', () => selectOption(idx));
        optionsEl.appendChild(btn);
      });
    }

    $('backBtn').disabled = i === 0;
    $('backBtn').style.opacity = i === 0 ? '.42' : '1';
    const card = $('quizCard');
    card.classList.remove('swap');
    void card.offsetWidth;
    card.classList.add('swap');
    focusQuiet($('qPrompt'));
  }

  function selectOption(value) {
    if (state.locked || state.view !== 'quiz') return;
    state.locked = true;
    state.answers[state.current] = value;
    const isLast = state.current >= state.data.questions.length - 1;
    window.setTimeout(() => {
      state.locked = false;
      if (isLast) {
        finishQuiz();
      } else {
        state.current += 1;
        renderQuestion();
      }
    }, 110);
  }

  function goBack() {
    if (state.locked) return;
    if (state.current > 0) {
      state.current -= 1;
      renderQuestion();
    }
  }

  function finishQuiz() {
    state.answers = normalizeAnswers(state.answers);
    writeStored(state.answers);
    state.shared = false;
    state.source = 'own';
    state.recalc = null;
    setHash(state.answers);
    renderResult({ fromShared: false, recalc: false });
    showView('result');
    focusQuiet($('resultTitle'));
  }

  function setHash(answers) {
    const code = encodeAnswers(answers);
    try { window.history.replaceState(null, '', '#s=' + code); } catch (_) { /* file:// etc. */ }
  }

  /* ---------- Result ---------- */

  async function renderResult(opts) {
    const data = state.data;
    const answers = normalizeAnswers(state.answers);
    state.answers = answers;
    const res = computeResult(answers, data);
    state.lastResult = res;

    const stored = opts.stored || readStored();
    const shared = !!opts.fromShared || state.shared;
    const sharedBanner = $('sharedBanner');
    const compareBanner = $('compareBanner');

    if (shared) {
      sharedBanner.hidden = false;
      const storedDiff = !!(stored && stored.answers && !arraysEqual(normalizeAnswers(stored.answers), answers));
      $('sharedText').textContent = storedDiff
        ? `공유받은 결과다. 내 지난 답안과 나란히 비교해 봤다. (이번 주 ${data.weekLabel} 데이터 기준)`
        : `누군가의 AI 취향 결과다. 너도 30초 해보고 비교해 보라냥. (이번 주 ${data.weekLabel} 데이터 기준)`;
      if (storedDiff) {
        const ownAnswers = normalizeAnswers(stored.answers);
        const ownRes = computeResult(ownAnswers, data);
        let same = 0;
        answers.forEach((a, i) => { if (typeof a === 'number' && a === ownAnswers[i]) same++; });
        compareBanner.hidden = false;
        compareBanner.innerHTML = `
          <span>이 링크 주인: <b>${esc(headlinePlain(res))}</b> (${res.top && res.top.rate != null ? res.top.rate + '%' : '–'}) · 내 취향: <b>${esc(headlinePlain(ownRes))}</b> (${ownRes.top && ownRes.top.rate != null ? ownRes.top.rate + '%' : '–'}) · 같은 선택 <b>${same}/${res.answeredCount || data.questions.length}</b></span>
          <button type="button" class="btn small primary" id="myResultBtn">내 결과 보기</button>`;
      } else {
        compareBanner.hidden = true;
        compareBanner.innerHTML = '';
      }
    } else {
      sharedBanner.hidden = true;
      compareBanner.hidden = true;
      compareBanner.innerHTML = '';
    }

    const recalcBanner = $('recalcBanner');
    if (opts.recalc && stored) {
      const { count, names } = changedPicks(stored);
      recalcBanner.hidden = false;
      recalcBanner.innerHTML = `<b>지난주(${esc(stored.weekLabel || stored.weekStart)}) 답안을 이번 주(${esc(data.weekLabel)}) 데이터로 다시 계산했다.</b> AI 1픽이 지난주와 달라진 문제: ${count ? `${esc(names.join(', '))} (${count}문제)` : '없음'}`;
    } else {
      recalcBanner.hidden = true;
      recalcBanner.textContent = '';
    }

    const body = $('resultBody');
    if (res.answeredCount === 0) {
      body.classList.add('empty-mode');
      $('emptyResult').hidden = false;
      return;
    }
    body.classList.remove('empty-mode');
    $('emptyResult').hidden = true;

    $('resultKicker').textContent = shared ? '공유받은 AI 취향 궁합 결과' : '나의 AI 취향 궁합 결과';
    $('resultTitle').innerHTML = titleHtml(res);
    $('resultRate').textContent = rateLine(res);
    $('resultRoast').textContent = '로비 한마디 — ' + baseRoast(res);
    const pattern = patternLine(res);
    const patternEl = $('resultPattern');
    patternEl.textContent = pattern;
    patternEl.hidden = !pattern;

    renderRankBars(res);
    renderPerQuestion(res, answers);
    renderSourceProfile();
    renderWorst(res);
    renderAskList(res);
    renderRankChanges();

    await renderCard(res);
  }

  function renderRankBars(res) {
    const el = $('rankBars');
    el.innerHTML = '';
    const skipped = state.data.questions.length - res.answeredCount;
    $('rankChip').textContent = `${res.answeredCount}문제 응답 기준` + (skipped > 0 ? ` · ${skipped}문제 넘김` : '');
    const weightEl = $('weightList');
    if (weightEl) {
      weightEl.innerHTML = state.data.models.map((m) => `<span class="weight-chip">${esc(m.short)} <b>${Math.round((m.weight || 0) * 100)}%</b></span>`).join('');
    }
    if (!res.sorted.length) {
      el.innerHTML = '<p class="change-empty">이번 주 궁합 데이터가 없다.</p>';
      return;
    }
    res.sorted.forEach((p, idx) => {
      const isTop = idx === 0 && p.rate != null;
      const pct = p.rate == null ? 0 : Math.max(0, Math.min(100, p.rate));
      const row = document.createElement('div');
      row.className = 'rank-row' + (isTop ? ' is-top' : '');
      row.innerHTML = `
        <span class="rank-num">${idx + 1}</span>
        <span class="rank-name">${esc(p.model.short)}<small>${esc(p.model.name)}</small></span>
        <span class="rank-track" aria-hidden="true"><span class="rank-fill" style="width:${pct}%;background:${modelColorFor(p.model)}"></span></span>
        <span class="rank-score">${p.rate == null ? '답 없음' : `${p.match}/${p.denom} · ${p.rate}%`}</span>`;
      el.appendChild(row);
    });
  }

  function renderPerQuestion(res, answers) {
    const el = $('perQuestionList');
    el.innerHTML = '';
    const topMatch = res.top && res.top.match != null ? res.top.match : 0;
    $('perQChip').textContent = `1등과 ${topMatch}문제 일치`;

    state.data.questions.forEach((q, i) => {
      const chosen = answers[i];
      const chosenOpt = typeof chosen === 'number' ? q.options[chosen] : null;
      let agreeCount = 0;
      let counted = 0;
      res.perModel.forEach((p) => {
        const st = p.details[i].state;
        if (st === 'agree') agreeCount++;
        if (st === 'agree' || st === 'disagree') counted++;
      });

      const details = document.createElement('details');
      details.className = 'perq-item';
      if (i === 0) details.open = true;
      const choiceLabel = chosenOpt ? `${chosenOpt.name} · ${chosenOpt.rank}위` : '취향 없음';
      const countLabel = chosenOpt ? `내 편 ${agreeCount}/${counted}` : '넘김';
      const chips = res.perModel.map((p) => {
        const m = p.model;
        const d = p.details[i];
        let cls = 'skip';
        let mark = '–';
        let sub = '넘긴 문제';
        let sr = '넘김';
        if (!chosenOpt) {
          cls = 'skip'; mark = '–'; sub = '넘긴 문제'; sr = '넘김';
        } else if (d.pick == null) {
          cls = 'na'; mark = '–'; sub = '이 문제엔 답 없음'; sr = '답 없음';
        } else {
          const po = optionById(q, d.pick);
          const cell = (po && po.cells && po.cells[m.id]) || {};
          const mentions = cell.mentions == null ? 0 : cell.mentions;
          const trials = cell.trials == null ? 0 : cell.trials;
          if (d.state === 'agree') {
            cls = 'agree'; mark = '✓'; sub = `내 선택이 1픽 (${mentions}/${trials})`; sr = '내 편';
          } else {
            cls = 'disagree'; mark = '✗'; sub = `1픽 ${po ? po.name : '?'} (${mentions}/${trials})`; sr = '딴소리';
          }
        }
        return `<div class="ai-chip ${cls}">
          <span class="ai-chip-main"><span class="ai-chip-mark" aria-hidden="true">${mark}</span>${esc(m.short)}<span class="sr-only"> ${sr}</span></span>
          <span class="ai-chip-sub">${esc(sub)}</span>
        </div>`;
      }).join('');

      details.innerHTML = `
        <summary>
          <span class="perq-num">Q${i + 1}</span>
          <span class="perq-cat">${esc(q.categoryName)}</span>
          <span class="perq-pick">${esc(choiceLabel)}</span>
          <span class="perq-count">${esc(countLabel)}</span>
        </summary>
        <div class="perq-body">
          <p class="perq-prompt-line">${esc(q.prompt || '')}</p>
          <div class="ai-chips">${chips}</div>
        </div>`;
      el.appendChild(details);
    });
  }

  function computeSourceStats() {
    const models = state.data.models;
    const cited = {};
    const typeTotals = {};
    const domTotals = {};
    models.forEach((m) => { cited[m.id] = 0; typeTotals[m.id] = {}; domTotals[m.id] = {}; });
    Object.values(state.data.citations || {}).forEach((cit) => {
      (cit.answers || []).forEach((a) => {
        if (cited[a.modelId] != null) cited[a.modelId] += Number(a.citedAnswers) || 0;
      });
      (cit.types || []).forEach((t) => {
        Object.entries(t.byModel || {}).forEach(([mid, b]) => {
          if (!typeTotals[mid]) return;
          typeTotals[mid][t.type] = (typeTotals[mid][t.type] || 0) + (Number(b.responses) || 0);
        });
      });
      (cit.domains || []).forEach((d) => {
        Object.entries(d.byModel || {}).forEach(([mid, b]) => {
          if (!domTotals[mid]) return;
          domTotals[mid][d.domain] = (domTotals[mid][d.domain] || 0) + (Number(b.responses) || 0);
        });
      });
    });
    const out = {};
    models.forEach((m) => {
      const mid = m.id;
      const denom = cited[mid] || 0;
      const types = Object.entries(typeTotals[mid] || {})
        .map(([type, count]) => ({ type, count, share: denom ? Math.min(100, Math.round((count / denom) * 100)) : 0 }))
        .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));
      const topTypes = types.filter((t) => t.count > 0).slice(0, 1);
      const topDomains = Object.entries(domTotals[mid] || {})
        .filter(([, count]) => count > 0)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, 2);
      out[mid] = { denom, topTypes, topDomains };
    });
    return out;
  }

  function renderSourceProfile() {
    const el = $('sourceProfile');
    const stats = computeSourceStats();
    const rows = state.data.models.map((m) => {
      const st = stats[m.id] || { denom: 0, topTypes: [], topDomains: [] };
      let lineHtml = '이번 주 인용 기록이 없다.';
      if (st.denom > 0 && st.topTypes.length) {
        const typesHtml = st.topTypes.map((t) => `<span class="source-type">${esc(TYPE_LABELS[t.type] || t.type)} ${t.share}%</span>`).join(' ');
        const domHtml = st.topDomains.length
          ? ` · 자주 본 곳 ${st.topDomains.map(([d]) => `<span class="source-dom">${esc(d)}</span>`).join(' ')}`
          : '';
        lineHtml = `인용 답변 중 ${typesHtml}${domHtml}`;
      }
      return `<div class="source-row">
        <div class="source-head">
          <span class="roster-dot" style="background:${modelColorFor(m)}"></span>
          <span class="source-name">${esc(m.short)}</span>
          <span class="source-model">${esc(m.name)}</span>
        </div>
        <p class="source-line">${lineHtml}</p>
      </div>`;
    }).join('');
    el.innerHTML = rows || '<p class="change-empty">출처 데이터가 없다.</p>';
  }

  function worstTieInfo(res) {
    const w = res.worst;
    if (!w || w.rate == null) return { ties: [], allTied: false, rankable: 0 };
    const rankable = res.perModel.filter((p) => p.denom > 0 && p.rate != null);
    const ties = rankable.filter((p) => p.rate === w.rate);
    return { ties, allTied: rankable.length > 0 && ties.length === rankable.length, rankable: rankable.length };
  }

  function renderWorst(res) {
    const el = $('worstCard');
    const w = res.worst;
    if (!w || w.rate == null) {
      el.innerHTML = '<p class="worst-line">이번 주엔 비교할 수 있는 답이 없다.</p>';
      return;
    }
    const info = worstTieInfo(res);
    let line;
    if (res.topRate === 0) line = '6곳이 하나같이 내 선택과 어긋났다냥. 그래도 굳이 꼽자면 여기다.';
    else if (info.allTied || (res.top && w.rate === res.top.rate)) line = '1등이랑 꼴찌가 똑같은 점수다냥. 6곳이 비슷하게 맞혔다.';
    else if (info.ties.length > 1) line = `최저 일치 AI가 ${info.ties.length}곳이나 된다냥. 여기들은 한 번 더 의심하고 보자.`;
    else line = `${w.model.short} 추천은 한 번 더 의심하고 보라냥.`;
    const nameText = info.allTied
      ? `${info.rankable}곳 모두 동률`
      : (info.ties.length > 1 ? `${w.model.short} 외 ${info.ties.length - 1}곳` : w.model.short);
    el.innerHTML = `
      <div class="worst-name">${esc(nameText)}</div>
      <p class="worst-score">${w.denom}문제 중 ${w.match}개 일치 · ${w.rate}%</p>
      <p class="worst-line">${esc(line)}</p>
      <div class="worst-tag">${esc(w.model.name)}</div>`;
  }

  function renderAskList(res) {
    const el = $('askList');
    el.innerHTML = '';
    const top = res.top;
    if (!top) {
      el.innerHTML = '<p class="change-empty">질문 예시를 불러오지 못했다.</p>';
      return;
    }
    const matched = [];
    const others = [];
    state.data.questions.forEach((q, i) => {
      const qn = (q.questions || [])[0];
      if (!qn || !qn.slug || !qn.text) return;
      if (top.details[i] && top.details[i].state === 'agree') matched.push({ q, qn });
      else others.push({ q, qn });
    });
    const picks = [];
    const seen = new Set();
    for (const item of [...matched, ...others]) {
      if (picks.length >= 3) break;
      if (seen.has(item.q.categoryKey)) continue;
      seen.add(item.q.categoryKey);
      picks.push(item);
    }
    if (!picks.length) {
      el.innerHTML = '<p class="change-empty">질문 예시를 불러오지 못했다.</p>';
      return;
    }
    picks.forEach(({ q, qn }) => {
      const item = document.createElement('div');
      item.className = 'ask-item';
      item.innerHTML = `
        <span class="ask-cat">${esc(q.emoji || '🐾')} ${esc(q.categoryName)}</span>
        <p class="ask-q">${esc(qn.text)}</p>
        <a class="ask-text" href="https://www.genrank.com/ko-kr/q/${encodeURIComponent(qn.slug)}" target="_blank" rel="noopener noreferrer">GenRank 질문 원본 보기 <span aria-hidden="true">↗</span></a>`;
      el.appendChild(item);
    });
  }

  function renderRankChanges() {
    const el = $('rankChanges');
    const rows = [];
    state.data.questions.forEach((q, qi) => {
      const changes = [];
      (q.options || []).forEach((o) => {
        if (o.previousRank == null) {
          changes.push({ cls: 'new', name: o.name, detail: 'NEW', delta: 'NEW' });
        } else if (o.previousRank !== o.rank) {
          const up = o.previousRank > o.rank;
          changes.push({
            cls: up ? 'up' : 'down',
            name: o.name,
            detail: `${o.previousRank}→${o.rank}위`,
            delta: `${up ? '▲' : '▼'}${Math.abs(o.previousRank - o.rank)}`
          });
        }
      });
      if (changes.length) rows.push({ q, qi, changes });
    });
    $('changeChip').textContent = rows.length ? `${rows.length}문제 변동` : '변동 없음';
    if (!rows.length) {
      el.innerHTML = '<p class="change-empty">이번 주는 1~4위 순위가 그대로다. 다음 주에 또 보자.</p>';
      return;
    }
    el.innerHTML = rows.map(({ q, qi, changes }) => `
      <div class="change-row">
        <span class="change-q">Q${qi + 1} ${esc(q.categoryName)}</span>
        ${changes.map((c) => `<span class="change-item ${c.cls}">${esc(c.name)} ${esc(c.detail)} <b class="chg-delta">${esc(c.delta)}</b></span>`).join('')}
      </div>`).join('');
  }

  /* ---------- Canvas result card ---------- */

  function ensureRovy() {
    if (state.rovy) return state.rovy;
    state.rovy = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = '../rovy.webp';
      if (img.complete && img.naturalWidth) resolve(img);
    });
    return state.rovy;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function fitFontSize(ctx, text, weight, maxWidth, start, min) {
    let size = start;
    while (size > min) {
      ctx.font = `${weight} ${size}px ${SAns}`;
      if (ctx.measureText(text).width <= maxWidth) break;
      size -= 2;
    }
    return size;
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    const NO_LINE_START = /^[.,!?…·:;)\]}’”」』、。]/;
    const paragraphs = String(text || '').split('\n');
    const lines = [];
    paragraphs.forEach((para) => {
      const words = para.split(/\s+/).filter(Boolean);
      let line = '';
      const pushLine = () => { if (line) { lines.push(line); line = ''; } };
      for (const word of words) {
        const test = line ? line + ' ' + word : word;
        if (ctx.measureText(test).width <= maxWidth) { line = test; continue; }
        if (line) pushLine();
        if (ctx.measureText(word).width <= maxWidth) { line = word; continue; }
        // 한 단어가 maxWidth보다 길 때만 글자 단위로 쪼갠다.
        for (const ch of Array.from(word)) {
          const t = line + ch;
          if (ctx.measureText(t).width > maxWidth && line) {
            if (NO_LINE_START.test(ch) && line.length > 1) { line = t; }
            else { pushLine(); line = ch; }
          } else {
            line = t;
          }
        }
      }
      pushLine();
    });
    // 줄 첫 글자가 구두점이면 앞 줄 끝에 붙인다.
    for (let i = 1; i < lines.length; i++) {
      while (lines[i] && NO_LINE_START.test(lines[i][0])) {
        lines[i - 1] += lines[i][0];
        lines[i] = lines[i].slice(1);
      }
    }
    const cleaned = lines.filter((l) => l.length > 0);
    if (cleaned.length > maxLines) {
      const kept = cleaned.slice(0, maxLines);
      let last = kept[maxLines - 1];
      while (Array.from(last).length > 1 && ctx.measureText(last + '…').width > maxWidth) {
        last = Array.from(last).slice(0, -1).join('');
      }
      kept[maxLines - 1] = last + '…';
      return kept;
    }
    return cleaned;
  }

  function drawImageCover(ctx, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const ir = iw / ih;
    const r = w / h;
    let sw, sh, sx, sy;
    if (ir > r) { sh = ih; sw = sh * r; sx = (iw - sw) / 2; sy = 0; }
    else { sw = iw; sh = sw / r; sx = 0; sy = (ih - sh) / 2; }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  async function renderCard(res) {
    const canvas = $('card');
    const ctx = canvas.getContext('2d');
    const rovy = await ensureRovy();
    drawResultCard(ctx, canvas.width, canvas.height, res, rovy);
    canvas.setAttribute('aria-label', `AI 취향 궁합 결과 카드: 나는 ${headlinePlain(res)}, ${rateLine(res)}. ${roastLine(res)}`);
    await prepareShare(res);
  }

  function canvasBlob(canvas) {
    return new Promise((resolve) => {
      if (!canvas.toBlob) { resolve(null); return; }
      canvas.toBlob((blob) => resolve(blob || null), 'image/png');
    });
  }

  function buildSharePayload() {
    const res = state.lastResult;
    if (!res || !res.top) return null;
    const code = encodeAnswers(state.answers);
    const base = window.location.href.split('#')[0].split('?')[0];
    const top = res.top;
    const caption = top.rate == null
      ? `나는 ${headlinePlain(res)}`
      : `나는 ${headlinePlain(res)} ${top.match}/${top.denom} · ${top.rate}%`;
    return {
      title: '로비의 AI 취향 궁합 테스트',
      text: `${caption} — 너는?`,
      url: `${base}#s=${code}`
    };
  }

  async function prepareShare() {
    const btn = $('shareBtn');
    if (!btn) return;
    state.shareFile = null;
    if (typeof navigator.share !== 'function') { btn.hidden = true; return; }
    btn.hidden = false;
    try {
      const blob = await canvasBlob($('card'));
      if (blob && typeof File === 'function') {
        const file = new File([blob], `rovy-ai-taste-${state.data.weekLabel}.png`, { type: 'image/png' });
        let canFiles = true;
        try { canFiles = typeof navigator.canShare !== 'function' || navigator.canShare({ files: [file] }); } catch (_) { canFiles = false; }
        if (canFiles) state.shareFile = file;
      }
    } catch (_) { state.shareFile = null; }
  }

  async function shareCard() {
    const payload = buildSharePayload();
    if (!payload || typeof navigator.share !== 'function') { toast('이 브라우저에서는 공유창을 열 수 없다. 링크 복사를 써보자.'); return; }
    const shareData = { title: payload.title, text: payload.text, url: payload.url };
    if (state.shareFile) {
      let canFiles = true;
      try { canFiles = typeof navigator.canShare !== 'function' || navigator.canShare({ files: [state.shareFile] }); } catch (_) { canFiles = false; }
      if (canFiles) shareData.files = [state.shareFile];
    }
    try {
      await navigator.share(shareData);
      toast('공유창을 열었다!');
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      toast('공유가 안 됐다. 링크 복사를 써보자.');
    }
  }

  function drawResultCard(ctx, W, H, res, rovyImg) {
    const data = state.data;
    const top = res.top;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#F6F1E7';
    ctx.fillRect(0, 0, W, H);

    [[1030, 70, 230, '#F7E6BF'], [20, 1315, 270, '#EFE7D6'], [1050, 1270, 170, '#F8EDD3'], [170, 40, 80, '#E7C87E']]
      .forEach(([cx, cy, r, c]) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); });

    ctx.fillStyle = 'rgba(28,27,24,.12)';
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 2; j++) {
        ctx.beginPath();
        ctx.arc(120 + i * 165, 52 + j * 1246, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    roundRectPath(ctx, 34, 34, 1012, 1282, 54);
    ctx.fillStyle = '#FFFDF7';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#1C1B18';
    ctx.stroke();

    // Top pills
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const pillText = '로비의 30초 AI 취향 테스트';
    ctx.font = `800 28px ${SAns}`;
    const pillW = ctx.measureText(pillText).width + 52;
    roundRectPath(ctx, 84, 82, pillW, 56, 28);
    ctx.fillStyle = '#E5A93B';
    ctx.fill();
    ctx.fillStyle = '#1C1B18';
    ctx.fillText(pillText, 84 + 26, 82 + 30);

    const weekText = `측정 주 ${data.weekLabel}`;
    ctx.font = `850 26px ${SAns}`;
    const weekW = ctx.measureText(weekText).width + 46;
    const weekX = 996 - weekW;
    roundRectPath(ctx, weekX, 84, weekW, 52, 26);
    ctx.fillStyle = '#F7E6BF';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#E7C87E';
    ctx.stroke();
    ctx.fillStyle = '#7E5406';
    ctx.textAlign = 'center';
    ctx.fillText(weekText, weekX + weekW / 2, 84 + 28);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    // Headline
    ctx.fillStyle = '#6A6254';
    ctx.font = `800 54px ${SAns}`;
    ctx.fillText('나는', 84, 225);

    const headline = headlinePlain(res);
    const titleSize = fitFontSize(ctx, headline, 900, 912, 150, 64);
    ctx.font = `900 ${titleSize}px ${SAns}`;
    ctx.fillStyle = '#1C1B18';
    ctx.fillText(headline, 84, 368);
    const tw = Math.min(912, ctx.measureText(headline).width);
    roundRectPath(ctx, 84, 390, Math.max(70, tw), 20, 10);
    ctx.fillStyle = res.topRate === 0 ? '#E9B9A8' : '#F2CF7E';
    ctx.fill();

    const rateText = top && top.rate != null ? `${top.denom}문제 중 ${top.match}개 일치 · ${top.rate}%` : '이번 주 데이터 없음';
    const rateSize = fitFontSize(ctx, rateText, 850, 912, 46, 26);
    ctx.font = `850 ${rateSize}px ${SAns}`;
    ctx.fillStyle = '#7E5406';
    ctx.fillText(rateText, 84, 462);

    // Rovy
    roundRectPath(ctx, 84, 510, 220, 220, 44);
    ctx.fillStyle = '#F3E6CE';
    ctx.fill();
    ctx.save();
    roundRectPath(ctx, 84, 510, 220, 220, 44);
    ctx.clip();
    if (rovyImg && (rovyImg.naturalWidth || rovyImg.width)) {
      drawImageCover(ctx, rovyImg, 84, 510, 220, 220);
    } else {
      ctx.fillStyle = '#B3402A';
      ctx.font = `900 72px ${SAns}`;
      ctx.textAlign = 'center';
      ctx.fillText('로비', 194, 640);
      ctx.textAlign = 'left';
    }
    ctx.restore();
    roundRectPath(ctx, 84, 510, 220, 220, 44);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#1C1B18';
    ctx.stroke();

    // Speech bubble
    ctx.beginPath();
    ctx.moveTo(345, 595);
    ctx.lineTo(286, 638);
    ctx.lineTo(345, 668);
    ctx.closePath();
    ctx.fillStyle = '#FFFDF7';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#1C1B18';
    ctx.stroke();
    roundRectPath(ctx, 336, 504, 660, 242, 40);
    ctx.fillStyle = '#FFFDF7';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#1C1B18';
    ctx.stroke();

    ctx.fillStyle = '#B3402A';
    ctx.font = `850 24px ${SAns}`;
    ctx.fillText('로비 팩폭 한 줄', 368, 544);

    const roast = roastLine(res);
    let roastSize = 32;
    const lineCountAt = (size) => {
      ctx.font = `800 ${size}px ${SAns}`;
      return wrapLines(ctx, roast, 592, 20).length;
    };
    while (roastSize > 26 && lineCountAt(roastSize) > 4) roastSize -= 1;
    ctx.font = `800 ${roastSize}px ${SAns}`;
    const lines = wrapLines(ctx, roast, 592, 4);
    const lh = Math.round(roastSize * 1.28);
    const startY = lines.length >= 4 ? 586 : (lines.length === 3 ? 600 : 620);
    ctx.fillStyle = '#1C1B18';
    lines.forEach((ln, i) => ctx.fillText(ln, 368, startY + i * lh));

    // Ranking bars
    ctx.fillStyle = '#1C1B18';
    ctx.font = `900 34px ${SAns}`;
    ctx.fillText('AI별 궁합', 84, 802);
    ctx.fillStyle = '#6A6254';
    ctx.font = `750 24px ${SAns}`;
    ctx.textAlign = 'right';
    ctx.fillText('1픽 일치율 · 높은 순', 996, 800);
    ctx.textAlign = 'left';
    ctx.beginPath();
    ctx.moveTo(84, 822);
    ctx.lineTo(996, 822);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(28,27,24,.18)';
    ctx.stroke();

    const rowTop0 = 838;
    const rowH = 52;
    res.sorted.forEach((p, i) => {
      const cy = rowTop0 + i * rowH + rowH / 2;
      const color = modelColorFor(p.model);
      ctx.fillStyle = i === 0 ? '#1C1B18' : '#6A6254';
      ctx.font = `900 26px ${SAns}`;
      ctx.fillText(String(i + 1), 84, cy + 9);

      const nameSize = fitFontSize(ctx, p.model.short, i === 0 ? 900 : 800, 302, 30, 20);
      ctx.font = `${i === 0 ? 900 : 800} ${nameSize}px ${SAns}`;
      ctx.fillStyle = '#1C1B18';
      ctx.fillText(p.model.short, 124, cy + 10);

      const tx = 446;
      const twTrack = 372;
      const th = 26;
      const ty = cy - 13;
      roundRectPath(ctx, tx, ty, twTrack, th, 13);
      ctx.fillStyle = '#EFE7D6';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#1C1B18';
      ctx.stroke();
      const pct = p.rate == null ? 0 : Math.max(0, Math.min(100, p.rate));
      if (pct > 0) {
        const fw = Math.max(14, Math.round((twTrack * pct) / 100));
        roundRectPath(ctx, tx + 1.5, ty + 1.5, Math.min(fw, twTrack - 3), th - 3, 11);
        ctx.fillStyle = color;
        ctx.fill();
      }
      const pctText = p.rate == null ? '답 없음' : `${p.rate}%`;
      ctx.textAlign = 'right';
      ctx.fillStyle = i === 0 ? '#B3402A' : '#1C1B18';
      ctx.font = `900 ${p.rate == null ? 24 : 32}px ${SAns}`;
      ctx.fillText(pctText, 996, cy + 11);
      ctx.textAlign = 'left';
    });

    ctx.beginPath();
    ctx.moveTo(84, 1172);
    ctx.lineTo(996, 1172);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(28,27,24,.18)';
    ctx.stroke();

    const w = res.worst;
    let worstText = '가장 안 맞는 AI: –';
    if (w && w.rate != null) {
      const info = worstTieInfo(res);
      if (info.allTied) worstText = `최저 일치 AI: ${info.rankable}곳 모두 ${w.rate}%`;
      else if (info.ties.length > 1) worstText = `최저 일치 AI: ${w.model.short} 외 ${info.ties.length - 1}곳 (${w.rate}%)`;
      else worstText = `가장 안 맞는 AI: ${w.model.short} (${w.rate}%)`;
    }
    const wSize = fitFontSize(ctx, worstText, 850, 912, 32, 19);
    ctx.font = `850 ${wSize}px ${SAns}`;
    ctx.fillStyle = '#B3402A';
    ctx.fillText(worstText, 84, 1218);

    const f1 = `측정 주 ${data.weekLabel} (${data.weekStart} 측정) · 출처: GenRank.com`;
    const f1Size = fitFontSize(ctx, f1, 850, 912, 28, 19);
    ctx.font = `850 ${f1Size}px ${SAns}`;
    ctx.fillStyle = '#1C1B18';
    ctx.fillText(f1, 84, 1262);

    const f2 = '품질·판매 순위 아님 · AI 추천은 매주 바뀜 · jinrov41-spec.github.io/tools/rovy-ai-match';
    const f2Size = fitFontSize(ctx, f2, 700, 912, 22, 14);
    ctx.font = `700 ${f2Size}px ${SAns}`;
    ctx.fillStyle = '#6A6254';
    ctx.fillText(f2, 84, 1296);
  }

  /* ---------- Actions ---------- */

  function resumeStored() {
    const stored = readStored();
    if (!stored) { toast('저장된 답안이 없다.'); return; }
    const recalc = !!(stored.weekStart && stored.weekStart !== state.data.weekStart);
    state.answers = normalizeAnswers(stored.answers);
    state.shared = false;
    state.recalc = recalc;
    setHash(state.answers);
    renderResult({ fromShared: false, recalc, stored });
    showView('result');
    focusQuiet($('resultTitle'));
  }

  function showMyStoredResult() {
    const stored = readStored();
    if (!stored) return;
    const recalc = !!(stored.weekStart && stored.weekStart !== state.data.weekStart);
    state.answers = normalizeAnswers(stored.answers);
    state.shared = false;
    state.recalc = recalc;
    setHash(state.answers);
    renderResult({ fromShared: false, recalc, stored });
    showView('result');
    focusQuiet($('resultTitle'));
  }

  function savePng() {
    const canvas = $('card');
    const filename = `rovy-ai-taste-${state.data.weekLabel}.png`;
    const download = (href, revoke) => {
      const a = document.createElement('a');
      a.href = href;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (revoke) window.setTimeout(() => URL.revokeObjectURL(href), 4000);
    };
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) { toast('이미지 저장에 실패했다. 다시 시도해 보자.'); return; }
        download(URL.createObjectURL(blob), true);
        toast('결과 카드를 PNG로 저장했다!');
      }, 'image/png');
    } else {
      download(canvas.toDataURL('image/png'), false);
      toast('결과 카드를 PNG로 저장했다!');
    }
  }

  async function copyShareLink() {
    const payload = buildSharePayload();
    if (!payload) return;
    const copyText = `${payload.text}\n${payload.url}`;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(copyText);
        ok = true;
      }
    } catch (_) { ok = false; }
    if (!ok) {
      try {
        const ta = $('copyFallback');
        ta.value = copyText;
        ta.focus();
        ta.select();
        ok = document.execCommand('copy');
      } catch (_) { ok = false; }
    }
    if (ok) toast('결과 문구와 링크를 복사했다! 친구가 열면 자기 취향과 비교할 수 있다.');
    else toast('링크 복사가 안 됐다. 주소창의 링크를 복사해 달라.');
  }

  function bindEvents() {
    $('retryLoadBtn').addEventListener('click', loadData);
    $('startBtn').addEventListener('click', startQuiz);
    $('resumeBtn').addEventListener('click', resumeStored);
    $('sharedTryBtn').addEventListener('click', startQuiz);
    $('backBtn').addEventListener('click', goBack);
    $('quizRestartBtn').addEventListener('click', () => { startQuiz(); toast('처음부터 다시 시작한다!'); });
    $('noneBtn').addEventListener('click', () => selectOption('x'));
    $('savePngBtn').addEventListener('click', savePng);
    $('shareBtn').addEventListener('click', shareCard);
    $('copyLinkBtn').addEventListener('click', copyShareLink);
    $('retryBtn').addEventListener('click', startQuiz);
    $('emptyRetryBtn').addEventListener('click', startQuiz);
    $('compareBanner').addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#myResultBtn')) showMyStoredResult();
    });
    window.addEventListener('hashchange', () => {
      if (!state.data) return;
      const hash = window.location.hash || '';
      if (hash.startsWith('#s=')) {
        let code = '';
        try { code = decodeURIComponent(hash.slice(3)); } catch (_) { code = hash.slice(3); }
        const answers = decodeAnswers(code);
        if (answers && !arraysEqual(answers, state.answers)) {
          const stored = readStored();
          const sameAsStored = !!(stored && arraysEqual(stored.answers, answers));
          state.answers = answers;
          state.shared = !sameAsStored;
          renderResult({ fromShared: !sameAsStored, recalc: false, stored });
          showView('result');
          focusQuiet($('resultTitle'));
        }
      }
    });
  }

  bindEvents();
  loadData();
})();
