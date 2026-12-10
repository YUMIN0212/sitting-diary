/* =========================================================
   플레이 방법(HOW TO PLAY) 지침서
   - 시작화면 오른쪽 아래 [ ? HOW TO PLAY ] 버튼
   - 누르면 버튼에서 빠져나오는 튜토리얼 창 (4장 넘기기)
     1 장소 고르기 → 2 자리에 앉기 → 3 시간 막대 끝까지 → 4 일기장 채우기
   (index.html 은 건드리지 않음 · mission.js 다음에 불러옴)
   ========================================================= */
(() => {
  const start = document.getElementById('start');
  const game  = document.querySelector('.game');
  if (!start || !game) return;

  const ICON = {
    home:   '<svg viewBox="0 0 24 24"><path d="M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6"/></svg>',
    school: '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v5"/></svg>',
    chair:  '<svg viewBox="0 0 24 24"><path d="M7 3h10v8H7zM5 11h14v2.5H5zM7 13.5l-1 7M17 13.5l1 7"/></svg>',
    book:   '<svg viewBox="0 0 24 24"><rect x="5" y="2.5" width="14" height="19" rx="1.5"/><path d="M5 17.5h14M8 6.5h5.5M8 9.5h3"/></svg>',
    lock:   '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
    hand:   '<svg viewBox="0 0 24 24"><path d="M9 11V4.5a1.5 1.5 0 0 1 3 0V10m0-1a1.5 1.5 0 0 1 3 0v2m0-1a1.5 1.5 0 0 1 3 0v4.5c0 3.6-2.4 6.5-6 6.5-2.6 0-4-1.2-5.4-3.2L4.3 15a1.5 1.5 0 0 1 2.4-1.8L9 15"/></svg>',
  };

  /* 넘겨 볼 4장: 그림(그때그때 움직이는 작은 화면) · 제목 · 설명 */
  const PAGES = [
    {
      title: '장소를 고르세요',
      text: '시작화면에서 <b>집</b> 또는 <b>학교</b>를 눌러 들어가요.',
      art: `
        <div class="ga-places">
          <span class="ga-place">${ICON.home}<small>HOME</small><b>과제 하러 가기</b></span>
          <span class="ga-place pick">${ICON.school}<small>SCHOOL</small><b>수업 들으러 가기</b></span>
        </div>
        <span class="ga-hand">${ICON.hand}</span>`,
    },
    {
      title: '자리에 앉으세요',
      text: '방에서는 <b>과제 폴더</b>를, 강의실에서는 <b>의자</b>를 골라 앉아요.',
      art: `
        <div class="ga-seats">
          <div class="ga-col"><small>${ICON.home}집</small>
            <div class="ga-folders"><i>과제1</i><i class="pick">과제2</i><i>과제3</i><i>과제4</i></div></div>
          <div class="ga-col"><small>${ICON.school}학교</small>
            <div class="ga-chairs"><i>${ICON.chair}</i><i>${ICON.chair}</i><i class="pick">${ICON.chair}</i><i>${ICON.chair}</i></div></div>
        </div>`,
    },
    {
      title: '시간 막대를 끝까지',
      text: '아래 <b>시간 막대</b>를 끝까지 당기면 그 자리의 <b>일기 조각</b>을 얻어요.',
      art: `
        <div class="ga-time">
          <span class="ga-clock">09:00</span>
          <span class="ga-track"><span class="ga-fill"></span><span class="ga-thumb"></span></span>
          <span class="ga-get"><span class="ga-page"></span><b>+1</b></span>
        </div>`,
    },
    {
      title: '일기장을 채우세요',
      text: '오른쪽 위 <b>일기장</b>에서 모은 조각을 볼 수 있어요.<br /><b>8장</b>을 다 모으면 마지막 장이 열려요.',
      art: `
        <div class="ga-diary">
          <span class="ga-btn">${ICON.book}<em>3/8</em></span>
          <div class="ga-pieces">
            ${[1, 1, 1, 0, 0, 0, 0, 0].map((g, i) => `<i class="${g ? 'got' : ''}" style="--i:${i}"></i>`).join('')}
          </div>
          <span class="ga-last">${ICON.lock}</span>
        </div>`,
    },
  ];

  /* 버튼: 시작화면 안에만 (다른 장면에선 안 보임) */
  start.insertAdjacentHTML('beforeend', `
    <button id="guideBtn" class="guide-btn" type="button" aria-label="플레이 방법 보기">
      <span class="guide-q">?</span>HOW TO PLAY
    </button>`);

  /* 튜토리얼 창 */
  game.insertAdjacentHTML('beforeend', `
    <div id="guide" class="guide" aria-hidden="true">
      <div class="gd-card" role="dialog" aria-label="플레이 방법">
        <header class="gd-head">
          <p class="gd-label">HOW TO PLAY</p>
          <button class="gd-skip" type="button">건너뛰기</button>
        </header>
        <div class="gd-stage">
          ${PAGES.map((p, i) => `
            <section class="gd-page" data-i="${i}">
              <div class="gd-art">${p.art}</div>
              <p class="gd-step">STEP ${i + 1}</p>
              <h2>${p.title}</h2>
              <p class="gd-text">${p.text}</p>
            </section>`).join('')}
        </div>
        <footer class="gd-foot">
          <button class="gd-prev" type="button" aria-label="이전">
            <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <div class="gd-dots">${PAGES.map((_, i) => `<i data-i="${i}"></i>`).join('')}</div>
          <button class="gd-next" type="button" aria-label="다음">
            <svg class="ar" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
            <svg class="ok" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
          </button>
        </footer>
      </div>
    </div>`);

  const btn   = document.getElementById('guideBtn');
  const guide = document.getElementById('guide');
  const card  = guide.querySelector('.gd-card');
  const pages = [...guide.querySelectorAll('.gd-page')];
  const dots  = [...guide.querySelectorAll('.gd-dots i')];
  const prev  = guide.querySelector('.gd-prev');
  const next  = guide.querySelector('.gd-next');
  const hide  = h => (typeof setHidden === 'function'
    ? setHidden(guide, h)
    : guide.setAttribute('aria-hidden', h ? 'true' : 'false'));
  const pop   = typeof popGenie === 'function' ? popGenie : null;   // mission.js 의 '맥북 창' 효과
  let page = 0, busy = false;

  function show(i, dir = 1) {
    page = Math.max(0, Math.min(PAGES.length - 1, i));
    pages.forEach((p, k) => {
      p.classList.toggle('on', k === page);
      p.style.setProperty('--dir', dir);
    });
    dots.forEach((d, k) => d.classList.toggle('on', k === page));
    prev.disabled = page === 0;
    const last = page === PAGES.length - 1;
    next.classList.toggle('go', last);                    // 마지막 장: 노란 ✓ (시작하기)
    next.setAttribute('aria-label', last ? '시작하기' : '다음');
  }

  function openGuide() {
    if (busy || guide.classList.contains('open')) return;
    show(0);
    guide.classList.add('open');
    hide(false);
    if (pop) {
      busy = true;
      const a = pop(card, btn, true);
      a.finished.then(() => { a.cancel(); busy = false; });
    }
    if (typeof paperSound === 'function') paperSound(0.5);
  }
    async function closeGuide() {
    if (busy || !guide.classList.contains('open')) return;
    busy = true;
    if (pop) {                                               // 버튼 속으로 다시 쏙
      guide.classList.add('closing');
      const a = pop(card, btn, false);
      await a.finished;
      guide.classList.remove('open');                        // 먼저 바로 숨기고
      hide(true);
      a.cancel();                                            // 그다음 애니메이션 정리 (다시 보이는 깜빡임 없음)
      guide.classList.remove('closing');
    } else {
      guide.classList.remove('open');
      hide(true);
    }
    busy = false;
  }
  btn.addEventListener('click', openGuide);
  guide.querySelector('.gd-skip').addEventListener('click', closeGuide);
  prev.addEventListener('click', () => show(page - 1, -1));
  next.addEventListener('click', () => (page === PAGES.length - 1 ? closeGuide() : show(page + 1, 1)));
  dots.forEach(d => d.addEventListener('click', () => show(+d.dataset.i, +d.dataset.i > page ? 1 : -1)));
  guide.addEventListener('click', e => { if (e.target === guide) closeGuide(); });
  document.addEventListener('keydown', e => {
    if (!guide.classList.contains('open')) return;
    if (e.key === 'Escape') closeGuide();
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }     // → 다음 (마지막 장에선 시작하기)
    if (e.key === 'ArrowLeft')  { e.preventDefault(); show(page - 1, -1); }   // ← 이전
  });
  window.addEventListener('hashchange', () => {              // 다른 장면으로 가면 닫기
    if (guide.classList.contains('open')) { guide.classList.remove('open'); hide(true); }
  });
})();
