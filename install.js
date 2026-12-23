'use strict';
{
/* Offline copy, and the "put me on your Home Screen" page a phone browser sees first. */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
if (installed) navigator.storage?.persist?.().catch(() => {});
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), droid = /Android/.test(navigator.userAgent);
let ask = null, box = null, L = Math.max(0, ['kk', 'ru', 'en'].indexOf((() => { try { return JSON.parse(localStorage.getItem('bagdar-ui') || '{}').lang; } catch { return ''; } })()));
const share = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8.500 7.500 12 4l3.500 3.500M7 11H6a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-1"/></svg>';
const T = {
  h: ['Sana-ны телефонға орнату', 'Установить Sana на телефон', 'Install Sana on your phone'],
  p: ['Бір минут алады. Содан кейін Sana басты экраннан бөлек қолданба болып, интернетсіз де ашылады.', 'Займёт минуту. После этого Sana открывается с экрана «Домой» как отдельное приложение, даже без интернета.', 'It takes a minute. After that Sana opens from your Home Screen as its own app, even offline.'],
  ios: [
    [`Safari-де «Бөлісу» ${share} батырмасын басыңыз. Көрінбесе, ол адрес жолағының жанындағы мәзірде`, 'Тізімнен «На экран “Домой”» (Add to Home Screen) таңдаңыз', '«Добавить» (Add) басыңыз да, Sana-ны жаңа иконкадан ашыңыз'],
    [`В Safari нажмите «Поделиться» ${share}. Если кнопки не видно, она в меню рядом с адресной строкой`, 'Выберите в списке «На экран “Домой”»', 'Нажмите «Добавить» и откройте Sana с новой иконки'],
    [`In Safari tap Share ${share}. If you can’t see it, look in the menu next to the address bar`, 'Choose Add to Home Screen in the list', 'Tap Add, then open Sana from the new icon']],
  droid: [
    ['Chrome мәзірін (⋮) ашыңыз', '«Установить приложение» немесе «Добавить на главный экран» таңдаңыз', 'Sana-ны жаңа иконкадан ашыңыз'],
    ['Откройте меню Chrome (⋮)', 'Выберите «Установить приложение» или «Добавить на главный экран»', 'Откройте Sana с новой иконки'],
    ['Open the Chrome menu (⋮)', 'Choose Install app or Add to Home screen', 'Open Sana from the new icon']],
  now: ['Орнату', 'Установить', 'Install'],
  n: ['Жазбаларды орнатқаннан кейін ғана бастаңыз: браузердегі дерек қолданбаға өзі көшпейді.', 'Начинайте вести записи после установки: данные из браузера сами в приложение не переходят.', 'Start adding things after you install: what you write in the browser doesn’t move to the app by itself.'],
  skip: ['Әзірге браузерде ашу', 'Пока открыть в браузере', 'Open in the browser for now']
};
const seen = (() => { try { return sessionStorage.getItem('sana-skip'); } catch { return ''; } })();
function draw() {
  box.innerHTML = `<div><div class="lg">${['Қазақша', 'Русский', 'English'].map((x, i) => `<button data-l="${i}" aria-pressed="${i === L}">${x}</button>`).join('')}</div><img src="icon-192.png" alt=""><h1>${T.h[L]}</h1><p>${T.p[L]}</p>${ask ? `<button class="now">${T.now[L]}</button>` : `<ol>${T[ios ? 'ios' : 'droid'][L].map(x => `<li><span>${x}</span></li>`).join('')}</ol>`}<p>${T.n[L]}</p><button class="skip">${T.skip[L]}</button></div>`;
}
function shut() { box?.remove(); box = null; }
if (!installed && (ios || droid) && !seen) {
  box = document.createElement('section'); box.id = 'inst'; document.body.append(box); draw();
  box.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l) { L = +b.dataset.l; draw(); }
    else if (b.className === 'skip') { try { sessionStorage.setItem('sana-skip', '1'); } catch {} shut(); }
    else if (ask) { const a = ask; ask = null; await a.prompt(); await a.userChoice.catch(() => {}); if (box) draw(); }
  });
}
addEventListener('beforeinstallprompt', e => { if (!box) return; e.preventDefault(); ask = e; draw(); });
addEventListener('appinstalled', shut);
}
