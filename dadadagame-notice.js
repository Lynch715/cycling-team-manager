(() => {
  'use strict';

  const storageKey = 'dadadagame:player-notice:2026-12-01:dismissed';
  const elementId = 'dadadagame-player-notice';
  try {
    if (localStorage.getItem(storageKey) === 'yes') return;
  } catch {
    // The notice can still be closed when storage is unavailable.
  }

  function showNotice() {
    if (document.getElementById(elementId)) return;
    const host = document.createElement('div');
    if (typeof host.attachShadow !== 'function') return;
    host.id = elementId;
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        dialog {
          box-sizing: border-box;
          width: min(35rem, calc(100% - 1.5rem));
          max-width: none;
          max-height: calc(100% - 1.5rem);
          max-height: calc(100dvh - 1.5rem - env(safe-area-inset-top) - env(safe-area-inset-bottom));
          margin: auto;
          padding: 0;
          overflow: auto;
          border: 1px solid #d9e0d9;
          border-radius: 1rem;
          background: #fffdf8;
          color: #25332d;
          color-scheme: light;
          font: 1rem/1.65 system-ui, -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
          box-shadow: 0 0.75rem 3rem #06191140;
          overscroll-behavior: contain;
        }
        dialog::backdrop { background: #0c211dd1; }
        article { padding: clamp(1rem, 4.5vw, 1.65rem); border-top: 0.30rem solid #2b6253; }
        h2 { margin: 0 0 0.9rem; color: #164638; font-size: 1.45rem; line-height: 1.3; }
        p { margin: 0.72rem 0; }
        a { color: #176450; font-weight: 650; text-underline-offset: 0.18em; overflow-wrap: anywhere; }
        .contact { padding: 0.68rem 0.8rem; background: #eef3ec; border-radius: 0.55rem; }
        ol { margin: 0.35rem 0 0.9rem; padding-inline-start: 1.55rem; }
        li + li { margin-block-start: 0.3rem; }
        footer { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.5rem; margin-block-start: 1rem; }
        button {
          min-height: 2.75rem;
          padding: 0.42rem 0.8rem;
          border: 1px solid #2b6253;
          border-radius: 0.5rem;
          background: #fffdf8;
          color: #164638;
          font: inherit;
          font-weight: 650;
          cursor: pointer;
        }
        button[value="close"] { background: #2b6253; color: #fff; }
        :focus-visible { outline: 3px solid #9d581d; outline-offset: 3px; }
      </style>
      <dialog lang="zh-CN" aria-labelledby="notice-title">
        <article>
          <h2 id="notice-title" tabindex="-1" autofocus>游戏发布与购买公告</h2>
          <p>由于一群来自于黑龙江的同行，用小号购买本人的游戏，再低价转售，同时还对原创作者的店铺打差评，所以计划将所有游戏发布到个人游戏网站<a href="https://dadadagame.com/" target="_blank" rel="noopener noreferrer">dadadagame.com</a>，在这群黑龙江人手里买游戏的朋友，半个月后将无法正常使用。</p>
          <p>在我手里购买的朋友，可以凭借购买记录领取对应作品的激活码，外加赠送一款游戏。</p>
          <p class="contact">本人的游戏只在闲鱼【模拟游戏大全】和小红书【模拟游戏大全】发售。<br>交流QQ群：<strong>564813323</strong>。</p>
          <p>在盗版商那里买了游戏的朋友：</p>
          <ol>
            <li>申请退款，保护自己的权益</li>
            <li>确认收货给个差评，可以免费找我领取一个游戏。</li>
          </ol>
          <footer>
            <button type="button" value="dismiss">下次不再弹出</button>
            <button type="button" value="close">知道了</button>
          </footer>
        </article>
      </dialog>`;

    const dialog = shadow.querySelector('dialog');
    if (typeof dialog.showModal !== 'function') return;
    const close = () => dialog.close();
    dialog.addEventListener('close', () => host.remove(), { once: true });
    for (const type of ['keydown', 'keyup']) {
      dialog.addEventListener(type, (event) => event.stopPropagation());
    }
    shadow.querySelector('[value="close"]').addEventListener('click', close);
    shadow.querySelector('[value="dismiss"]').addEventListener('click', () => {
      try {
        localStorage.setItem(storageKey, 'yes');
      } catch {
        // The current dialog still closes if persistence is blocked.
      }
      close();
    });

    document.body.append(host);
    dialog.showModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showNotice, { once: true });
  } else {
    showNotice();
  }
})();
