// 更新：⚔️⚔️⚔️Codex⚔️⚔️⚔️ 2026-12-05
/* KOBATO BOOKS カウンター（コピー受付カウンター v1.2.0 の「訪問」と「記事へ」に送る）
 * 訪問時はアプリ名、流入経路、ロボット判定（0か1）を送ります。
 * 記事リンクを押したときはアプリ名とクリック位置を送ります。個人情報は送りません。
 * 同じ人が同じタブで開き直しても、1回の訪問につき1カウント。
 * 経路は URL の ?from=xxx が最優先。無ければ直前のページ（note・YouTubeなど）から判断。
 *
 * 身内の分を数えない：?from=me で一度開くと、その端末（ブラウザ）からは数えなくなる。
 * ?from=me-off で開くと元に戻る。印はこのサイトのブラウザ保存領域（localStorage）に残る。 */
(function () {
  var NOCOUNT_KEY = 'kb-nocount';
  try {
    var ENDPOINT = 'https://script.google.com/macros/s/AKfycbzrkCp2Zp3D41NZD4qQwoQF5GgClTA6rcJWAfsGga6aotfN_QcaBosELcPTfWXM5at-/exec';
    var APP = window.KB_COUNTER_APP || appFromPath(location.pathname);
    if (!APP || location.protocol.indexOf('http') !== 0) return;

    var q = new URLSearchParams(location.search).get('from');
    document.addEventListener('click', recordArticleClick);
    document.addEventListener('auxclick', recordArticleClick);
    if (q === 'me') { setNoCount(true); toast('この端末からの訪問は数えないようにしました'); return; }
    if (q === 'me-off') { setNoCount(false); toast('この端末からの訪問を、また数えるようにしました'); return; }
    if (isNoCount()) return;

    var key = 'kb-visit-' + APP;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');

    fetch(ENDPOINT + '?visit=' + encodeURIComponent(APP) + '&from=' + encodeURIComponent(visitFrom()) +
      '&bot=' + (isBot() ? '1' : '0'),
      { mode: 'no-cors', cache: 'no-store', keepalive: true }).catch(function () {});
  } catch (e) { /* 数えられなくてもアプリには影響させない */ }

  function isBot() {
    try {
      return navigator.webdriver === true || /bot|crawl|spider|slurp|headless|lighthouse/i.test(navigator.userAgent);
    } catch (e) {
      return false;
    }
  }

  function recordArticleClick(event) {
    if (event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;
    if (!(event.target instanceof Element)) return;
    var link = event.target.closest('[data-kb-note-placement] > a[href]');
    if (!link) return;
    var placement = link.parentElement.getAttribute('data-kb-note-placement');
    if (placement !== 'menu' && placement !== 'end') return;
    if (q === 'me' || isNoCount()) return;

    // GAS の「記事へ」に送る。訪問のセッション単位の重複除外は使わない。
    fetch(ENDPOINT + '?article=' + encodeURIComponent(APP) + '&placement=' + encodeURIComponent(placement),
      { mode: 'no-cors', cache: 'no-store', keepalive: true }).catch(function () {});
  }

  function isNoCount() { try { return localStorage.getItem(NOCOUNT_KEY) === '1'; } catch (e) { return false; } }
  function setNoCount(on) { try { if (on) localStorage.setItem(NOCOUNT_KEY, '1'); else localStorage.removeItem(NOCOUNT_KEY); } catch (e) {} }

  function toast(text) {
    function show() {
      var d = document.createElement('div');
      d.textContent = text;
      d.setAttribute('role', 'status');
      d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;' +
        'background:#2b4a5e;color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;' +
        'box-shadow:0 4px 14px rgba(0,0,0,.2);max-width:90vw;text-align:center';
      document.body.appendChild(d);
      setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 3500);
    }
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  }

  // 講義アプリ用：/lecture35/ → lecture35、/lecture35/detail/ → lecture35-detail、/ → lecture-top
  function appFromPath(path) {
    var m = path.match(/\/lecture(\d{1,3})\/(detail\/)?/);
    if (m) return 'lecture' + m[1] + (m[2] ? '-detail' : '');
    if (path === '/' || path === '/index.html') return 'lecture-top';
    return '';
  }

  function visitFrom() {
    var q = new URLSearchParams(location.search).get('from');
    if (q) return q;
    var r = document.referrer || '';
    if (!r) return '';
    var host = '';
    try { host = new URL(r).hostname; } catch (e) { return ''; }
    if (host === location.hostname) return 'site';
    if (/(^|\.)note\.com$/.test(host)) return 'note';
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) return 'youtube';
    if (/(^|\.)(t\.co|x\.com|twitter\.com)$/.test(host)) return 'x';
    if (/(^|\.)instagram\.com$/.test(host)) return 'instagram';
    if (/(^|\.)tiktok\.com$/.test(host)) return 'tiktok';
    if (/(^|\.)line\.me$/.test(host)) return 'line';
    if (/(^|\.)(google\.|bing\.com|yahoo\.co\.jp)/.test(host)) return 'search';
    return 'other';
  }
})();
