/* 첫 카드 손익계산서 — app.js
 * 인라인 스냅샷 즉시 렌더 + 백그라운드 최신화(fetch) + 명시적 상태 UI(내용은 실제 상태일 때만 JS가 삽입).
 * 「해진 옛날 종이 명세서」: 좌우 1:1 반전 대결 카드 · 0원 기준 수평 막대 · 원형 인주 도장 "쾅" · 카운트업 · 아코디언.
 * 03·04 공문서 영역은 푸터 버튼으로 여는 모달(#doc-modal)에 접어 둔다.
 * 모든 모션은 transform/opacity/stroke만 사용하고 prefers-reduced-motion을 존중한다.
 */
(function () {
  'use strict';

  var SNAP_URL = 'data/week-latest.json';
  var LS_SPEND = 'fcc.spend.v1';
  var LS_PERF = 'fcc.performance.v1';
  var LS_WEEK = 'fcc.lastWeekStart.v1';

  var state = {
    snapshot: window.__FIRST_CARD_SNAPSHOT__ || null,
    rules: window.__FIRST_CARD_RULES__ || null,
    spend: {},
    performance: 'yes',
    mock: null,
    refreshing: false,
    emptyMode: false,
    slowMode: false,
    fatalMode: false,
    savedLoaded: false,
    firstRenderDone: false,
    lastVerdict: null,
    lastBestId: null,
    renderQueued: false
  };
  var liveTimer = 0;
  var stampTimer = 0;
  var underTimer = 0;
  var lastFocusBeforeModal = null;

  function $(id) { return document.getElementById(id); }
  function roundWon(n) { return Math.round(Number(n) || 0); }
  function fmt(n) { return '₩' + roundWon(n).toLocaleString('ko-KR'); }
  function signed(n) {
    var v = roundWon(n);
    if (v > 0) return '+₩' + v.toLocaleString('ko-KR');
    if (v < 0) return '−₩' + Math.abs(v).toLocaleString('ko-KR');
    return '₩0';
  }
  function signedWonText(n) {
    var v = roundWon(n);
    if (v > 0) return '+' + v.toLocaleString('ko-KR') + '원';
    if (v < 0) return '−' + Math.abs(v).toLocaleString('ko-KR') + '원';
    return '0원';
  }
  function pct(part, total) { return total > 0 ? Math.round((part / total) * 1000) / 10 : 0; }
  function pctText(rate) {
    var p = Number(rate || 0) * 100;
    return (Math.round(p * 100) / 100) + '%';
  }
  function shareText(share) {
    if (share === 0.5) return '50%';
    if (Math.abs(share - 0.2857) < 0.0005) return '2/7';
    return (Math.round(share * 1000) / 10) + '%';
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function prefersReduced() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function storeGet(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function fmtInput(v) {
    var n = roundWon(v);
    return n ? n.toLocaleString('ko-KR') : '0';
  }

  // ─────────────────────────── 금액 카운트업 (easeOutCubic) ───────────────────────────
  function animateAmount(el, to, dur, formatter) {
    if (!el) return;
    if (el._raf) { cancelAnimationFrame(el._raf); el._raf = 0; }
    var reduced = prefersReduced();
    if (!dur || reduced) {
      el.textContent = formatter(to);
      el._curVal = to;
      return;
    }
    var from = (el._curVal === undefined) ? 0 : el._curVal;
    if (from === to) {
      el.textContent = formatter(to);
      return;
    }
    el._curVal = to;
    var start = performance.now();
    function frame(now) {
      var t = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - t, 3); // easeOutCubic
      var v = from + (to - from) * e;
      el.textContent = formatter(t >= 1 ? to : v);
      if (t < 1) {
        el._raf = requestAnimationFrame(frame);
      } else {
        el._raf = 0;
        el.textContent = formatter(to);
      }
    }
    el._raf = requestAnimationFrame(frame);
  }

  // ─────────────────────────── 배너/상태 (머리글 바로 아래) ───────────────────────────
  // 로딩·오류·빈 결과 문구는 정적 HTML에 두지 않고, 실제 상태가 생길 때만 JS가 삽입한다.
  function bindRetry(id) {
    var b = $(id);
    if (b) b.addEventListener('click', onRetry);
  }
  function setBanner(kind, text, showRetry) {
    var labels = { error: '오류 ·', stale: '지난 주 기준 ·', loading: '안내 ·', ok: '안내 ·' };
    var banner = $('state-banner');
    if (!banner) return;
    banner.className = 'state-banner kind-' + kind;
    banner.innerHTML =
      '<span class="state-banner-body">' +
        '<strong id="state-banner-kind" class="state-kind">' + esc(labels[kind] || '안내 ·') + '</strong>' +
        '<span id="state-banner-text" class="state-banner-text">' + esc(text) + '</span>' +
      '</span>' +
      (showRetry ? '<button id="state-retry" class="btn state-retry" type="button">다시 불러오기</button>' : '');
    banner.hidden = false;
    bindRetry('state-retry');
  }
  function hideBanner() {
    var banner = $('state-banner');
    if (!banner) return;
    banner.hidden = true;
    banner.className = 'state-banner';
    banner.innerHTML = '';
  }
  function hideStateCards() {
    ['slow-skeleton', 'empty-state', 'fatal-state'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.hidden = true;
      el.innerHTML = '';
    });
  }
  function hideSticky() {
    var s = $('sticky-result');
    if (s) s.hidden = true;
  }
  function showSkeleton() {
    hideStateCards();
    var sk = $('slow-skeleton');
    sk.innerHTML =
      '<div class="skel skel-lg" aria-hidden="true"></div>' +
      '<div class="skel skel-md" aria-hidden="true"></div>' +
      '<div class="skel skel-sm" aria-hidden="true"></div>' +
      '<p class="slow-text">최신 측정 주를 불러오는 중…</p>';
    sk.hidden = false;
    $('statement').hidden = true;
    hideSticky();
    updateSpendTotalStatic();
    setBanner('loading', '최신 측정 주를 불러오는 중…', false);
  }
  function hideSkeleton() {
    var sk = $('slow-skeleton');
    if (sk) { sk.hidden = true; sk.innerHTML = ''; }
  }
  function showEmpty() {
    hideStateCards();
    var el = $('empty-state');
    el.innerHTML =
      '<h3>이번 주 GenRank 신용카드 후보 데이터가 비어 있어요</h3>' +
      '<p>GenRank.com이 이번 측정 주에 순위·언급 데이터를 아직 내보내지 않았거나, 스냅샷이 비어 있습니다. 잠시 뒤 <strong>다시 불러오기</strong>를 눌러 주세요. 저장해 둔 내 소비 입력은 그대로 남아 있어요.</p>' +
      '<button id="empty-retry" class="btn" type="button">다시 불러오기</button>';
    el.hidden = false;
    bindRetry('empty-retry');
    $('statement').hidden = true;
    hideSticky();
    hideBanner();
    updateSpendTotalStatic();
  }
  function updateSpendTotalStatic() {
    var total = 0;
    var keys = Object.keys(state.spend || {});
    for (var i = 0; i < keys.length; i += 1) total += Number(state.spend[keys[i]] || 0);
    var el = $('spend-total');
    if (el) { if (el._raf) cancelAnimationFrame(el._raf); el.textContent = fmt(total); el._curVal = total; }
  }
  function showFatal() {
    state.fatalMode = true;
    hideStateCards();
    var el = $('fatal-state');
    el.innerHTML =
      '<h3>계산에 필요한 데이터를 불러오지 못했어요</h3>' +
      '<p id="fatal-detail">GenRank 스냅샷과 카드 혜택 규칙을 읽지 못했습니다. 네트워크 상태를 확인한 뒤 다시 불러와 주세요.</p>' +
      '<button id="fatal-retry" class="btn" type="button">다시 불러오기</button>';
    el.hidden = false;
    bindRetry('fatal-retry');
    $('statement').hidden = true;
    $('input-panel').hidden = true;
    hideSticky();
  }

  // ─────────────────────────── 03·04 모달/드로어 ───────────────────────────
  function isModalOpen() {
    var m = $('doc-modal');
    return !!(m && !m.hidden);
  }
  function openDocs() {
    var m = $('doc-modal');
    if (!m || !m.hidden) return;
    lastFocusBeforeModal = document.activeElement;
    m.hidden = false;
    document.body.classList.add('modal-open');
    var btn = $('open-docs');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () { if (!m.hidden) m.classList.add('is-open'); });
    var close = $('modal-close');
    if (close) close.focus();
  }
  function closeDocs(restoreFocus) {
    var m = $('doc-modal');
    if (!m || m.hidden) return;
    m.classList.remove('is-open');
    m.hidden = true;
    document.body.classList.remove('modal-open');
    var btn = $('open-docs');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (restoreFocus !== false) {
      var target = (lastFocusBeforeModal && lastFocusBeforeModal.focus) ? lastFocusBeforeModal : $('open-docs');
      if (target) target.focus();
    }
  }
  function onModalKeydown(ev) {
    if (!isModalOpen()) return;
    var m = $('doc-modal');
    if (ev.key === 'Escape') {
      ev.preventDefault();
      closeDocs(true);
      return;
    }
    if (ev.key !== 'Tab') return;
    var nodes = m.querySelectorAll('a[href], button:not([disabled]), summary, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    var list = Array.prototype.filter.call(nodes, function (el) {
      return el.getClientRects().length > 0 && !el.hidden;
    });
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (ev.shiftKey && document.activeElement === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && document.activeElement === last) {
      ev.preventDefault();
      first.focus();
    }
  }
  function bindModal() {
    var open = $('open-docs');
    var m = $('doc-modal');
    var close = $('modal-close');
    if (open) {
      open.setAttribute('aria-expanded', 'false');
      open.addEventListener('click', openDocs);
    }
    if (close) close.addEventListener('click', function () { closeDocs(true); });
    if (m) {
      var backdrop = m.querySelector('.modal-backdrop');
      if (backdrop) backdrop.addEventListener('click', function () { closeDocs(true); });
      m.addEventListener('keydown', onModalKeydown);
    }
  }

  // ─────────────────────────── 입력 UI (3×3 컴팩트 칸) ───────────────────────────
  function buildInputs() {
    var wrap = $('spend-rows');
    wrap.innerHTML = '';
    state.rules.input_categories.forEach(function (cat) {
      var cell = document.createElement('div');
      cell.className = 'cell';
      cell.innerHTML =
        '<label class="cell-label" for="num-' + cat.id + '">' + esc(cat.label) + '</label>' +
        '<input class="cell-input num" type="text" id="num-' + cat.id + '" data-cat="' + cat.id + '" data-max="' + cat.max + '"' +
          ' inputmode="numeric" autocomplete="off" value="0" aria-label="' + esc(cat.label) + ' 월 소비 (원)">' +
        '<span class="cell-unit" aria-hidden="true">원</span>';
      wrap.appendChild(cell);
    });

    wrap.addEventListener('input', function (ev) {
      var t = ev.target;
      if (!t || !t.classList || !t.classList.contains('cell-input')) return;
      var catId = t.dataset.cat;
      var max = Number(t.dataset.max || 2000000);
      var raw = String(t.value || '').replace(/[^\d]/g, '');
      if (raw === '') {
        state.spend[catId] = 0;
        t.value = '';
        clearPresetPressed();
        saveInputs();
        scheduleRender();
        return;
      }
      var val = Number(raw);
      if (!isFinite(val) || val < 0) val = 0;
      if (val > max) val = max;
      state.spend[catId] = val;
      var formatted = fmtInput(val);
      if (t.value !== formatted) {
        t.value = formatted;
        try { t.setSelectionRange(formatted.length, formatted.length); } catch (e) {}
      }
      clearPresetPressed();
      saveInputs();
      scheduleRender();
    });
    wrap.addEventListener('change', function (ev) {
      var t = ev.target;
      if (!t || !t.classList || !t.classList.contains('cell-input')) return;
      var catId = t.dataset.cat;
      var max = Number(t.dataset.max || 2000000);
      var raw = String(t.value || '').replace(/[^\d]/g, '');
      var val = raw === '' ? 0 : Number(raw);
      if (!isFinite(val) || val < 0) val = 0;
      if (val > max) val = max;
      state.spend[catId] = val;
      t.value = fmtInput(val);
      saveInputs();
      scheduleRender();
    });
    wrap.addEventListener('focusout', function (ev) {
      var t = ev.target;
      if (t && t.classList && t.classList.contains('cell-input') && String(t.value || '').replace(/[^\d]/g, '') === '') {
        t.value = '0';
      }
    });
    wrap.addEventListener('keydown', function (ev) {
      var t = ev.target;
      if (!t || !t.classList || !t.classList.contains('cell-input')) return;
      if (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown') return;
      ev.preventDefault();
      var catId = t.dataset.cat;
      var max = Number(t.dataset.max || 2000000);
      var step = (catId === 'convenience' || catId === 'cafe') ? 1000 : 10000;
      var cur = Number(state.spend[catId] || 0);
      var next = cur + (ev.key === 'ArrowUp' ? step : -step);
      if (next < 0) next = 0;
      if (next > max) next = max;
      state.spend[catId] = next;
      t.value = fmtInput(next);
      clearPresetPressed();
      saveInputs();
      scheduleRender();
    });

    var radios = document.querySelectorAll('input[name="performance"]');
    for (var i = 0; i < radios.length; i += 1) {
      radios[i].addEventListener('change', function (ev) {
        if (!ev.target.checked) return;
        state.performance = ev.target.value;
        clearPresetPressed();
        saveInputs();
        renderAll();
      });
    }
    var presets = document.querySelectorAll('.preset-btn');
    for (var p = 0; p < presets.length; p += 1) {
      presets[p].addEventListener('click', function (ev) {
        applyPreset(ev.currentTarget.dataset.preset, true);
      });
    }
  }

  function clearPresetPressed() {
    var presets = document.querySelectorAll('.preset-btn');
    for (var i = 0; i < presets.length; i += 1) presets[i].setAttribute('aria-pressed', 'false');
  }

  function findPreset(id) {
    var list = state.rules.presets || [];
    for (var i = 0; i < list.length; i += 1) if (list[i].id === id) return list[i];
    return list[0];
  }

  function applyPreset(id, persist) {
    var preset = findPreset(id);
    if (!preset) return;
    state.spend = Object.assign({}, preset.spend);
    state.performance = preset.performance || 'yes';
    syncInputsFromState();
    markPresetPressed(id);
    if (persist) saveInputs();
    renderAll();
  }

  function markPresetPressed(id) {
    var presets = document.querySelectorAll('.preset-btn');
    for (var i = 0; i < presets.length; i += 1) {
      presets[i].setAttribute('aria-pressed', presets[i].dataset.preset === id ? 'true' : 'false');
    }
  }

  function syncInputsFromState() {
    state.rules.input_categories.forEach(function (cat) {
      var v = Number(state.spend[cat.id] || 0);
      var num = $('num-' + cat.id);
      if (num) num.value = fmtInput(v);
    });
    var radios = document.querySelectorAll('input[name="performance"]');
    for (var i = 0; i < radios.length; i += 1) radios[i].checked = (radios[i].value === state.performance);
  }

  function saveInputs() {
    storeSet(LS_SPEND, state.spend);
    storeSet(LS_PERF, state.performance);
  }

  function loadSavedInputs() {
    var savedSpend = storeGet(LS_SPEND, null);
    var savedPerf = storeGet(LS_PERF, null);
    if (savedSpend && typeof savedSpend === 'object') {
      var clean = {};
      state.rules.input_categories.forEach(function (cat) {
        var v = Number(savedSpend[cat.id]);
        if (!isFinite(v) || v < 0) v = 0;
        if (v > Number(cat.max || 2000000)) v = Number(cat.max || 2000000);
        clean[cat.id] = v;
      });
      state.spend = clean;
      state.performance = (savedPerf === 'yes' || savedPerf === 'half' || savedPerf === 'no') ? savedPerf : 'yes';
      state.savedLoaded = true;
      return true;
    }
    return false;
  }

  function scheduleRender() {
    if (state.renderQueued) return;
    state.renderQueued = true;
    requestAnimationFrame(function () {
      state.renderQueued = false;
      renderAll();
    });
  }

  // ─────────────────────────── 아코디언 (details 0fr→1fr) ───────────────────────────
  function markDetailsReady() {
    var list = document.querySelectorAll('.acc-details:not(.is-ready)');
    for (var i = 0; i < list.length; i += 1) list[i].classList.add('is-ready');
  }
  function onDocumentClick(ev) {
    var summary = ev.target && ev.target.closest ? ev.target.closest('summary') : null;
    if (!summary) return;
    var d = summary.parentElement;
    if (!d || !d.classList.contains('acc-details')) return;
    if (prefersReduced()) return; // 기본 토글 + CSS 즉시 표시
    ev.preventDefault();
    var acc = d.querySelector(':scope > .acc');
    if (d.classList.contains('is-closing')) {
      d.classList.remove('is-closing');
      d.classList.add('is-open');
      return;
    }
    if (d.open) {
      d.classList.remove('is-open');
      d.classList.add('is-closing');
      var finish = function () {
        if (!d.classList.contains('is-closing')) return;
        d.open = false;
        d.classList.remove('is-closing');
        if (acc) acc.removeEventListener('transitionend', finish);
      };
      if (acc) acc.addEventListener('transitionend', finish);
      setTimeout(finish, 320);
    } else {
      d.open = true;
      d.classList.remove('is-closing');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (d.open) d.classList.add('is-open');
        });
      });
    }
  }

  // ─────────────────────────── 계산·렌더 ───────────────────────────
  function weekMeta() {
    var w = (state.snapshot && state.snapshot.week) || {};
    return { start: w.week_start || '', label: w.week_label || '', prev: w.previous_week || '' };
  }
  function setIssueWeek() {
    var w = weekMeta();
    var el = $('issue-week');
    var foot = $('footer-week');
    if (el) el.textContent = w.label + '주 · 출처: GenRank.com';
    if (foot) foot.textContent = '측정 주 ' + w.label + ' (' + w.start + ') · 출처: GenRank.com';
  }

  function genrankRankMap() {
    var map = {};
    var tracked = (state.snapshot && state.snapshot.tracked_overall) || {};
    Object.keys(tracked).forEach(function (id) {
      map[id] = tracked[id] ? tracked[id].rank : null;
    });
    return map;
  }

  function renderAll() {
    if (!state.rules || !state.snapshot) { showFatal(); return; }
    if (state.emptyMode) { showEmpty(); return; }
    if (state.slowMode) return;
    if (!state.snapshot.rankings_top || state.snapshot.rankings_top.length === 0) { showEmpty(); return; }

    hideStateCards();
    $('input-panel').hidden = false;
    $('statement').hidden = false;
    $('result-main').hidden = false;

    var Calc = window.FirstCardCalc;
    var result = Calc.computeAll(state.rules, state.spend, state.performance, { genrankRankById: genrankRankMap() });
    window.__FCC_LAST_RESULT__ = result;

    var total = result.totalSpend;
    var best = result.best;
    var ai = result.aiTop;
    var first = !state.firstRenderDone;
    var dur = prefersReduced() ? 0 : (first ? 480 : 200);
    var bestChanged = state.lastBestId !== null && state.lastBestId !== best.id;

    animateAmount($('spend-total'), total, dur, fmt);

    // ── 좌우 1:1 반전 대결 카드
    $('ai-top-name').textContent = ai.card.name + (ai.card.kind === '체크카드' ? ' · 체크카드' : '');
    $('ai-top-sub').textContent = '연 혜택 ' + fmt(ai.annualBenefit) + ' − 연회비 ' + fmt(ai.annualFee);
    var aiNetEl = $('ai-top-net');
    aiNetEl.className = 'duel-net num' + (ai.net < 0 ? ' neg' : '');
    animateAmount(aiNetEl, ai.net, dur, signed);

    $('best-card-name').textContent = best.card.name + (best.card.kind === '체크카드' ? ' · 체크카드' : '');
    var bestNetEl = $('best-net');
    bestNetEl.className = 'best-net duel-net num ' + (best.net > 0 ? 'pos' : best.net < 0 ? 'neg' : '');
    animateAmount(bestNetEl, best.net, dur, signed);
    $('best-sub').textContent = '연 혜택 ' + fmt(best.annualBenefit) + ' − 연회비 ' + fmt(best.annualFee);
    $('best-reason').textContent = bestReason(best, result);

    // 차액: 연 +23,000원 더 이득
    var delta = result.deltaVsBest;
    var deltaEl = $('duel-delta-amount');
    deltaEl.className = 'duel-delta-amount num' + (delta < 0 ? ' neg' : '');
    animateAmount(deltaEl, delta, dur, signedWonText);
    $('duel-delta-prefix').textContent = '연';
    $('duel-delta-tail').textContent = delta > 0 ? '더 이득' : delta < 0 ? '더 손해' : '차이 없음';

    renderAiVerdict(result, dur);
    renderWhyAi(result);
    renderLedger(result);
    renderNextWeek();
    setIssueWeek();
    renderSticky(result);
    triggerMotion(result, first, bestChanged);
    scheduleLiveSummary(result, dur);

    state.firstRenderDone = true;
    state.lastVerdict = result.verdict;
    state.lastBestId = best.id;
  }

  function bestReason(best, result) {
    var c = best.card;
    if (result.totalSpend <= 0) return '프리셋을 고르거나 각 칸에 이번 달 카드 소비를 넣으면 1년 순혜택을 계산해 드려요.';
    if (best.threshold > 0 && best.monthsCounted === 0) {
      return '전월실적 ' + fmt(best.threshold) + '을 못 채우거나 채우지 않는다고 가정해 혜택이 0원이에요. 그래도 연회비가 낮은 카드가 1위예요.';
    }
    var topGroup = null;
    best.breakdown.forEach(function (g) { if (!topGroup || g.amount > topGroup.amount) topGroup = g; });
    var parts = [];
    if (topGroup && topGroup.amount > 0) parts.push('가장 큰 혜택은 ' + topGroup.label + ' ' + fmt(topGroup.amount) + '(월)');
    if (best.monthsCounted === 6) parts.push('연 6개월만 전월실적을 채운다고 보고 6개월분만 계산했어요');
    if (best.monthsCounted === 12 && best.threshold > 0) parts.push('전월실적 ' + fmt(best.threshold) + ' 충족(산정 대상 ' + fmt(best.eligibleSpend) + ')');
    if (c.annual_fee === 0) parts.push('연회비 0원');
    if (parts.length === 0) return c.summary || '';
    return parts.join(' · ') + '.';
  }

  function verdictWord(v) { return v === 'gain' ? '이득' : v === 'loss' ? '손해' : '본전'; }

  function renderAiVerdict(result, dur) {
    var ai = result.aiTop;
    var best = result.best;
    var nameEl = $('ai-verdict-name');
    if (nameEl) nameEl.textContent = ai.card.name + (ai.card.kind === '체크카드' ? ' · 체크카드' : '');

    var word = verdictWord(result.verdict);
    var stamp = $('verdict-stamp');
    stamp.textContent = word;
    stamp.className = 'stamp ' + (result.verdict === 'gain' ? 'stamp-gain' : result.verdict === 'loss' ? 'stamp-loss' : 'stamp-even');
    stamp.setAttribute('aria-label', word + ' 판정');

    var amountEl = $('ai-verdict-amount');
    amountEl.className = 'num ' + (result.verdict === 'gain' ? 'gain' : result.verdict === 'loss' ? 'loss' : '');
    animateAmount(amountEl, ai.net, dur, signed);
    $('ai-verdict-tail').textContent = result.verdict === 'gain' ? '남아요 · 이득' : result.verdict === 'loss' ? '손해' : '본전이에요';

    var reasons = [];
    if (ai.threshold > 0 && !ai.enoughForThreshold) reasons.push('전월실적 ' + fmt(ai.threshold) + ' 미달 · 산정 대상 ' + fmt(ai.eligibleSpend) + '이라 혜택이 0원이에요.');
    else if (ai.threshold > 0 && ai.monthsCounted === 0) reasons.push('전월실적을 거의 못 채운다고 하셔서 혜택 0원으로 계산했어요.');
    else if (ai.threshold > 0 && ai.monthsCounted === 6) reasons.push('연 6개월만 전월실적을 채운다고 가정해 6개월분 혜택만 넣었어요.');
    if (ai.net > 0) reasons.push('연간 혜택 ' + fmt(ai.annualBenefit) + '이 연회비 ' + fmt(ai.annualFee) + '을 넘어요.');
    else if (ai.net < 0) reasons.push('연간 혜택 ' + fmt(ai.annualBenefit) + '이 연회비 ' + fmt(ai.annualFee) + '보다 ' + fmt(-ai.net) + ' 적어요.');
    else reasons.push('연간 혜택과 연회비가 같아요.');
    if (best.id !== ai.id) reasons.push('같은 소비로 ' + best.card.name + '이 ' + fmt(result.deltaVsBest) + ' 더 남아요.');
    else reasons.push('AI 1위가 내 소비 기준에서도 1위예요.');
    $('ai-verdict-reason').textContent = reasons.join(' ');

    $('ai-verdict-detail').textContent = '연간 혜택 ' + fmt(ai.annualBenefit) + ' − 연회비 ' + fmt(ai.annualFee) + ' = ' + signed(ai.net) +
      ' · 전월실적 산정 대상 ' + fmt(ai.eligibleSpend) + (ai.threshold > 0 ? ' / 기준 ' + fmt(ai.threshold) : ' / 기준 없음') +
      ' · 혜택 적용 ' + ai.monthsCounted + '개월';
  }

  function renderWhyAi(result) {
    var snap = state.snapshot;
    var ai = result.aiTop;
    var w = weekMeta();
    var matrix = snap.matrix || { surfaces: [], rows: [] };
    var row = null;
    for (var i = 0; i < matrix.rows.length; i += 1) {
      if (matrix.rows[i].name === ai.card.name) { row = matrix.rows[i]; break; }
    }
    var overall = (snap.tracked_overall || {})[ai.id];
    var rank = overall && overall.rank !== undefined ? overall.rank : 1;
    var score = overall && overall.score !== undefined ? overall.score : null;
    var scoreTxt = score !== null ? Number(score).toFixed(1) : '-';
    var mentioned = row && row.cells ? row.cells.filter(function (c) { return Number(c.mentions || 0) > 0; }).length : 0;
    var summary = 'GenRank ' + w.label + ' 종합 ' + rank + '위' + (score !== null ? ' · ' + scoreTxt + '점' : '');
    if (row && row.total) {
      summary += ' · 4주 ' + row.total.trials + '답변 중 ' + row.total.mentions + '회(' + (mentioned === 6 ? 'AI 6곳 모두' : 'AI 6곳 중 ' + mentioned + '곳') + ')';
    }
    var mix = (snap.citations && snap.citations.source_mix) || null;
    if (mix && mix.total_domain_responses > 0) {
      summary += ' · 인용 ' + mix.total_domain_responses + '건 중 카드사 공식 ' + mix.official + '건(' + pct(mix.official, mix.total_domain_responses) + '%)';
    }
    $('why-ai-summary').innerHTML = esc(summary) + ' <span class="chev" aria-hidden="true">▾</span>';

    $('why-ai-score').textContent = scoreTxt + '점 · 종합 ' + rank + '위';
    if (row && row.total) {
      $('why-ai-mentions').textContent = row.total.trials + '답변 중 ' + row.total.mentions + '회 · ' + (mentioned === 6 ? 'AI 6곳 모두' : 'AI 6곳 중 ' + mentioned + '곳');
      var modelRows = matrix.surfaces.map(function (s, idx) {
        var cell = (row.cells || [])[idx] || (row.cells || []).filter(function (c) { return c.model_id === s.model_id; })[0] || {};
        return '<tr><th scope="row">' + esc(s.name) + '</th><td class="num">' + (cell.mentions || 0) + ' / ' + (cell.trials || 0) + '</td></tr>';
      }).join('');
      $('why-ai-models').innerHTML = '<tbody>' + modelRows + '</tbody>';
    } else {
      $('why-ai-mentions').textContent = '언급 데이터 없음';
      $('why-ai-models').innerHTML = '';
    }

    if (mix && mix.total_domain_responses > 0) {
      var total = mix.total_domain_responses;
      var official = mix.official || 0;
      var comparison = mix.comparison || 0;
      var portal = mix.portal_community || 0;
      $('source-mix-text').textContent = '카드사 공식 ' + official + '건(' + pct(official, total) + '%) · 비교사이트·매체 ' + comparison + '건(' + pct(comparison, total) + '%) · 포털·블로그·커뮤니티 ' + portal + '건(' + pct(portal, total) + '%) · 이번 주 신용카드 답변 인용 ' + total + '건';
      var doms = (snap.citations.domains || []).slice(0, 6).map(function (d) { return d.domain + ' ' + d.responses; });
      $('source-mix-top').textContent = '많이 본 곳: ' + doms.join(' · ');
    } else {
      $('source-mix-text').textContent = '이번 주 인용 출처 데이터가 없어요.';
      $('source-mix-top').textContent = '';
    }

    var ev = (snap.evidence || {})[ai.id];
    if (ev) {
      var pctOfficial = ev.cited_total > 0 ? Math.round((ev.citation_groups.official / ev.cited_total) * 1000) / 10 : 0;
      var topDoms = (ev.top_domains || []).slice(0, 4).map(function (d) { return d.domain + ' ' + d.count; }).join(' · ');
      $('why-ai-card-evidence').textContent = '‘' + ai.card.name + '’를 언급한 이번 주 답변 ' + ev.answers_mentioning + '건(전체 ' + ev.answers_measured + '건)이 인용한 ' +
        ev.cited_total + '건 중 카드사 공식 ' + ev.citation_groups.official + '건(' + pctOfficial + '%) · 비교사이트·매체 ' + ev.citation_groups.comparison +
        '건 · 포털·블로그·커뮤니티 ' + ev.citation_groups.portal_community + '건 · 많이 본 곳: ' + topDoms;
    } else {
      $('why-ai-card-evidence').textContent = '이 카드 근거 데이터가 없어요.';
    }

    var fq = null;
    (snap.questions || []).forEach(function (q) { if (!fq && q.text && q.text.indexOf('사회초년생') >= 0) fq = q; });
    if (fq && fq.top && fq.top.length) {
      var top3 = fq.top.slice(0, 3).map(function (t) { return t.name + ' ' + t.mentions_4w + '회(' + t.models + '개 AI)'; }).join(' · ');
      $('first-question').textContent = '“' + fq.text + '” 4주 언급: ' + top3;
    } else {
      $('first-question').textContent = '';
    }
  }

  function deltaTag(overall) {
    if (!overall || typeof overall.previous_rank !== 'number' || overall.previous_rank === overall.rank) return '';
    var d = overall.previous_rank - overall.rank;
    return '<span class="tag num">' + (d > 0 ? '▲' + d : '▼' + Math.abs(d)) + ' · ' + overall.previous_rank + '→' + overall.rank + '</span>';
  }

  function lineMath(line) {
    if (line.kind === 'per_liter') {
      var fu = '기준 주유 ' + fmt(line.base);
      if (line.share !== 1) fu += ' × ' + shareText(line.share) + ' 가정';
      fu += ' ÷ ' + fmt(line.pricePerLiter) + '/ℓ × ' + fmt(line.wonPerLiter) + '/ℓ';
      return fu;
    }
    if (line.kind === 'tiered_benefit') {
      return '기준 ' + fmt(line.base) + ' × ' + pctText(line.firstRate) + '(한도 ' + fmt(line.firstCap) + ') 초과분 × ' + pctText(line.thenRate);
    }
    var s = '기준 ' + fmt(line.base) + ' × ' + pctText(line.rate);
    if (line.share !== 1) s += ' × ' + shareText(line.share) + ' 가정';
    return s;
  }

  function barHtml(c, maxAbs) {
    var scale = maxAbs > 0 ? Math.min(1, Math.abs(c.net) / maxAbs) : 0;
    var cls = c.net > 0 ? 'pos' : c.net < 0 ? 'neg' : 'zero';
    var target = scale.toFixed(4);
    return '<div class="ledger-bar" aria-hidden="true">' +
      '<div class="bar-track">' +
        '<span class="bar-axis"></span>' +
        '<span class="bar-fill ' + cls + '" data-scale="' + target + '" style="--scale:' + target + '"></span>' +
      '</div>' +
      '<div class="bar-scale num">' +
        '<span class="bar-neg' + (c.net < 0 ? ' neg-on' : '') + '">연회비 초과 손실</span>' +
        '<span class="bar-zero">0원</span>' +
        '<span class="bar-pos">+ 순혜택</span>' +
      '</div>' +
    '</div>';
  }

  function renderLedger(result) {
    var snap = state.snapshot;
    var tracked = snap.tracked_overall || {};
    var maxAbs = 0;
    result.sorted.forEach(function (c) { if (Math.abs(c.net) > maxAbs) maxAbs = Math.abs(c.net); });
    var html = result.sorted.map(function (c, idx) {
      var card = c.card;
      var overall = tracked[c.id] || null;
      var tags = [];
      if (c.id === result.bestId) tags.push('<span class="tag tag-best">내 소비 1위</span>');
      if (c.id === result.aiTopId) tags.push('<span class="tag tag-ai">AI 1위</span>');
      if (c.threshold > 0 && !c.enoughForThreshold) tags.push('<span class="tag">전월실적 ' + fmt(c.threshold) + ' 미달</span>');
      else if (c.threshold > 0 && state.performance === 'no') tags.push('<span class="tag">전월실적 못 채움 가정</span>');
      else if (c.threshold > 0 && c.monthsCounted === 6) tags.push('<span class="tag">연 6개월만 충족 가정</span>');
      if (c.threshold === 0) tags.push('<span class="tag">무실적</span>');
      var dt = deltaTag(overall);
      if (dt) tags.push(dt);
      var netClass = c.net > 0 ? 'pos' : c.net < 0 ? 'neg' : '';

      var groupsHtml = c.breakdown.map(function (g) {
        var gPaid = g.paid;
        var h = '<div class="steps-group">' +
          '<div class="steps-group-head"><span class="lbl">' + esc(g.label) + '</span><span class="amt num">' + (gPaid ? '+ ' + fmt(g.amount) : '₩0') + '</span></div>';
        (g.lines || []).forEach(function (line) {
          var sub = lineMath(line);
          if (line.ruleCap !== null && line.ruleCap !== undefined) {
            sub += line.ruleCapApplied
              ? ' · 월 한도 ' + fmt(line.ruleCap) + ' 적용(계산 ' + fmt(line.rawAmount) + ' → ' + fmt(line.amount) + ')'
              : ' · 월 한도 ' + fmt(line.ruleCap) + ' · 계산 ' + fmt(line.rawAmount);
          }
          if (line.perTxCap !== null && line.perTxCap !== undefined) sub += ' · 건당 한도 ' + fmt(line.perTxCap) + ' 미반영(월 합산 기준)';
          h += '<div class="steps-line">' +
            '<span class="lbl">' + esc(line.label) + '</span>' +
            '<span class="amt num">' + (gPaid ? '+ ' + fmt(line.amount) : '₩0') + '</span>' +
            '<span class="sub">' + esc(sub) + '</span>' +
            (line.note ? '<span class="sub">' + esc(line.note) + '</span>' : '') +
            '</div>';
        });
        if (g.cap !== null && g.cap !== undefined) {
          h += '<div class="steps-cap">그룹 월 한도 ' + fmt(g.cap) + (g.capApplied ? ' 적용: 계산 ' + fmt(g.raw) + ' → ' + fmt(g.amount) : ' · 미적용(계산 ' + fmt(g.raw) + ')') + '</div>';
        }
        if (!gPaid) h += '<div class="steps-cap">전월실적 미충족으로 이 그룹 혜택은 0원으로 계산했어요.</div>';
        if (g.note) h += '<p class="steps-note">' + esc(g.note) + '</p>';
        h += '</div>';
        return h;
      }).join('');

      var perfLine = c.threshold > 0
        ? '<div class="steps-cap"><b>전월실적</b> ' + (c.enoughForThreshold ? (c.performanceMet ? '충족' : '미적용') : '미달') + ' · 기준 ' + fmt(c.threshold) + ' · 산정 대상 ' + fmt(c.eligibleSpend) + (c.excludedSpend > 0 ? ' (제외 ' + fmt(c.excludedSpend) + ')' : '') + ' · 혜택 적용 ' + c.monthsCounted + '개월. ' + esc(card.performance.note || '') + '</div>'
        : '<div class="steps-cap"><b>전월실적</b> 조건 없음 · ' + esc(card.performance.note || '') + '</div>';

      var feeNote = '';
      if (card.annual_fee_note || (card.annual_fee_options && card.annual_fee_options.length)) {
        var feeText = '연회비: ' + (card.annual_fee_note || '');
        if (card.annual_fee_options && card.annual_fee_options.length > 1) {
          feeText += ' 선택지: ' + card.annual_fee_options.map(function (o) { return o.label + ' ' + fmt(o.amount); }).join(' / ');
        }
        if (card.annual_fee_basis) feeText += ' · ' + card.annual_fee_basis;
        feeText = feeText.replace(/\s*—\s*/g, ' · ');
        feeNote = '<p class="steps-note">' + esc(feeText) + '</p>';
      }

      var sourceLinks = (card.sources || []).map(function (s) {
        return '<div class="source-row"><a class="source-link" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + ' ↗</a> <span class="src-date">확인 ' + esc(s.checked_at) + '</span></div>';
      }).join('');

      var row = '<article class="ledger-row' + (c.id === result.bestId ? ' is-best' : '') + (c.id === result.aiTopId ? ' is-aitop' : '') + '"' +
        ' data-card-id="' + esc(c.id) + '" data-rank="' + (idx + 1) + '" data-net="' + c.net + '" data-annual-benefit="' + c.annualBenefit + '"' +
        ' data-annual-fee="' + c.annualFee + '" data-monthly-benefit="' + c.monthlyBenefit + '" data-months="' + c.monthsCounted + '">' +
        '<div class="ledger-main">' +
          '<div class="ledger-rank">' +
            '<span class="rank-num num">' + (idx + 1) + '</span>' +
            (idx === 0
              ? '<svg class="pencil-circle" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
                  '<path pathLength="1" d="M20 5.5 C31 4.6 36.6 12.4 35.4 21 C34.2 30.6 27 35.4 17.8 34.6 C8.6 33.8 4.4 27.2 5.4 18.2 C6.4 9.4 14.4 4.8 22 5.6 C26 6 29 7.4 31.2 9.4"></path>' +
                '</svg>'
              : '') +
          '</div>' +
          '<div class="ledger-info">' +
            '<div class="ledger-name">' + esc(card.name) + '</div>' +
            '<div class="ledger-meta num">' + esc(card.issuer) + ' · ' + esc(card.kind) + ' · GenRank 종합 ' + (overall ? overall.rank + '위' : '순위 밖') + '</div>' +
            '<div class="ledger-badges">' + tags.join('') + '</div>' +
          '</div>' +
          '<div class="ledger-net-box">' +
            '<div class="ledger-net-label">1년 순혜택</div>' +
            '<div class="ledger-net num ' + netClass + '">' + signed(c.net) + '</div>' +
          '</div>' +
        '</div>' +
        barHtml(c, maxAbs) +
        '<div class="ledger-parts num">' +
          '<span><b>연간 혜택</b>' + fmt(c.annualBenefit) + '</span>' +
          '<span><b>연회비</b>' + fmt(c.annualFee) + '</span>' +
          '<span><b>월 혜택</b>' + fmt(c.monthlyBenefit) + '</span>' +
          '<span><b>적용 개월</b>' + c.monthsCounted + '개월</span>' +
        '</div>' +
        '<details class="calc-steps acc-details">' +
          '<summary class="acc-summary">계산 과정: 월 혜택 ' + fmt(c.monthlyBenefit) + ' × ' + c.monthsCounted + '개월 − 연회비 ' + fmt(c.annualFee) + ' = ' + signed(c.net) + ' <span class="chev" aria-hidden="true">▾</span></summary>' +
          '<div class="acc"><div class="acc-inner steps-body">' +
            (groupsHtml || '<p class="steps-note">계산에 반영된 혜택 항목이 없어요.</p>') +
            perfLine +
            feeNote +
            '<div class="steps-total"><span>연간 혜택 ' + fmt(c.annualBenefit) + ' − 연회비 ' + fmt(c.annualFee) + '</span><span class="amt num">' + signed(c.net) + '</span></div>' +
            '<div class="steps-sources">' + sourceLinks + '</div>' +
          '</div></div>' +
        '</details>' +
      '</article>';
      if (idx === 4) row = '<div class="fold fold-mid" aria-hidden="true"></div>' + row;
      return row;
    }).join('');
    $('ledger').innerHTML = html;
    markDetailsReady();

    // 0원 기준 수평 막대: 0에서 목표 길이까지 부드럽게 자라남
    if (!prefersReduced()) {
      var fills = $('ledger').querySelectorAll('.bar-fill');
      for (var i = 0; i < fills.length; i += 1) {
        fills[i].style.setProperty('--scale', '0');
      }
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          for (var j = 0; j < fills.length; j += 1) {
            var f = fills[j];
            if (f.dataset.scale) f.style.setProperty('--scale', f.dataset.scale);
          }
        });
      });
    }
  }

  function renderNextWeek() {
    var snap = state.snapshot;
    var w = weekMeta();
    var movers = snap.movers || [];
    $('movers').innerHTML = movers.map(function (m) {
      return '<li class="mover-item"><span class="mover-name">' + esc(m.name) + '</span> <span class="rank num">' + m.previous_rank + '→' + m.rank + '</span> <span class="' + (m.delta > 0 ? 'up' : 'down') + ' num">' + (m.delta > 0 ? '▲' + m.delta : '▼' + Math.abs(m.delta)) + '</span></li>';
    }).join('') || '<li class="mover-item">이번 주 순위 변동이 없어요.</li>';

    var lastWeek = storeGet(LS_WEEK, null);
    var banner = $('new-week-banner');
    if (lastWeek && w.start && lastWeek !== w.start) {
      banner.hidden = false;
      banner.textContent = '새 측정 주 ' + w.label + ' (' + w.start + ')가 나왔어요! 지난 방문(' + lastWeek + ') 이후 순위 변동 ' + movers.length + '건 · 저장해 둔 내 소비로 다시 계산했어요.';
    } else {
      banner.hidden = true;
      banner.textContent = '';
    }
    if (w.start) storeSet(LS_WEEK, w.start);

    var note = $('saved-note');
    note.textContent = state.savedLoaded
      ? '지난 방문에서 저장한 소비와 전월실적 설정을 이 브라우저(localStorage)에서 불러왔어요. 서버로 보내지 않습니다. 다음 주 새 측정 주가 나오면 이 화면에서 순위 변동을 알려 드려요.'
      : '입력한 소비와 전월실적 설정은 이 기기의 브라우저(localStorage)에만 저장돼요. 서버로 보내지 않습니다. 다음 주에 다시 열면 저장한 소비로 새 측정 주를 계산해 드려요.';
  }

  function renderSticky(result) {
    var best = result.best;
    var word = verdictWord(result.verdict);
    $('sticky-card').textContent = best.card.name + (best.card.kind === '체크카드' ? ' · 체크카드' : '');
    $('sticky-net').textContent = signed(best.net);
    var ss = $('sticky-stamp');
    ss.textContent = word;
    ss.className = 'sticky-stamp' + (result.verdict === 'even' ? ' stamp-even' : '');
    var bar = $('sticky-result');
    bar.hidden = false;
    bar.setAttribute('aria-label', '판정서로 이동. 내 소비 1년 순혜택 1위 ' + best.card.name + ' ' + signed(best.net) + ', GenRank 1위 판정 ' + word);
  }

  // ─────────────────────────── 모션 트리거(값이 바뀐 순간에만) ───────────────────────────
  function triggerMotion(result, first, bestChanged) {
    var verdictChanged = state.lastVerdict !== null && state.lastVerdict !== result.verdict;
    if (first || verdictChanged || bestChanged) playStamp();
    if (first || bestChanged) playUnderline();
  }
  function playStamp() {
    var el = $('verdict-stamp');
    if (!el) return;
    el.classList.remove('is-stamping');
    if (prefersReduced()) return;
    void el.offsetWidth;
    el.classList.add('is-stamping');
    clearTimeout(stampTimer);
    stampTimer = setTimeout(function () { el.classList.remove('is-stamping'); }, 340);
  }
  function playUnderline() {
    var u = $('best-underline');
    if (!u) return;
    u.classList.remove('is-drawing');
    if (prefersReduced()) return;
    void u.offsetWidth;
    u.classList.add('is-drawing');
    clearTimeout(underTimer);
    underTimer = setTimeout(function () { u.classList.remove('is-drawing'); }, 760);
  }
  function scheduleLiveSummary(result, dur) {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () {
      var best = result.best;
      var ai = result.aiTop;
      $('live-summary').textContent = '내 소비 기준 1년 순혜택 1위 ' + best.card.name + ' ' + signed(best.net) + '. GenRank 1위 ' + ai.card.name + ' 판정 ' + verdictWord(result.verdict) + ' ' + signed(ai.net) + '.';
    }, (dur || 0) + 40);
  }

  function renderStatic() {
    var rules = state.rules;
    var meta = rules.meta || {};
    $('rules-basis').textContent = '카드 혜택 기준일 ' + meta.basis_date + ' · 카드사 공식 상품 페이지 직접 확인 · 추정치이며 카드사 공식 약관·상품설명서가 우선합니다.';
    $('basis-disclaimer').textContent = meta.disclaimer || '';
    $('assumption-list').innerHTML = (meta.assumption_notes || []).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    $('source-list').innerHTML = rules.cards.map(function (card) {
      var links = (card.sources || []).map(function (s) {
        return '<div class="source-row"><a class="source-link" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + ' ↗</a> <span class="src-date">확인 ' + esc(s.checked_at) + '</span></div>';
      }).join('');
      return '<div class="source-item" data-source-card="' + esc(card.id) + '"><b>' + esc(card.name) + '</b>' + links + '</div>';
    }).join('');
    if (state.snapshot && state.snapshot.week) setIssueWeek();
  }

  // ─────────────────────────── 최신화/상태 ───────────────────────────
  function isStaleSnapshot(snap) {
    try {
      var w = snap.week.week_start; // Sunday (KST)
      if (!w) return false;
      var start = new Date(w + 'T00:00:00+09:00').getTime();
      var now = Date.now();
      return (now - start) > 9 * 24 * 3600 * 1000;
    } catch (e) { return false; }
  }

  function refresh() {
    if (state.refreshing) return Promise.resolve();
    state.refreshing = true;
    var slowTimer = window.setTimeout(function () {
      if (state.refreshing) setBanner('loading', '최신 측정 주를 불러오는 중… (응답이 느려요. 지금 화면 숫자는 이번 주 스냅샷 기준이에요)', false);
    }, 1200);
    var url = SNAP_URL + '?ts=' + Date.now();
    return window.fetch(url, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (snap) {
        if (!snap || !snap.week || !Array.isArray(snap.rankings_top)) throw new Error('스냅샷 형식 오류');
        var prevStart = state.snapshot && state.snapshot.week ? state.snapshot.week.week_start : null;
        var changed = prevStart && snap.week.week_start !== prevStart;
        state.snapshot = snap;
        state.fatalMode = false;
        hideBanner();
        if (changed) {
          setBanner('ok', '새 측정 주 ' + snap.week.week_label + ' (' + snap.week.week_start + ') 반영했어요.', false);
        } else if (isStaleSnapshot(snap)) {
          state.mock = 'stale';
          setBanner('stale', '(' + snap.week.week_label + ' · ' + snap.week.week_start + ') 기준으로 표시 중 · 새 측정 주가 아직 올라오지 않았어요.', true);
        }
        renderAll();
      })
      .catch(function (err) {
        state.mock = 'error';
        var w = weekMeta();
        var reason = err && err.message ? String(err.message).replace(/[<>]/g, '') : 'network';
        var msg = state.snapshot
          ? '최신 데이터를 불러오지 못했어요(API 오류: ' + reason + '). 이번 주 스냅샷(' + w.label + ' · ' + w.start + ')으로 계산합니다.'
          : '최신 데이터를 불러오지 못했어요. 저장된 스냅샷도 없어 계산할 수 없어요.';
        setBanner('error', msg, true);
        if (!state.snapshot) showFatal(); else renderAll();
      })
      .then(function () {
        window.clearTimeout(slowTimer);
        state.refreshing = false;
      });
  }

  function onRetry() {
    state.mock = null;
    state.emptyMode = false;
    if (state.snapshot && state.rules) {
      state.fatalMode = false;
      hideBanner();
      renderAll();
    }
    refresh();
  }

  // ─────────────────────────── 시작 ───────────────────────────
  function init() {
    var params = new URLSearchParams(window.location.search);
    state.mock = params.get('mock');
    document.addEventListener('click', onDocumentClick);
    bindModal();

    if (!state.rules) {
      showFatal();
      return;
    }
    buildInputs();
    renderStatic();

    if (!loadSavedInputs()) {
      var p = findPreset('starter');
      state.spend = Object.assign({}, p.spend);
      state.performance = p.performance || 'yes';
      markPresetPressed('starter');
    } else {
      markPresetPressed(null);
    }
    syncInputsFromState();
    markDetailsReady();

    if (state.mock === 'fatal') {
      showFatal();
      return;
    }
    if (!state.snapshot) {
      showFatal();
      refresh();
      return;
    }
    if (state.mock === 'empty') {
      state.emptyMode = true;
      showEmpty();
      return;
    }
    if (state.mock === 'slow') {
      state.slowMode = true;
      showSkeleton();
      window.setTimeout(function () {
        state.slowMode = false;
        hideSkeleton();
        hideBanner();
        renderAll();
      }, 2200);
      return;
    }
    if (state.mock === 'error') {
      var w = weekMeta();
      setBanner('error', '최신 데이터를 불러오지 못했어요(API 오류 503). 이번 주 스냅샷(' + w.label + ' · ' + w.start + ')으로 계산합니다.', true);
      renderAll();
      return;
    }
    if (state.mock === 'stale') {
      var w2 = weekMeta();
      setBanner('stale', '(' + w2.prev + ') 기준으로 표시 중 · 최신 측정 주를 불러오지 못했어요.', true);
      renderAll();
      return;
    }
    renderAll();
    refresh();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
