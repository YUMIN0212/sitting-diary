/* ===== 설정 ===== */
const STEP_MIN  = 15;        // 프리셋·눈금 간격 (분)

/* 자리마다 설정
   folder/count : 가운데 정지 자세 그림 폴더와 장 수
   total        : 전체 시간(분)
   start        : 시계 시작 시각 '시:분' (24시간제)
   name         : 화면 위쪽 자리 이름
   gif          : 왼쪽 상자에서 계속 재생할 GIF
   info         : 오른쪽 상자 위쪽 관찰 정보 */
const SEATS = {
  1: {
    folder: 'images/pose/seat1', count: 19, total: 90, start: '09:00',
    name: '끝나자마자 나갈 거라석',
    gif: 'images/gif/seat1.gif',
    info: {
      date:  '2026.10.21',
      place: '상명대학교 한누리관 강의실 206호',
      class: '사고와 표현(교양)',
      seat:  '맨 뒷줄 좌측 1번째 좌석',
      note:  '수업이 끝난 직후 누구보다 재빠르게 나가기 위해 테이블 가장 바깥쪽에 앉음',
    },
  },
  2: {
    folder: 'images/pose/seat2', count: 16, total: 90, start: '10:00',
    name: '눈에 안 띄고 싶어석',
    gif: 'images/gif/seat2.gif',
    info: { date:  '2026.10.26',
      place: '상명대학교 한누리관 강의실 206호',
      class: '사고와 표현(교양)',
      seat:  '맨 뒷줄 우측 3번째 좌석',
      note:  '교수님 눈에 띄고 싶진 않지만 또 너무 안보이는 건 싫어서 중앙에 앉음', },
  },
  3: {
    folder: 'images/pose/seat3', count: 10, total: 60, start: '11:00',
    name: '자리 없어서 여기 앉았석',
    gif: 'images/gif/seat3.gif',
    info: { date:  '2026.10.27',
      place: '상명대학교 한누리관 강의실 106호',
      class: 'EnglishforAcademicPurposes(교양)',
      seat:  '중간줄 우측 3번째 좌석',
      note:  '수업 늦게 와서 자리 없어서 빈 자리 아무곳이나 앉음', },
  },
  4: {
    folder: 'images/pose/seat4', count: 8, total: 60, start: '13:00',
    name: '수업 열심히 듣자석',
    gif: 'images/gif/seat4.gif',
    info: { date:  '2026.10.28',
      place: '상명대학교 한누리관 강의실 106호',
      class: 'EnglishforAcademicPurposes(교양)',
      seat:  '맨 앞줄 좌측 2번째 좌석',
      note:  '교수님과 아이컨택 하며 에이쁠(A+) 받기 위해 앉음', },
  },
};
/* 집: 과제 폴더마다 설정 (SEATS와 같은 방식)
   bg / back / backText : 배경 그림, 돌아가기 버튼 주소와 글자 */
const TASKS = {
  1: {
    folder: 'images/pose/task1', count: 13, total: 75, start: '17:00',
    name: '커뮤니케이션디자인기초',
    gif: 'images/gif/task1.gif',
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.22', place: '집 (내 방 책상)', class: '커뮤니케이션디자인기초', level: 3, note: '1px에 목숨 걸기' },
  },
  2: {
    folder: 'images/pose/task2', count: 20, total: 75, start: '08:00',
    name: 'AR·VR서비스기획론',
    gif: 'images/gif/task2.gif',
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.26', place: '집 (내 방 책상)', class: 'AR·VR서비스기획론', level: 2, note: '창의력 로딩 중' },
  },
  3: {
    folder: 'images/pose/task3', count: 13, total: 90, start: '21:00',
    name: 'AR·VR프레이밍디자인',
    gif: 'images/gif/task3.gif',
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.27', place: '집 (내 방 책상)', class: 'AR·VR프레이밍디자인', level: 4, note: 'AI 학대시키기' },
  },
  4: {
    folder: 'images/pose/task4', count: 18, total: 90, start: '02:00',
    name: '정보인터랙션디자인기초',
    gif: 'images/gif/task4.gif',
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.28', place: '집 (내 방 책상)', class: '정보인터랙션디자인기초', level: 5, note: '마감 버프 활성화' },
  },
};

/* 과제 난이도 단계 (info.level 에 1~5 숫자로 적기) */
const DIFFICULTY = {
  1: { label: 'EASY',   color: '#5bb347', msg: '오늘 안에 끝낼 수 있겠는데?' },
  2: { label: 'NORMAL', color: '#9ccb4a', msg: '생각보다 할 만함' },
  3: { label: 'HARD',   color: '#e6b91e', msg: '슬슬 집에 가고 싶음' },
  4: { label: 'EXPERT', color: '#ef8a2c', msg: '오늘도 밤샘 확정' },
  5: { label: 'HELL',   color: '#e03c31', msg: '전공 선택을 다시 고민함' },
};

const slider     = document.getElementById('timeSlider');
const pose       = document.getElementById('pose');
const clockTime  = document.getElementById('clockTime');
const clockAmPm  = document.getElementById('clockAmPm');
const seatLabel  = document.getElementById('seatLabel');
const seatGif    = document.getElementById('seatGif');
const seatBg     = document.getElementById('seatBg');
const seatBack   = document.getElementById('seatBack');
const presetBtn  = document.getElementById('presetBtn');
const presetList = document.getElementById('presetList');

const ticks      = document.querySelector('.ticks');

let frames = [];      // 지금 고른 자리의 그림 경로 목록
let totalMin = 90;    // 지금 고른 자리의 전체 시간
let startMin = 0;     // 지금 고른 자리의 시계 시작 시각 (자정부터 몇 분)

/* 자리 번호에 맞게 그림·시간 막대·프리셋·눈금 준비 */
 function loadSeat(n, list = SEATS) {
  const {
    folder, count, total, start, name, gif, info,
    bg = 'images/classroom.png',          // 적지 않으면 강의실
    back = '#school',
    backText = '← 자리 다시 고르기',
    seatTitle = '좌석',
    chair = 'images/legend/chair.png',
  } = list[n];

  // 배경, 돌아가기 버튼
  seatBg.src = bg;
  seatBack.href = back;
  seatBack.textContent = backText;
  document.getElementById('chairImg').src = chair;

  // 화면 위쪽 자리 이름
  seatLabel.textContent = name;

  // 왼쪽 GIF                                                         ← 여기부터
  seatGif.src = gif;

  // 오른쪽 관찰 정보
  document.getElementById('infoDate').textContent  = info.date;
  document.getElementById('infoPlace').textContent = info.place;
  document.getElementById('infoClass').textContent = info.class;
  document.getElementById('infoSeatTitle').textContent = seatTitle;
    const infoSeat = document.getElementById('infoSeat');
  if (info.level) {
    // 난이도: 점 5개 + 단계 이름 + 문구
    const d = DIFFICULTY[info.level];
    let dots = '';
    for (let i = 1; i <= 5; i++) {
      dots += `<i style="${i <= info.level ? 'background:' + d.color : ''}"></i>`;
    }
    infoSeat.innerHTML =
      `<span class="diff"><span class="dots">${dots}</span><b>${d.label}</b></span>` +
      `<span class="diff-msg">${d.msg}</span>`;
  } else {
    infoSeat.textContent = info.seat;     // 강의실은 글자 그대로
  }
  document.getElementById('infoNote').textContent  = info.note;

  // 시계 시작 시각 ('13:00' → 780분)
  const [sh, sm] = start.split(':').map(Number);
  startMin = sh * 60 + sm;

  // 그림 미리 불러오기 (드래그할 때 깜빡임 방지)
  frames = [];
  for (let i = 0; i < count; i++) {
    const src = `${folder}/frame_${String(i).padStart(2, '0')}.png`;
    new Image().src = src;
    frames.push(src);
  }

  // 시간 막대 길이
  totalMin = total;
  slider.max = total;

  // 프리셋 목록 (0분 ~ total분, 15분 간격)
  presetList.innerHTML = '';
  for (let m = 0; m <= total; m += STEP_MIN) {
    presetList.innerHTML += `<li><button type="button" data-min="${m}">${m}분</button></li>`;
  }

  // 막대 아래 눈금 글자
  ticks.innerHTML = '';
  for (let m = 0; m <= total; m += STEP_MIN) {
    const label = m === total ? `${m}분` : m;
    ticks.innerHTML += `<span style="left:${m / total * 100}%">${label}</span>`;
  }
}

/* 분 → 화면 갱신 */
function showTime(min) {
  // 시간에 맞는 프레임 고르기 (장 수가 달라도 전체 시간에 고르게 나눔)
  const index = Math.round(min / totalMin * (frames.length - 1));
  pose.src = frames[index];

  // 시계 표시
  const total = startMin + Math.round(min);
  const h24 = Math.floor(total / 60) % 24;
  const m = total % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  clockTime.textContent = `${h12}:${String(m).padStart(2, '0')}`;
  clockAmPm.textContent = h24 < 12 ? 'AM' : 'PM';

  // 지금 시간에 해당하는 프리셋 버튼 강조
  presetList.querySelectorAll('button').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.min) === Math.round(min));
  });
}

/* 1) 막대를 잡고 좌우로 움직이기 */
slider.addEventListener('input', () => showTime(Number(slider.value)));

/* 2) 프리셋: 한 번 클릭으로 그 시간대로 이동 (시간이 흘러가듯 부드럽게) */
let anim = null;
function goTo(target) {
  cancelAnimationFrame(anim);
  const from = Number(slider.value);
  const duration = 600;                       // 0.6초
  const t0 = performance.now();
  function step(now) {
    const p = Math.min((now - t0) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const v = from + (target - from) * ease;
    slider.value = v;
    showTime(v);
    if (p < 1) anim = requestAnimationFrame(step);
  }
  anim = requestAnimationFrame(step);
}

presetBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  presetList.classList.toggle('open');
  presetBtn.classList.toggle('open');
});

presetList.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  goTo(Number(btn.dataset.min));
  presetList.classList.remove('open');
  presetBtn.classList.remove('open');
});

// 바깥을 누르면 프리셋 목록 닫기
document.addEventListener('click', () => {
  presetList.classList.remove('open');
  presetBtn.classList.remove('open');
});

/* 3) 의자를 고르면: 그 자리의 그림으로 바꾸고 0분부터 시작 */
document.querySelectorAll('.chair').forEach(chair => {
  chair.addEventListener('click', () => {
  const n = chair.dataset.seat;
  loadSeat(n);
  cancelAnimationFrame(anim);
  slider.value = 0;
  showTime(0);
});
});

// 처음(또는 새로고침)엔 1번 자리
loadSeat(1);
showTime(0);

/* ===== 집: 과제 폴더 고르기 ===== */
document.querySelectorAll('.folder').forEach(folder => {
  folder.addEventListener('click', () => {
    // 고른 폴더만 표시
    document.querySelectorAll('.folder').forEach(f => f.classList.remove('selected'));
    folder.classList.add('selected');

    const task = folder.dataset.task;   // '1' ~ '4'
        // 강의실 자리와 같은 장면(#seat)을 과제 설정으로 열기
    loadSeat(task, TASKS);
    cancelAnimationFrame(anim);
    slider.value = 0;
    showTime(0);
    location.hash = 'seat';
  });
});

/* ===== 대화창: 장면이 열리면 대사를 한 글자씩 ===== */
let typingTimer = null;

function playDialog() {
  clearTimeout(typingTimer);
  const scene = document.querySelector('.scene:target');
  if (!scene) return;
  const lines = scene.querySelectorAll('.dlg-line');
  lines.forEach(l => (l.textContent = ''));    // 먼저 비우기

  let li = 0, ci = 0;
  function type() {
    if (li >= lines.length) return;
    const text = lines[li].dataset.text;
    lines[li].textContent = text.slice(0, ++ci);
    if (ci >= text.length) { li++; ci = 0; typingTimer = setTimeout(type, 250); }
    else typingTimer = setTimeout(type, 55);    // 글자 사이 간격 (ms)
  }
  typingTimer = setTimeout(type, 700);          // 대화창이 나타난 뒤 시작
}

window.addEventListener('hashchange', playDialog);
playDialog();
