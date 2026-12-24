/* =========================================================
   데이터
   ========================================================= */
const STEP_MIN = 15;   // 프리셋·눈금 간격 (분)

/* 강의실 자리마다 설정
   folder/count : 가운데 정지 자세 그림 폴더와 장 수
   total        : 전체 시간(분)
   start        : 시계 시작 시각 '시:분' (24시간제)
   name         : 화면 위쪽 자리 이름
   gif          : 왼쪽 상자에서 계속 재생할 GIF
   sun          : 창문 햇살 세기 [시작, 끝] (0 ~ 1)
   thoughts     : 말풍선 (at: 몇 분부터 / who: 'prof' 면 교수님 / until: 교수님 말풍선 끝)
   info         : 오른쪽 상자 위쪽 관찰 정보 */
const SEATS = {
  1: {
    folder: 'images/pose/seat1', count: 19, total: 90, start: '09:00',
    name: '끝나자마자 나갈 거라석',
    gif: 'images/gif/seat1.gif',
    sun: [0, 0.55],
    thoughts: [
      { at:  0, text: '수업 끝나기까지 1시간 반이나 남았네...' },
      { at:  5, text: '자, 오늘 진도 많으니까 다들 집중합시다~', who: 'prof' },
      { at: 15, text: '점심 뭐 먹지? 오늘 교직원식당 맛있는 거 나온다던데... 배고파아' },
      { at: 30, text: '(걍 아무 생각 없음)' },
      { at: 40, text: '여기 중요해요. 시험에 나옵니다, 별표!', who: 'prof' },
      { at: 45, text: '...' },
      { at: 60, text: 'ｚｚｚ' },
      { at: 75, text: '…슬 가방 쌀까?' },
      { at: 86, text: '아 맞다, 마지막으로 공지 하나만 할게요~', who: 'prof', until: 91 },
      { at: 90, text: '교수님, 끝내주세요.' },
    ],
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
    sun: [0, 0.7],
    thoughts: [
      { at:  0, text: '교수님 몰래 밀린 과제나 해야겠다. 죄송해요, 교수님' },
      { at: 15, text: '타닥.. 타닥..' },
      { at: 27, text: '음…', who: 'prof' },
      { at: 30, text: '응? 지금 나 보고 계신건가?' },
      { at: 45, text: '딴짓하는 거 교수님한테 들켰으면 어뜨카지' },
      { at: 57, text: '자, 이 질문은 누가 대답해 볼까~?', who: 'prof' },
      { at: 60, text: '내 앞 친구야, 날 좀 가려줘.' },
      { at: 75, text: '딴청피우는 중' },
      { at: 84, text: '다음 시간엔 앞자리부터 채워 앉으세요~', who: 'prof', until: 91 },
      { at: 90, text: '투명인간이 되.' },
    ],
    info: {
      date:  '2026.10.26',
      place: '상명대학교 한누리관 강의실 206호',
      class: '사고와 표현(교양)',
      seat:  '맨 뒷줄 우측 3번째 좌석',
      note:  '교수님 눈에 띄고 싶진 않지만 또 너무 안보이는 건 싫어서 중앙에 앉음',
    },
  },
  3: {
    folder: 'images/pose/seat3', count: 10, total: 60, start: '11:00',
    name: '자리 없어서 여기 앉았석',
    gif: 'images/gif/seat3.gif',
    sun: [0.5, 0.9],
    thoughts: [
      { at:  0, text: '하...자리가 왜 여기밖에 없어' },
      { at:  3, text: '늦게 온 학생들, 얼른 출결하세요~', who: 'prof' },
      { at: 15, text: '(허둥지둥)' },
      { at: 25, text: '이 부분 중요해요, 다들 필기하세요~', who: 'prof' },
      { at: 30, text: '화면이 반밖에 안 보여' },
      { at: 45, text: '다음 주엔 무조건 일찍 와야지' },
      { at: 60, text: '드디어 끝...' },
    ],
    info: {
      date:  '2026.10.27',
      place: '상명대학교 한누리관 강의실 106호',
      class: 'EnglishforAcademicPurposes(교양)',
      seat:  '중간줄 우측 3번째 좌석',
      note:  '수업 늦게 와서 자리 없어서 빈 자리 아무곳이나 앉음',
    },
  },
  4: {
    folder: 'images/pose/seat4', count: 8, total: 60, start: '13:00',
    name: '수업 열심히 듣자석',
    gif: 'images/gif/seat4.gif',
    sun: [0.9, 1],
    thoughts: [
      { at:  0, text: '오늘은 안 졸고 진짜 열심히 듣는다 A+ 가자' },
      { at: 12, text: '자~ 그래서 여기는 이렇게 저렇게 어쩌구저쩌구...', who: 'prof' },
      { at: 15, text: '엇 교수님이랑 눈 마주쳤다 웅.. (끄덕끄덕) 저 열심히 수업 듣고 있어여' },
      { at: 30, text: '??? 무슨 말이지' },
      { at: 42, text: '그럼 누가 한번 발표해 볼까요?', who: 'prof' },
      { at: 45, text: '으아..' },
      { at: 60, text: '앞자리 괜히 앉았다..' },
    ],
    info: {
      date:  '2026.10.28',
      place: '상명대학교 한누리관 강의실 106호',
      class: 'EnglishforAcademicPurposes(교양)',
      seat:  '맨 앞줄 좌측 2번째 좌석',
      note:  '교수님과 아이컨택 하며 에이쁠(A+) 받기 위해 앉음',
    },
  },
};

/* 집: 과제 폴더마다 설정 (SEATS 와 같은 방식)
   dark                 : 방 어둡기 [시작, 끝] (0 = 그대로, 1 = 아주 어두움)
   bg / back / backText : 배경 그림, 돌아가기 버튼 주소와 글자
   seatTitle / chair    : 보고서의 '좌석' 칸 제목, 의자 그림
   info.level           : 과제 난이도 1 ~ 5 */
const TASKS = {
  1: {
    folder: 'images/pose/task1', count: 13, total: 75, start: '17:00',
    name: '커뮤니케이션디자인기초',
    gif: 'images/gif/task1.gif',
    thoughts: [
      { at:  0, text: '오늘은 진짜 일찍 끝내고 쉬어야지!' },
      { at: 15, text: '이 박스 1px만 왼쪽으로… 아니 다시 오른쪽으로' },
      { at: 30, text: '정렬 맞췄는데 왜 안 맞아 보이지?' },
      { at: 45, text: '벌써 시간이… 저녁 뭐 먹지' },
      { at: 60, text: '폰트만 30분째 고르는 중' },
      { at: 75, text: '처음 버전이 제일 나았던 것 같은데…?' },
    ],
    dark: [0.10, 0.50],
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.22', place: '집 (내 방 책상)', class: '커뮤니케이션디자인기초', level: 3, note: '1px을 옮겼다가 다시 원위치로 돌려놓는 중' },
  },
  2: {
    folder: 'images/pose/task2', count: 20, total: 75, start: '20:00',
    name: 'AR·VR서비스기획론',
    gif: 'images/gif/task2.gif',
    thoughts: [
      { at:  0, text: '기획서니까 금방 쓰겠지?' },
      { at: 15, text: '아이디어… 아이디어… (고갈)' },
      { at: 30, text: '레퍼런스 찾다가 유튜브 알고리즘에 딴길로 샘' },
      { at: 45, text: '다시 집중!' },
      { at: 60, text: '그래도 이제 틀은 잡혔다' },
      { at: 75, text: '오늘은 여기까지… 내일의 나야, 힘내' },
    ],
    dark: [0.40, 0.62],
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.26', place: '집 (내 방 책상)', class: 'AR·VR서비스기획론', level: 2, note: '창의적인 아이디어가 떠오르기를 하염없이 기다리는 중' },
  },
  3: {
    folder: 'images/pose/task3', count: 13, total: 90, start: '21:00',
    name: 'AR·VR프레이밍디자인',
    gif: 'images/gif/task3.gif',
    thoughts: [
      { at:  0, text: '프롬프트만 잘 쓰면 금방 끝나겠지' },
      { at: 15, text: '아니 그게 아니라… AI야 다시 생성해 줘' },
      { at: 30, text: 'AI와 인간, 서로의 이해력이 이젠 의심스러움' },
      { at: 45, text: '허리가 점점 의자 등받이랑 하나가 된다' },
      { at: 60, text: '#@$@#%#' },
      { at: 75, text: '눈이 침침해서 안보이네' },
      { at: 90, text: '오늘도 밤샘 확정.' },
    ],
    dark: [0.50, 0.72],
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.27', place: '집 (내 방 책상)', class: 'AR·VR프레이밍디자인', level: 4, note: '원하는 결과가 나올 때까지 AI를 쉴 틈 없이 굴리는 중' },
  },
  4: {
    folder: 'images/pose/task4', count: 18, total: 90, start: '02:00',
    name: '정보인터랙션디자인기초',
    gif: 'images/gif/task4.gif',
    thoughts: [
      { at:  0, text: '마감 6시간 전… 이제 진짜 시작해야지' },
      { at: 15, text: '마감 버프 ON' },
      { at: 30, text: '새벽 감성으로 만든 거 내일 보면 후회하겠지?' },
      { at: 45, text: '눈에 감각이 없어…' },
      { at: 60, text: '잠깐만 눈 감았다 뜰까… 아니 안돼.' },
      { at: 75, text: '전공 선택을 다시 고민하는 중' },
      { at: 90, text: '제출 완료… 이제 3시간은 잘 수 있겠다' },
    ],
    dark: [0.72, 0.88],
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.28', place: '집 (내 방 책상)', class: '정보인터랙션디자인기초', level: 5, note: '마감 버프 활성화로 수면 욕구 및 통증 감각 일시 차단' },
  },
};

/* 과제 난이도 단계 */
const DIFFICULTY = {
  1: { label: 'EASY',   color: '#5bb347', msg: '오늘 안에 끝낼 수 있겠는데?' },
  2: { label: 'NORMAL', color: '#9ccb4a', msg: '생각보다 할 만함' },
  3: { label: 'HARD',   color: '#e6b91e', msg: '슬슬 집에 가고 싶음' },
  4: { label: 'EXPERT', color: '#ef8a2c', msg: '오늘도 밤샘 확정' },
  5: { label: 'HELL',   color: '#e03c31', msg: '전공 선택을 다시 고민함' },
};

/* 강의실: 시각별 방 분위기 (시각 사이는 자연스럽게 섞임)
   time : 시각 (분)   tint : 방이 물드는 색 [r, g, b]   dark : 물드는 정도
   bright : 배경 밝기 (1 = 그대로)   sat : 채도 (1 = 그대로) */
const SKY = [
  { time:  7 * 60,      tint: [190, 205, 240], dark: 0.20, bright: 0.98, sat: 0.95 },  // 이른 아침
  { time:  9 * 60,      tint: [205, 218, 248], dark: 0.22, bright: 1.08, sat: 1.1  },  // 9시: 차갑고 그늘진 빛
  { time: 10 * 60 + 30, tint: [232, 232, 240], dark: 0.20, bright: 1.08, sat: 1.1  },  // 10시 30분: 살짝 밝아짐
  { time: 11 * 60,      tint: [200, 215, 245], dark: 0.32, bright: 1.00, sat: 0.85 },  // 11시: 차분한 푸른 빛
  { time: 11 * 60 + 30, tint: [200, 215, 245], dark: 0.32, bright: 1.00, sat: 0.85 },  // 11시 30분: 11시와 같게
  { time: 12 * 60,      tint: [225, 222, 218], dark: 0.31, bright: 1.04, sat: 0.98 },  // 12시: 3번 자리 끝
  { time: 13 * 60,      tint: [225, 222, 218], dark: 0.31, bright: 1.04, sat: 0.98 },  // 13시: 3번 자리 끝과 같게
  { time: 14 * 60,      tint: [190, 160, 110], dark: 0.40, bright: 0.98, sat: 1.05 },  // 14시: 황토빛으로 어둑하게
  { time: 17 * 60,      tint: [205, 218, 248], dark: 0.22, bright: 1.05, sat: 1.1  },
  { time: 19 * 60,      tint: [120, 135, 200], dark: 0.40, bright: 0.95, sat: 0.9  },  // 저녁
  { time: 21 * 60,      tint: [ 35,  40,  95], dark: 0.60, bright: 0.90, sat: 0.9  },  // 밤
  { time: 24 * 60,      tint: [ 25,  30,  80], dark: 0.70, bright: 0.90, sat: 0.9  },
];

/* 시각(분) → 그때의 방 분위기 (앞뒤 시각 사이를 섞음) */
function skyAt(clock) {
  for (let i = 0; i < SKY.length - 1; i++) {
    const A = SKY[i], B = SKY[i + 1];
    if (clock >= A.time && clock <= B.time) {
      const k = (clock - A.time) / (B.time - A.time);
      const mix = (a, b) => a + (b - a) * k;
      return {
        tint:   A.tint.map((v, j) => Math.round(mix(v, B.tint[j]))),
        dark:   mix(A.dark, B.dark),
        bright: mix(A.bright, B.bright),
        sat:    mix(A.sat, B.sat),
      };
    }
  }
  return { tint: [255, 255, 255], dark: 0, bright: 1, sat: 1 };
}

/* =========================================================
   자리 장면 (#seat): 집·학교 공통
   ========================================================= */
const $ = id => document.getElementById(id);
const seatEl     = $('seat');
const slider     = $('timeSlider');
const pose       = $('pose');
const clockTime  = $('clockTime');
const clockNote  = $('clockNote');
const seatLabel  = $('seatLabel');
const seatGif    = $('seatGif');
const seatBg     = $('seatBg');
const seatBack   = $('seatBack');
const thought    = $('thought');
const profSay    = $('profSay');
const profText   = $('profText');
const nightLayer = $('nightLayer');
const lampGlow   = $('lampGlow');
const sunRays    = $('sunRays');
const presetBtn  = $('presetBtn');
const presetList = $('presetList');
const ticks      = document.querySelector('.ticks');

let frames = [];      // 지금 자리의 자세 그림 경로
let totalMin = 90;    // 전체 시간
let startMin = 0;     // 시계 시작 시각 (자정부터 몇 분)
let darkRange = null; // 과제의 방 어둡기 [시작, 끝] (강의실은 없음)
let sunRange = null;  // 강의실 햇살 세기 [시작, 끝]
let mine = [];        // '나' 말풍선 목록
let prof = [];        // 교수님 말풍선 목록
let thoughtIdx = -1;  // 지금 보이는 '나' 말풍선 번호
let profIdx = -1;     // 지금 보이는 교수님 말풍선 번호

/* 햇살 단계(0 / 0.25 / 0.75 / 1) → sun.css 변수 */
function setSun(v) {
  const s = sunRays.style;
  const k = v === 1 ? 1 : v === 0.75 ? 0.5 : 0;          // 노란빛 정도
  const mix = (a, b) => Math.round(a + (b - a) * k);
  s.setProperty('--p0', Math.max(0, 1 - v * 2));
  s.setProperty('--p1', v < 0.5 ? v * 2 : 2 - v * 2);
  s.setProperty('--p2', Math.max(0, v * 2 - 1));
  s.setProperty('--sx', 0.35 + 0.65 * v);
  s.setProperty('--sy', 0.6 + 0.4 * v);
  s.setProperty('--bloom', 0.15 + 0.6 * v);
  s.setProperty('--win', k);
  s.setProperty('--sun-color',   `${mix(225, 245)}, ${mix(236, 233)}, ${mix(255, 208)}`);
  s.setProperty('--bloom-color', `${mix(230, 247)}, ${mix(240, 240)}, ${mix(255, 218)}`);
}

/* 자리(또는 과제)에 맞게 그림·시간 막대·프리셋·눈금 준비 */
function loadSeat(n, list = SEATS) {
  const isClass = list === SEATS;
  const {
    folder, count, total, start, name, gif, info,
    bg = 'images/classroom.png',
    back = '#school',
    backText = '← 자리 다시 고르기',
    seatTitle = '좌석',
    chair = 'images/legend/chair.png',
    thoughts: th = [],
    sun = null,
    dark = null,
  } = list[n];

  darkRange = dark;
  sunRange = sun;
  mine = th.filter(t => t.who !== 'prof');
  prof = th.filter(t => t.who === 'prof');
  thoughtIdx = profIdx = -1;
  thought.className = 'thought';
  profSay.className = 'prof-say';

  // 강의실이면 'classroom' 스타일, 4번 자리는 'seat4'
  seatEl.classList.toggle('classroom', isClass);
  seatEl.classList.toggle('seat4', isClass && n == 4);

  // 배경 · 돌아가기 버튼 · 이름 · GIF
  seatBg.src = bg;
  seatBack.href = back;
  seatBack.textContent = backText;
  seatLabel.textContent = name;
  seatGif.src = gif;

  // 보고서 그림 (집은 _home 버전)
  const suffix = isClass ? '' : '_home';
  $('chairImg').src = chair;
  [['머리카락 흐트러짐 단계', 'hair'], ['엉덩이 통증 단계', 'pain'],
   ['다리 떨림 단계', 'leg_move'],     ['다리 부종 단계', 'leg_swell']]
    .forEach(([alt, file]) => {
      document.querySelector(`.info img[alt="${alt}"]`).src = `images/legend/${file}${suffix}.png`;
    });

  // 보고서 글자
  $('infoDate').textContent  = info.date;
  $('infoPlace').textContent = info.place;
  $('infoClass').textContent = info.class;
  $('infoNote').textContent  = info.note;
  $('infoSeatTitle').textContent = seatTitle;
  if (info.level) {                                   // 집: 난이도 점 5개 + 단계 + 문구
    const d = DIFFICULTY[info.level];
    const dots = [1, 2, 3, 4, 5].map(i =>
      `<i style="${i <= info.level ? 'background:' + d.color : ''}"></i>`).join('');
    $('infoSeat').innerHTML =
      `<span class="diff"><span class="dots">${dots}</span><b>${d.label}</b></span>` +
      `<span class="diff-msg">${d.msg}</span>`;
  } else {
    $('infoSeat').textContent = info.seat;            // 강의실: 좌석 글자
  }

  // 시계 시작 시각 ('13:00' → 780분)
  const [sh, sm] = start.split(':').map(Number);
  startMin = sh * 60 + sm;

  // 자세 그림 미리 불러오기 (드래그할 때 깜빡임 방지)
  frames = Array.from({ length: count }, (_, i) => {
    const src = `${folder}/frame_${String(i).padStart(2, '0')}.png`;
    new Image().src = src;
    return src;
  });

  // 시간 막대 · 프리셋 목록 · 눈금 (0분 ~ total분, 15분 간격)
  totalMin = total;
  slider.max = total;
  const steps = [];
  for (let m = 0; m <= total; m += STEP_MIN) steps.push(m);
  presetList.innerHTML = steps.map(m =>
    `<li><button type="button" data-min="${m}">${m}분</button></li>`).join('');
  ticks.innerHTML = steps.map(m =>
    `<span style="left:${m / total * 100}%">${m === total ? m + '분' : m}</span>`).join('');
}

/* 분 → 화면 갱신 */
function showTime(min) {
  const now = Math.round(min);
  const w = min / totalMin;                           // 진행 정도 0 ~ 1

  // 자세 그림 (장 수가 달라도 전체 시간에 고르게 나눔)
  pose.src = frames[Math.round(w * (frames.length - 1))];

  if (darkRange) {
    // 집: 시간이 흐를수록 방이 노을 → 밤으로 어두워지고 스탠드가 켜짐
    const d = darkRange[0] + (darkRange[1] - darkRange[0]) * w;
    const t = Math.min(d / 0.6, 1);
    const mix = (a, b) => Math.round(a + (b - a) * t);
    nightLayer.style.backgroundColor = `rgb(${mix(255, 25)}, ${mix(150, 30)}, ${mix(90, 80)})`;
    nightLayer.style.opacity = d;
    lampGlow.style.opacity = Math.min(Math.max((d - 0.25) / 0.45, 0), 1);
    seatBg.style.filter = '';
  } else {
    // 강의실: 시계 시각에 맞는 방 분위기 + 창문 햇살 (4단계로 툭툭)
    const sky = skyAt((startMin + min) % (24 * 60));
    nightLayer.style.backgroundColor = `rgb(${sky.tint.join(', ')})`;
    nightLayer.style.opacity = sky.dark;
    lampGlow.style.opacity = 0;
    seatBg.style.filter = `blur(var(--seat-blur)) brightness(${sky.bright}) saturate(${sky.sat})`;

    const raw = sunRange ? sunRange[0] + (sunRange[1] - sunRange[0]) * w : 0;
    const v = raw < 0.25 ? 0 : raw < 0.5 ? 0.25 : raw < 0.75 ? 0.75 : 1;
    sunRays.style.opacity = v === 0 ? 0 : 1;
    setSun(v);
    if (seatEl.classList.contains('seat4')) {          // 4번 자리: 시간 따라 더 따뜻하고 진하게
      const mix = (a, b) => Math.round(a + (b - a) * w);
      sunRays.style.setProperty('--sun-color', `${mix(245, 255)}, ${mix(233, 246)}, ${mix(208, 225)}`);
      sunRays.style.setProperty('--sun-core', 0.82 + 0.16 * w);
      sunRays.style.setProperty('--sun-soft', 0.5 + 0.25 * w);
    }
  }

  // 시계 (24시간제) + 시작·끝 안내
  const clock = startMin + now;
  clockTime.textContent =
    `${String(Math.floor(clock / 60) % 24).padStart(2, '0')}:${String(clock % 60).padStart(2, '0')}`;
  const word = darkRange ? '과제' : '수업';
  clockNote.textContent = now === 0 ? `${word} 시작 시간` : now === totalMin ? `${word} 끝나는 시간` : '';

  // '나' 말풍선: 지금까지 나온 것 중 마지막 (왼쪽·오른쪽 번갈아)
  const idx = mine.findLastIndex(t => now >= t.at);
  if (idx !== thoughtIdx) {
    thoughtIdx = idx;
    thought.className = 'thought';
    if (idx >= 0) {
      thought.textContent = mine[idx].text;
      void thought.offsetWidth;                         // 애니메이션 다시 시작
      thought.className = 'thought show ' + (idx % 2 === 0 ? 'left' : 'right');
    }
  }

  // 교수님 말풍선: at분부터 until분 전까지 (until 없으면 10분)
  const p = prof.findIndex(t => now >= t.at && now < (t.until ?? t.at + 10));
  if (p !== profIdx) {
    profIdx = p;
    profSay.className = 'prof-say';
    if (p >= 0) {
      profText.textContent = prof[p].text;
      void profSay.offsetWidth;
      profSay.className = 'prof-say show';
    }
  }

  // 지금 시간의 프리셋 강조
  presetList.querySelectorAll('button').forEach(b =>
    b.classList.toggle('active', Number(b.dataset.min) === now));
}

/* 자리를 열고 0분부터 시작 */
let anim = null;
function startSeat(n, list) {
  loadSeat(n, list);
  cancelAnimationFrame(anim);
  slider.value = 0;
  showTime(0);
}

/* 막대 끌기 */
slider.addEventListener('input', () => showTime(Number(slider.value)));

/* 프리셋: 그 시간까지 0.6초 동안 부드럽게 흘러감 */
function goTo(target) {
  cancelAnimationFrame(anim);
  const from = Number(slider.value);
  const t0 = performance.now();
  function step(now) {
    const p = Math.min((now - t0) / 600, 1);
    const v = from + (target - from) * (1 - Math.pow(1 - p, 3));
    slider.value = v;
    showTime(v);
    if (p < 1) anim = requestAnimationFrame(step);
  }
  anim = requestAnimationFrame(step);
}

function setPreset(open) {
  presetList.classList.toggle('open', open);
  presetBtn.classList.toggle('open', open);
  presetBtn.setAttribute('aria-expanded', open);         // 화면 낭독기: 목록이 열렸는지
}
const closePreset = () => setPreset(false);
presetBtn.setAttribute('aria-controls', 'presetList');
setPreset(false);
presetBtn.addEventListener('click', e => {
  e.stopPropagation();
  const open = !presetList.classList.contains('open');
  setPreset(open);
  if (open) setTimeout(() => presetList.querySelector('button.active, button')?.focus({ preventScroll: true }), 60);   // 키보드로 바로 고르게
});
presetList.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  goTo(Number(btn.dataset.min));
  closePreset();
});
document.addEventListener('click', closePreset);   // 바깥을 누르면 닫기
document.addEventListener('keydown', e => {          // Esc 로도 닫기
  if (e.key === 'Escape' && presetList.classList.contains('open')) {
    closePreset();
    presetBtn.focus({ preventScroll: true });
  }
});

/* 학교: 의자 고르기 */
document.querySelectorAll('.chair').forEach(chair =>
  chair.addEventListener('click', () => {
    startSeat(chair.dataset.seat, SEATS);
    saveSpot('school', chair.dataset.seat);               // 고른 자리 기억
  }));

/* 집: 과제 폴더 고르기 */
document.querySelectorAll('.folder').forEach(folder =>
  folder.addEventListener('click', () => {
    document.querySelectorAll('.folder').forEach(f => f.classList.toggle('selected', f === folder));
    startSeat(folder.dataset.task, TASKS);
    saveSpot('home', folder.dataset.task);                // 고른 과제 기억
    location.hash = 'seat';
  }));

/* 마지막으로 고른 자리 · 시간 기억: 새로고침하거나 창을 다시 열어도 그 자리 그대로
   (처음 들어온 사람은 1번 자리) */
const SPOT_KEY = 'sittingSpot';
function saveSpot(place, n) {
  try { localStorage.setItem(SPOT_KEY, JSON.stringify({ place, n, t: 0 })); } catch (e) {}
}
function saveTime() {                                     // 창을 벗어날 때 막대 위치도 저장
  try {
    const s = JSON.parse(localStorage.getItem(SPOT_KEY));
    if (s) localStorage.setItem(SPOT_KEY, JSON.stringify({ ...s, t: Number(slider.value) }));
  } catch (e) {}
}
window.addEventListener('pagehide', saveTime);
document.addEventListener('visibilitychange', () => { if (document.hidden) saveTime(); });

let lastSpot = null;
try { lastSpot = JSON.parse(localStorage.getItem(SPOT_KEY)); } catch (e) {}
if (lastSpot && lastSpot.n) {
  const home = lastSpot.place === 'home';
  startSeat(lastSpot.n, home ? TASKS : SEATS);
  if (home) document.querySelectorAll('.folder')
    .forEach(f => f.classList.toggle('selected', f.dataset.task === String(lastSpot.n)));
  if (lastSpot.t) { slider.value = lastSpot.t; showTime(Number(lastSpot.t)); }
} else {
  startSeat(1, SEATS);
}

/* =========================================================
   대화창: 장면이 열리면 대사를 한 글자씩
   (움직임 줄이기를 켠 사용자에게는 한 번에)
   ========================================================= */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let typingTimer = null;
function playDialog() {
  clearTimeout(typingTimer);
  const scene = document.querySelector('.scene:target');
  if (!scene) return;
  const lines = scene.querySelectorAll('.dlg-line');
  if (reduceMotion.matches) return lines.forEach(l => (l.textContent = l.dataset.text));
  lines.forEach(l => (l.textContent = ''));
  let li = 0, ci = 0;
  function type() {
    if (li >= lines.length) return;
    const text = lines[li].dataset.text;
    lines[li].textContent = text.slice(0, ++ci);
    if (ci >= text.length) { li++; ci = 0; typingTimer = setTimeout(type, 250); }
    else typingTimer = setTimeout(type, 55);          // 글자 사이 간격 (ms)
  }
  typingTimer = setTimeout(type, 700);                // 대화창이 나타난 뒤 시작
}
window.addEventListener('hashchange', playDialog);
playDialog();

/* ===== 하단 아이콘: 상자 열고 닫기 (맥 창이 빨려 들어가는 듯한 효과) ===== */
const gifBox   = document.querySelector('#seat .gif-box');
const infoBox  = document.querySelector('#seat .info');
const dockGif  = document.getElementById('dockGif');
const dockInfo = document.getElementById('dockInfo');

/* 상자 ↔ 버튼 사이를 빨려 들어가듯 움직이는 애니메이션 */
function genie(box, btn, opening) {
  const r = box.getBoundingClientRect();
  const b = btn.getBoundingClientRect();
  const dx = (b.left + b.width / 2) - (r.left + r.width / 2);
  const dy = (b.top + b.height / 2) - (r.top + r.height / 2);
  // 깔때기 끝이 버튼 쪽을 향하도록 (상자 안에서 버튼의 가로 위치 %)
  const bx = Math.min(95, Math.max(5, ((b.left + b.width / 2) - r.left) / r.width * 100));

  const keys = [
    { // 버튼 속으로 작게 빨려 들어간 모양
      transform: `translate(${dx}px, ${dy}px) scale(0.12, 0.06)`,
      clipPath: `polygon(30% 0%, 70% 0%, ${bx + 4}% 100%, ${bx - 4}% 100%)`,
      opacity: 0,
    },
    { // 중간: 아래쪽이 버튼 쪽으로 좁아진 깔때기
      transform: `translate(${dx * 0.4}px, ${dy * 0.5}px) scale(0.6, 0.55)`,
      clipPath: `polygon(4% 0%, 96% 0%, ${bx + 18}% 100%, ${bx - 18}% 100%)`,
      opacity: 1,
      offset: 0.45,
    },
    { // 원래 모양
      transform: 'none',
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      opacity: 1,
    },
  ];
  if (!opening) keys.reverse().forEach(f => { if (f.offset) f.offset = 1 - f.offset; });

  return box.animate(keys, {
    duration: opening ? 560 : 460,
    easing: opening ? 'cubic-bezier(0.2, 0.8, 0.2, 1)' : 'cubic-bezier(0.6, 0, 0.8, 0.4)',
  });
}

/* 옛날 TV처럼 상자째 켜고 끄기
   켤 때: 버튼에서 빛나는 점이 날아옴 → 가로선으로 펴짐 → 위아래로 펼쳐지며 켜짐
   끌 때: 위아래로 접혀 가로선 → 점으로 모임 → 점이 버튼 속으로 들어감 */
async function tvBox(box, btn, opening) {
  const scene = box.parentElement;
  const s = scene.getBoundingClientRect();
  const r = box.getBoundingClientRect();
  const b = btn.getBoundingClientRect();
  const bx = b.left + b.width / 2 - s.left, by = b.top + b.height / 2 - s.top;   // 버튼 가운데
  const cx = r.left + r.width / 2 - s.left, cy = r.top + r.height / 2 - s.top;   // 상자 가운데
  const toBtn = `translate(${bx - cx}px, ${by - cy}px)`;
  const radius = getComputedStyle(box).borderRadius;
  const LINE = 0.012;                          // 가로선 두께 (상자 높이의 비율)

  // 빛나는 점 (상자 가운데 기준으로 놓고 움직임)
  const dot = document.createElement('div');
  dot.className = 'tv-dot';
  dot.style.left = cx + 'px';
  dot.style.top = cy + 'px';
  scene.appendChild(dot);

  // 상자: 점 → 가로선 → 화면
  const boxFrames = [
    { transform: `scale(0.03, ${LINE})`, filter: 'brightness(3)', borderRadius: '50%', easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)' },
    { transform: `scale(1, ${LINE})`,    filter: 'brightness(3)', borderRadius: '50%', offset: 0.4 },
    { transform: `scale(1, ${LINE})`,    filter: 'brightness(3)', borderRadius: '50%', offset: 0.5, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    { transform: 'scale(1, 1)',          filter: 'brightness(1.4)', borderRadius: radius, offset: 0.85 },
    { transform: 'none',                 filter: 'brightness(1)', borderRadius: radius },
  ];

  if (opening) {
    box.style.opacity = 0;                     // 점이 도착할 때까지 상자는 숨김
    await dot.animate([
      { transform: `translate(-50%, -50%) ${toBtn} scale(0.3)`, opacity: 0 },
      { transform: `translate(-50%, -50%) ${toBtn} scale(1)`,   opacity: 1, offset: 0.2 },
      { transform: 'translate(-50%, -50%) scale(1)',            opacity: 1 },
    ], { duration: 380, easing: 'cubic-bezier(0.5, 0, 0.3, 1)', fill: 'forwards' }).finished;

    box.style.opacity = '';
    dot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' })
       .finished.then(() => dot.remove());
    await box.animate(boxFrames, { duration: 650 }).finished;
  } else {
    dot.style.opacity = 0;
    const closeFrames = boxFrames.slice().reverse().map(f => {
      const g = { ...f, easing: 'ease-in' };
      if (f.offset) g.offset = 1 - f.offset;
      return g;
    });
    const a = box.animate(closeFrames, { duration: 480, fill: 'forwards' });
    await a.finished;
    box.classList.remove('open');
    a.cancel();

    await dot.animate([
      { transform: 'translate(-50%, -50%) scale(1)',            opacity: 1 },
      { transform: `translate(-50%, -50%) ${toBtn} scale(1)`,   opacity: 1, offset: 0.8 },
      { transform: `translate(-50%, -50%) ${toBtn} scale(0.3)`, opacity: 0 },
    ], { duration: 380, easing: 'cubic-bezier(0.5, 0, 0.5, 1)', fill: 'forwards' }).finished;
    dot.remove();
  }
}

async function togglePanel(box, btn, tv) {
  if (box.dataset.busy) return;               // 움직이는 중엔 다시 누르기 막기
  box.dataset.busy = '1';
  const opening = !box.classList.contains('open');
  btn.classList.toggle('active', opening);
  btn.setAttribute('aria-expanded', opening);             // 화면 낭독기: 상자가 열렸는지
  if (opening) box.classList.add('open');

  if (tv) await tvBox(box, btn, opening);     // 왼쪽: TV 효과
  else await genie(box, btn, opening).finished;   // 오른쪽: 빨려 나오기

  if (!opening) box.classList.remove('open');
  delete box.dataset.busy;
}

[dockGif, dockInfo].forEach(b => b.setAttribute('aria-expanded', 'false'));
dockGif.addEventListener('click',  () => togglePanel(gifBox, dockGif, true));
dockInfo.addEventListener('click', () => togglePanel(infoBox, dockInfo, false));

/* =========================================================
   시작화면: 건물에 마우스를 올리면 캐릭터 생각이 바뀜
   ========================================================= */
const manSay = $('manSay');
const MAN_SAY = {
  house: [
    '집 가서 과제해야지…',
    '집에 가는 건 좋은데 과제가 문제야',
    '집 조아',
    '집 가자',
    '집 가서 과제해야 해',
  ],
  school: [
    '학교를 꼭 가야 하는 걸까…',
    '오늘 하루만 자체 휴강할까?',
    '출석만 하고 집에 가고 싶다.',
    '오늘 수업은 또 얼마나 길까…',
    '학교 가기 싫으네',
  ],
};

let lastSay = '';
function pickSay(list) {                     // 바로 전 문구와 겹치지 않게 무작위
  let t;
  do { t = list[Math.floor(Math.random() * list.length)]; }
  while (list.length > 1 && t === lastSay);
  return (lastSay = t);
}
function showSay(text, side) {               // 문구 · 방향 바꾸고 몽글 튀어나오게
  manSay.textContent = text;
  manSay.className = 'man-say ' + side;
  void manSay.offsetWidth;
  manSay.classList.add('pop');
}

/* 마우스를 올리거나 키보드(Tab)로 고르면 말풍선, 벗어나면 숨김 */
[['house', 'to-house'], ['school', 'to-school']].forEach(([key, side]) => {
  const b = document.querySelector(`.building.${key}`);
  const say = () => showSay(pickSay(MAN_SAY[key]), side);
  const hide = () => { manSay.className = 'man-say is-idle'; };
  b.addEventListener('mouseenter', say);
  b.addEventListener('focus', say);
  b.addEventListener('mouseleave', hide);
  b.addEventListener('blur', hide);
});
