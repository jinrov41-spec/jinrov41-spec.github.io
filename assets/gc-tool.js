/**
 * GoatCounter bootstrap for the free web tools.
 *
 * Loads after the static <script data-goatcounter ... data-goatcounter-settings='{"no_onload": true}'>
 * tag in each tool page. It sends only an anonymous page path, utm_* campaign
 * keys (if any), referrer (query stripped) and static click-event slugs.
 *
 * Why the patch: several tools keep shared calculator inputs in the URL query
 * string (?pay=..., ?b=birthday, ?d=subscriptions...). GoatCounter's default
 * get_data() would copy location.search into `p` and `q`, so we strip every
 * query key except utm_source/medium/campaign/term/content before counting.
 */
(function () {
  'use strict';
  if (window.__gcToolBooted) return;
  window.__gcToolBooted = true;

  var SAFE_QUERY_KEY = /^utm_(source|medium|campaign|term|content)$/i;

  function safeQuery(search) {
    if (!search) return '';
    var kept = new URLSearchParams();
    try {
      new URLSearchParams(search).forEach(function (value, key) {
        if (SAFE_QUERY_KEY.test(key)) kept.append(key, value);
      });
    } catch (e) {
      return '';
    }
    var text = kept.toString();
    return text ? '?' + text : '';
  }

  function stripQuery(url) {
    if (!url) return '';
    try {
      var parsed = new URL(url, location.href);
      parsed.search = '';
      parsed.hash = '';
      return parsed.toString();
    } catch (e) {
      return '';
    }
  }

  function patch() {
    var gc = window.goatcounter;
    if (!gc || typeof gc.get_data !== 'function') return false;
    if (gc.__privacyPatched) return true;
    var original = gc.get_data;
    gc.get_data = function (vars) {
      var data = original.call(gc, vars || {});
      var query = safeQuery(location.search);
      if (typeof data.p === 'string') {
        var basePath = data.p.split('?')[0].split('#')[0];
        data.p = data.e ? basePath : basePath + query;
      }
      data.q = query;
      if (data.r) data.r = stripQuery(data.r);
      return data;
    };
    gc.__privacyPatched = true;
    return true;
  }

  function countOnce() {
    if (!patch()) return false;
    var gc = window.goatcounter;
    try { gc.count(); } catch (e) {}
    if (!gc.no_events && typeof gc.bind_events === 'function') {
      try { gc.bind_events(); } catch (e) {}
    }
    return true;
  }

  function init() {
    if (countOnce()) return;
    var tag = document.querySelector('script[data-goatcounter]');
    var done = false;
    function attempt() {
      if (!done && countOnce()) done = true;
    }
    if (tag) tag.addEventListener('load', attempt);
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      attempt();
      if (done || tries >= 120) clearInterval(timer);
    }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
