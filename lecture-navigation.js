// 作成：⚔️⚔️⚔️Codex⚔️⚔️⚔️ 2026-12-05
import { noteLinks } from './data/note-links.js';

const appVersion = '1.0.0';
const lastUpdated = '2026-12-05';

const lecture = location.pathname.match(/\/lecture(\d+)(?:\/|$)/);
const main = document.querySelector('main');

if (lecture && main) {
  const menu = document.createElement('details');
  menu.className = 'kb-lecture-menu';
  menu.innerHTML = `
    <summary aria-label="メニュー">☰</summary>
    <div class="kb-lecture-menu-panel">
      <p class="kb-note" data-kb-note-placement="menu">記事は近日公開</p>
      <details class="kb-lecture-about">
        <summary>このアプリについて</summary>
        <p>バージョン <span></span><br>最終更新日 <time></time></p>
      </details>
    </div>`;
  menu.querySelector('span').textContent = appVersion;
  const updated = menu.querySelector('time');
  updated.dateTime = lastUpdated;
  updated.textContent = lastUpdated;
  main.prepend(menu);

  const articleUrl = noteLinks[lecture[1]];
  if (articleUrl) {
    for (const slot of main.querySelectorAll('[data-kb-note-placement]')) {
      const link = document.createElement('a');
      link.href = articleUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'この回の記事をnoteで読む';
      slot.replaceChildren(link);
    }
  }
}
