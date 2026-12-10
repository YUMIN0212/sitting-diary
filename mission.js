/* =========================================================
   미션 팝업 + 오른쪽 위 책 아이콘
   바닥의 다이어리를 누르면 → 같은 크기의 작은 책이 펼쳐지고
   → 그 위로 남색 미션 팝업이 빠져나옴 (강의실 하단 아이콘 상자처럼)
   → [일기 채우러 가기] → 팝업이 책 속으로 쏙 → 책이 덮이고 오른쪽 위 아이콘으로 날아감
   (일기장 화면 · 조각 모으기는 diary.js)
   ========================================================= */
const mission      = document.getElementById('mission');
const missionFrame = mission.querySelector('.ms-frame');
const missionStart = document.getElementById('missionStart');
const missionBtn   = document.getElementById('missionBtn');
const missionBadge = document.getElementById('missionBadge');
const dropDiary    = document.getElementById('dropDiary');

/* 진행도: 팝업의 조각 칸 · 집/학교 0/4, 아이콘 배지 0/8 */
function updateMissionCount() {
  const ids = DiaryStore.list();
  ['home', 'school'].forEach(place => {
    const got = n => ids.includes(`${place}-${n}`);
    document.getElementById(place === 'home' ? 'missionHome' : 'missionSchool').textContent =
      `${[1, 2, 3, 4].filter(got).length}/4`;
    mission.querySelectorAll(`.ms-slots[data-place="${place}"] .ms-slot`)
      .forEach((slot, i) => slot.classList.toggle('got', got(i + 1)));
  });
  missionBadge.textContent = `${DiaryStore.count()}/${DiaryStore.total}`;
  missionBtn.classList.toggle('complete', DiaryStore.isComplete());
}
document.addEventListener('diary:collect', updateMissionCount);
document.addEventListener('diary:reset', updateMissionCount);

/* 팝업 숨기기 · 보이기: 숨길 때 안에 있던 포커스를 먼저 풀어 줌 (aria-hidden 경고 방지) */
function setHidden(el, hidden) {
  if (hidden && el.contains(document.activeElement)) document.activeElement.blur();
  el.setAttribute('aria-hidden', hidden ? 'true' : 'false');
  el.inert = hidden;                                       // 숨겨진 동안은 눌리거나 포커스되지 않게
}

function bumpIcon() {
  missionBtn.classList.remove('bump');
  void missionBtn.offsetWidth;
  missionBtn.classList.add('bump');
}

/* ----- 맥북 창처럼: 작은 것(from)에서 상자가 휘어진 깔때기 모양으로 빨려 나와 펼쳐짐
   opening=false 면 거꾸로 빨려 들어감 ----- */
function popGenie(box, from, opening) {
  const r = box.getBoundingClientRect();
  const b = from.getBoundingClientRect();
  const k = r.width / box.offsetWidth || 1;                 // 팝업에 걸린 scale(0.8) 보정
  const dx = ((b.left + b.width / 2) - (r.left + r.width / 2)) / k;
  const dy = ((b.top + b.height / 2) - (r.top + r.height / 2)) / k;
  const bx = Math.min(95, Math.max(5, ((b.left + b.width / 2) - r.left) / r.width * 100));
  const ease = t => t * t * (3 - 2 * t);                   // 부드러운 S 곡선

  /* 위쪽 너비 top · 아래쪽 너비 bottom 인 '휘어진 깔때기' 모양 (점 개수는 늘 같게) */
  function funnel(top, bottom, bend) {
    const N = 10, L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const s = ease(Math.min(1, Math.max(0, (t - (1 - bend)) / bend)));   // 아래쪽에서만 좁아짐
      const half = top / 2 + (bottom / 2 - top / 2) * s;
      const c = 50 + (bx - 50) * s;                        // 아래로 갈수록 책 쪽으로 쏠림
      L.push(`${(c - half).toFixed(2)}% ${(t * 100).toFixed(1)}%`);
      R.unshift(`${(c + half).toFixed(2)}% ${(t * 100).toFixed(1)}%`);
    }
    return `polygon(${L.concat(R).join(', ')})`;
  }

  const keys = [
    { transform: `translate(${dx}px, ${dy}px) scale(0.08, 0.04)`, clipPath: funnel(20, 6, 1),  opacity: 0 },
    { transform: `translate(${dx * 0.55}px, ${dy * 0.7}px) scale(0.55, 0.45)`, clipPath: funnel(70, 8, 0.9), opacity: 1, offset: 0.3 },
    { transform: `translate(${dx * 0.15}px, ${dy * 0.25}px) scale(0.9, 0.85)`, clipPath: funnel(100, 30, 0.6), offset: 0.65 },
    { transform: 'none', clipPath: funnel(100, 100, 0.01), opacity: 1 },
  ];
  if (!opening) keys.reverse().forEach(f => { if (f.offset) f.offset = +(1 - f.offset).toFixed(2); });
  return box.animate(keys, {
    duration: opening ? 650 : 520,
    easing: opening ? 'cubic-bezier(0.25, 0.8, 0.3, 1)' : 'cubic-bezier(0.6, 0, 0.75, 0.3)',
    fill: 'forwards',
  });
}

/* ----- 팝업 열기 · 닫기 ----- */
function openMission(from) {
  updateMissionCount();
  missionStart.textContent = DiaryStore.missionSeen() ? '계속 채우러 가기' : '일기 채우러 가기';
  mission.querySelector('.ms-label').textContent = 'MISSION';
  mission.classList.toggle('genie', !!from);
  mission.classList.add('open');
  setHidden(mission, false);
  if (from) {
    const anim = popGenie(missionFrame, from, true);
    anim.finished.then(() => anim.cancel());              // 끝나면 잘라 두었던 그림자까지 원래대로
  }
}
function closeMission() {
  mission.classList.remove('open');
  setHidden(mission, true);
  setTimeout(() => {
    mission.classList.remove('genie', 'closing');
    missionFrame.getAnimations().forEach(a => a.cancel());
  }, 400);
}

/* ----- 바닥의 다이어리: 누르면 그 자리에서 펼쳐지는 그림(16장 연속 그림)이 재생됨 -----
   images/diary_open.webp : 덮인 책 → 펼친 책, 16장을 가로로 이어 붙인 그림 (그림자 포함) */
const OPEN_FRAMES = 16;
const OPEN_TIME   = 1500;                                  // 펼쳐지는 시간 (ms)
new Image().src = 'images/diary_open.webp';                 // 미리 불러 두기

/* 반짝이 별: 원래 그림 속 별 대신 따로 띄워서, 책이 펼쳐지면 양옆 바깥으로 비켜남 */
function spreadStars(body, open) {
  const svgStars = body.querySelector('svg > path');       // 원래 그림의 별 두 개
  if (!body.querySelector('.mb-star')) {
    body.insertAdjacentHTML('beforeend', '<i class="mb-star s1">✦</i><i class="mb-star s2">✦</i>');
  }
  if (svgStars) svgStars.style.opacity = 0;
  void body.offsetWidth;
  body.classList.toggle('spread', open);
  if (!open) setTimeout(() => {                             // 다 덮이면 원래 별로
    body.querySelectorAll('.mb-star').forEach(s => s.remove());
    if (svgStars) svgStars.style.opacity = '';
  }, OPEN_TIME);
}

/* 덮인 책 ↔ 펼친 책 (open=false 면 거꾸로 덮임) */
async function flipMiniBook(open) {
  const body = dropDiary.querySelector('.dd-body');
  const art  = body.querySelector('svg g');                 // 원래 다이어리 그림 (반짝이 별은 그대로 둠)
  dropDiary.classList.add('opened');                       // 안내 말풍선 · 반짝임 · 원래 그림자 숨김
  let anim = body.querySelector('.mb-anim');
  if (!anim) {
    body.insertAdjacentHTML('beforeend', '<span class="mb-anim" aria-hidden="true"></span>');
    anim = body.querySelector('.mb-anim');
  }
  art.style.opacity = 0;
  spreadStars(body, open);                                  // 반짝이 별이 펼친 책 바깥으로 비켜남
  const keys = [{ backgroundPosition: '0% 0' }, { backgroundPosition: '100% 0' }];
  if (!open) keys.reverse();
  await anim.animate(keys, {
    duration: OPEN_TIME,
    easing: `steps(${OPEN_FRAMES}, jump-none)`,            // 한 장씩 딱딱 넘기기 (16장 = 16단계)
    fill: 'forwards',
  }).finished;
  if (!open) {                                             // 다 덮이면 원래 그림으로
    anim.remove();
    art.style.opacity = '';
  }
}

let picked = false;
async function pickUpDiary() {
  if (picked) return;
  picked = true;
  if (typeof paperSound === 'function') paperSound(0.5);
  await flipMiniBook(true);                                // 작은 책이 펼쳐지고
  setTimeout(() => openMission(dropDiary.querySelector('.dd-body')), 200);   // 그 위로 미션 팝업이 빠져나옴
}

/* ----- [일기 채우러 가기] ----- */
let accepting = false;
async function acceptMission() {
  if (accepting || !mission.classList.contains('open')) return;
  accepting = true;
  const first = !DiaryStore.missionSeen();
  DiaryStore.setMissionSeen();
  if (typeof paperSound === 'function') paperSound(0.6);
  if (dropDiary && dropDiary.isConnected) {                // 팝업이 작은 책 속으로 다시 쏙
    mission.classList.add('closing');
    await popGenie(missionFrame, dropDiary.querySelector('.dd-body'), false).finished;
  }
  closeMission();
  accepting = false;
  if (!first) return;
  await flyHome();                                         // 책이 덮이고 아이콘으로 날아간 다음에
  if (location.hash && location.hash !== '#start') location.hash = 'start';   // 처음엔 시작화면으로
  document.dispatchEvent(new Event('mission:accepted'));   // 로딩 화면이 걷히며 시작화면 등장
  setTimeout(() => { missionBtn.style.zIndex = ''; }, 1000);   // 로딩 화면이 다 걷히면 원래대로
}
missionStart.addEventListener('click', acceptMission);

/* 미션을 시작한 뒤에는 바깥 클릭 · Esc 로도 닫기, Enter 는 시작 */
mission.addEventListener('click', e => {
  if (e.target === mission && DiaryStore.missionSeen() && !accepting) closeMission();
});
document.addEventListener('keydown', e => {
  if (!mission.classList.contains('open')) return;
  if (e.key === 'Enter') { e.preventDefault(); acceptMission(); }
  if (e.key === 'Escape' && DiaryStore.missionSeen() && !accepting) closeMission();
});

/* ----- 처음 접속: 미션을 시작한 적 없으면 바닥의 다이어리를 눌러야 팝업, 있으면 아이콘만
   로딩 화면이 있으면 로딩이 끝난 뒤에 ----- */
function startMission() {
  updateMissionCount();
  if (DiaryStore.missionSeen()) {
    missionBtn.classList.add('show');
    if (dropDiary) dropDiary.remove();
  } else if (dropDiary) {
    dropDiary.addEventListener('click', pickUpDiary);
  } else {
    openMission();
  }
}
if (document.getElementById('loader')) document.addEventListener('loader:done', startMission, { once: true });
else startMission();

/* ----- 미션 시작: 작은 책이 다시 덮이고 오른쪽 위 책 아이콘으로 날아감
   (이게 다 끝난 뒤에 'mission:accepted' 를 보내서, 그제야 로딩 화면이 걷히고 시작화면이 나옴) ----- */
async function flyHome() {
  missionBtn.classList.add('show');
  missionBtn.style.zIndex = 122;                           // 로딩 화면 위로 잠깐 올려서 날아가는 책을 받게
  if (!dropDiary || !dropDiary.isConnected) return bumpIcon();
  if (dropDiary.querySelector('.mb-anim')) await flipMiniBook(false);   // 작은 책이 다시 덮이고
  const d = dropDiary.getBoundingClientRect();
  const a = dropDiary.querySelector('.dd-body').getBoundingClientRect();   // 실제 책 그림 자리
  const b = missionBtn.getBoundingClientRect();
  const ax = a.left + a.width / 2, ay = a.top + a.height / 2;             // 책 그림의 가운데
  const dx = (b.left + b.width / 2) - ax;
  const dy = (b.top + b.height / 2) - ay;                                  // 아이콘 한가운데로
  dropDiary.style.transformOrigin = `${ax - d.left}px ${ay - d.top}px`;   // 작아질 때도 책 가운데 기준
  dropDiary.classList.remove('landed');
  dropDiary.style.visibility = 'visible';
  await dropDiary.animate([
    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 80}px) scale(0.7)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${dx}px, ${dy}px) scale(0.15)`, opacity: 0.2 },
  ], { duration: 750, easing: 'cubic-bezier(0.5, 0, 0.4, 1)', fill: 'forwards' }).finished;
  dropDiary.remove();
  bumpIcon();                                                // 아이콘이 통! 하고 받음
}
