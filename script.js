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
            thoughts: [                         // 말풍선 (at: 몇 분부터 / who: 'prof'면 교수님)
      { at:  0, text: '수업 끝나기까지 1시간 반이나 남았네…' },
      { at:  5, text: '자, 오늘 진도 많으니까 다들 집중합시다~', who: 'prof' },
      { at: 15, text: '점심 뭐 먹지? 오늘 교직원식당 맛있는 거 나온다던데… 배고파아' },
      { at: 30, text: '(걍 아무 생각 없음)' },
      { at: 40, text: '여기 중요해요. 시험에 나옵니다, 별표!', who: 'prof' },
      { at: 45, text: '...' },
      { at: 60, text: '우→나↗! 얏하↑ 얏하↑!..' },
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
            thoughts: [
      { at:  0, text: '교수님 몰래 ㄹㅈㄷ 밀린 과제해야겠다. 죄송해요, 교수님' },
      { at: 15, text: '타닥.. 타닥..' },
      { at: 27, text: '음…', who: 'prof' },
      { at: 30, text: '응? 지금 나 보고 계신건가?' },
      { at: 45, text: '딴짓하는 거 교수님한테 들켰으면 어뜨카지… ㅜ' },
      { at: 57, text: '자, 이 질문은 누가 대답해 볼까~?', who: 'prof' },
      { at: 60, text: '내 앞 친구야, 날 좀 가려줘.' },
      { at: 75, text: '교수님 눈에 안 띄게 다음번에 더 구석진 자리에 앉아야겠다' },
      { at: 84, text: '다음 시간엔 앞자리부터 채워 앉으세요~', who: 'prof', until: 91 },
      { at: 90, text: '투명인간이 되.' },
    ],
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
            thoughts: [
      { at:  0, text: '하… 자리가 왜 여기밖에 없어ㅜ' },
      { at:  3, text: '늦게 온 학생들, 얼른 출결하세요~', who: 'prof' },
      { at: 15, text: '(허둥지둥)' },
      { at: 30, text: '화면이 반밖에 안 보여' },
      { at: 45, text: '하… 다음 주엔 무조건 일찍 와야지' },
      { at: 60, text: '드디어 끝…' },
    ],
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
            thoughts: [
      { at:  0, text: '오늘은 안 졸고 진짜 열심히 듣는다 A+ 가자' },
      { at: 12, text: '자~ 그래서 여기는 이렇게 저렇게 어쩌구저쩌구…', who: 'prof' },
      { at: 15, text: '엇 교수님이랑 눈 마주쳤다 웅.. (끄덕끄덕) 저 열심히 수업 듣고 있어여' },
      { at: 30, text: '??? 무슨 말이지… 교수님 진도가 너무 빨라요' },
      { at: 42, text: '그럼 누가 한번 발표해 볼까요?', who: 'prof' },
      { at: 45, text: '응? 저요? 아뇨 교수님 저한테 발표 시키지 말아주세요ㅜ' },
      { at: 60, text: '하… 앞자리 괜히 앉았나' },
    ],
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
        thoughts: [
      { at:  0, text: '오늘은 진짜 일찍 끝내고 쉬어야지!' },
      { at: 15, text: '이 박스 1px만 왼쪽으로… 아니 다시 오른쪽으로' },
      { at: 30, text: '정렬 맞췄는데 왜 안 맞아 보이지?' },
      { at: 45, text: '벌써 시간이… 저녁 뭐 먹지' },
      { at: 60, text: '폰트만 30분째 고르는 중' },
      { at: 75, text: '처음 버전이 제일 나았던 것 같은데…?' },
    ],
     dark: [0.10, 0.50],                      // 방 어둡기 [시작, 끝] (0 = 그대로, 1 = 아주 어두움)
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
      { at: 60, text: '그래도 슬슬 틀은 잡혔다' },
      { at: 75, text: '오늘은 여기까지… 내일의 나야, 힘내!' },
    ],
     dark: [0.40, 0.62],                      // 방 어둡기 [시작, 끝] (0 = 그대로, 1 = 아주 어두움)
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
      { at: 75, text: '눈이 침침하다…' },
      { at: 90, text: '오늘도 밤샘 확정.' },
    ],
     dark: [0.50, 0.72],                      // 방 어둡기 [시작, 끝] (0 = 그대로, 1 = 아주 어두움)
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
      { at:  0, text: '마감 6시간 전… 이제 진짜 시작' },
      { at: 15, text: '마감 버프 ON' },
      { at: 30, text: '새벽 감성으로 만든 거 내일 보면 후회하겠지?' },
      { at: 45, text: '눈에 감각이 없어…' },
      { at: 60, text: '잠깐만 눈 감았다 뜰까… 아니 안 돼!' },
      { at: 75, text: '전공 선택을 다시 고민하는 중' },
      { at: 90, text: '제출 완료… 이제 3시간은 잘 수 있다' },
    ],
     dark: [0.72, 0.88],                      // 방 어둡기 [시작, 끝] (0 = 그대로, 1 = 아주 어두움)
    bg: 'images/myroom.png', back: '#tasks', backText: '← 과제 다시 고르기',
    seatTitle: '과제 난이도',
    chair: 'images/legend/chair_home.png',
    info: { date: '2026.10.28', place: '집 (내 방 책상)', class: '정보인터랙션디자인기초', level: 5, note: '마감 버프 활성화로 수면 욕구 및 통증 감각 일시 차단' },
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
/* 강의실: 하루 시간대별 빛 (Lumen Studio 느낌, 주황빛 없음)
   time  : 시각 (분)
   tint  : 방 전체가 물드는 색 [r, g, b]
   dark  : tint 로 물드는 정도 (0 = 그대로)
   sun   : 창문으로 들어오는 햇살 세기 (0 = 없음)
   sunColor : 햇살 색 [r, g, b]
   bright: 배경 밝기 (1 = 그대로)
   sat   : 채도 (1 = 그대로, 작을수록 차분한 색)
   시각 사이는 자연스럽게 섞여서 바뀜 */
const SKY = [
  { time:  7 * 60,      tint: [190, 205, 240], dark: 0.20, sun: 0,    sunColor: [255, 255, 255], bright: 0.98, sat: 0.95 },  // 이른 아침
  { time:  9 * 60,      tint: [225, 235, 255], dark: 0.08, sun: 0,    sunColor: [255, 255, 255], bright: 1.00, sat: 1    },  // 9시: 거의 그대로, 살짝 차갑게
  { time: 10 * 60 + 45, tint: [255, 246, 232], dark: 0.07, sun: 0.10, sunColor: [255, 250, 238], bright: 1.03, sat: 1    },  // 11시 전: 살짝 따뜻하게
  { time: 11 * 60,      tint: [200, 215, 245], dark: 0.32, sun: 0,    sunColor: [255, 255, 255], bright: 1.00, sat: 0.85 },  // 11시: 차분한 푸른 빛 (사진 1)
  { time: 13 * 60,      tint: [205, 218, 248], dark: 0.22, sun: 0.55, sunColor: [245, 248, 255], bright: 1.08, sat: 1.1  },  // 13시: 시안처럼 맑고 푸른 빛
  { time: 17 * 60,      tint: [205, 218, 248], dark: 0.22, sun: 0.45, sunColor: [245, 248, 255], bright: 1.05, sat: 1.1  },
  { time: 19 * 60,      tint: [120, 135, 200], dark: 0.40, sun: 0,    sunColor: [255, 255, 255], bright: 0.95, sat: 0.9  },  // 저녁
  { time: 21 * 60,      tint: [ 35,  40,  95], dark: 0.60, sun: 0,    sunColor: [255, 255, 255], bright: 0.90, sat: 0.9  },  // 밤
  { time: 24 * 60,      tint: [ 25,  30,  80], dark: 0.70, sun: 0,    sunColor: [255, 255, 255], bright: 0.90, sat: 0.9  },
];

/* 시각(분) → 그때의 빛 (앞뒤 시각 사이를 섞음) */
function skyAt(clock) {
  for (let i = 0; i < SKY.length - 1; i++) {
    const A = SKY[i], B = SKY[i + 1];
    if (clock >= A.time && clock <= B.time) {
      const k = (clock - A.time) / (B.time - A.time);
      const mix = (a, b) => a + (b - a) * k;
      const mixRGB = (p, q) => p.map((v, j) => Math.round(mix(v, q[j])));
      return {
        tint:     mixRGB(A.tint, B.tint),
        dark:     mix(A.dark, B.dark),
        sun:      mix(A.sun, B.sun),
        sunColor: mixRGB(A.sunColor, B.sunColor),
        bright:   mix(A.bright, B.bright),
        sat:      mix(A.sat, B.sat),
      };
    }
  }
  return { tint: [255, 255, 255], dark: 0, sun: 0, sunColor: [255, 255, 255], bright: 1, sat: 1 };
}
const slider     = document.getElementById('timeSlider');
const pose       = document.getElementById('pose');
const clockTime  = document.getElementById('clockTime');
const clockAmPm  = document.getElementById('clockAmPm');
const seatLabel  = document.getElementById('seatLabel');
const seatGif    = document.getElementById('seatGif');
const seatBg     = document.getElementById('seatBg');
const seatBack   = document.getElementById('seatBack');
const thought    = document.getElementById('thought');
const profSay    = document.getElementById('profSay');
const profText   = document.getElementById('profText');
const nightLayer = document.getElementById('nightLayer');
const lampGlow   = document.getElementById('lampGlow');
     const sunGlow    = document.getElementById('sunGlow');
const presetBtn  = document.getElementById('presetBtn');
const presetList = document.getElementById('presetList');

const ticks      = document.querySelector('.ticks');

let frames = [];      // 지금 고른 자리의 그림 경로 목록
let totalMin = 90;    // 지금 고른 자리의 전체 시간
let startMin = 0;     // 지금 고른 자리의 시계 시작 시각 (자정부터 몇 분)
let darkRange = null; // 지금 고른 과제의 방 어둡기 [시작, 끝] (강의실은 없음)
let thoughts = [];    // 지금 고른 자리의 생각 말풍선 목록
let thoughtIdx = -1;  // 지금 보이는 말풍선 번호
let profIdx = -1;     // 지금 보이는 교수님 말풍선 번호

/* 자리 번호에 맞게 그림·시간 막대·프리셋·눈금 준비 */
 function loadSeat(n, list = SEATS) {
  const {
    folder, count, total, start, name, gif, info,
    bg = 'images/classroom.png',          // 적지 않으면 강의실
    back = '#school',
    backText = '← 자리 다시 고르기',
    seatTitle = '좌석',
    chair = 'images/legend/chair.png',thoughts: th = [],
        dark = null,
  } = list[n];
  darkRange = dark;
  thoughts = th;
  thoughtIdx = -1;
  thought.className = 'thought';
  profIdx = -1;
  profSay.className = 'prof-say';

  // 강의실이면 #seat 에 'classroom' 이름표 (벡터 스타일 적용)
  document.getElementById('seat').classList.toggle('classroom', list === SEATS);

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
  // 방 어둡기: 시간이 흐를수록 점점 어두워짐 (dark 가 있는 과제만)
  if (darkRange) {
    const d = darkRange[0] + (darkRange[1] - darkRange[0]) * (min / totalMin);   // 지금 어둡기 0~1
    const t = Math.min(d / 0.6, 1);                                            // 0: 노을, 1: 밤
    const r = Math.round(255 + (25 - 255) * t);
    const g = Math.round(150 + (30 - 150) * t);
    const b = Math.round(90 + (80 - 90) * t);
    nightLayer.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    nightLayer.style.opacity = d;
        lampGlow.style.opacity = Math.min(Math.max((d - 0.25) / 0.45, 0), 1);       // 어두워지면 스탠드 켜짐
    sunGlow.style.opacity = 0;
    seatBg.style.filter = '';                  // 방은 원래 밝기
  } else {
    // 강의실: 시계 시각에 맞는 빛
    const sky = skyAt((startMin + min) % (24 * 60));
    const [r, g, b] = sky.tint;
    nightLayer.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    nightLayer.style.opacity = sky.dark;
    lampGlow.style.opacity = 0;
    seatBg.style.filter = `blur(8px) brightness(${sky.bright}) saturate(${sky.sat})`;

    // 창문(오른쪽)에서 들어오는 햇살: 은은한 빛 + 넓고 부드러운 빛 자국
    const [sr, sg, sb] = sky.sunColor;
    const light = (a) => `rgba(${sr}, ${sg}, ${sb}, ${a})`;
    sunGlow.style.background = [
      `radial-gradient(ellipse 50% 50% at 82% 35%, ${light(0.85)}, transparent 70%)`,
      `repeating-linear-gradient(118deg, transparent 0 8%, ${light(0.6)} 12%, transparent 17%, transparent 26%)`,
    ].join(', ');
    sunGlow.style.opacity = sky.sun;
  }


  // 시계 표시 (24시간제: 20:00, 02:30 …)
  const total = startMin + Math.round(min);
  const h24 = Math.floor(total / 60) % 24;
  const m = total % 60;
  clockTime.textContent = `${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  clockAmPm.textContent = '';
    // 말풍선: '나'의 생각 / 교수님 말씀
  const now  = Math.round(min);
  const mine = thoughts.filter(t => t.who !== 'prof');
  const prof = thoughts.filter(t => t.who === 'prof');

  // 나: 지금 시간까지 나온 것 중 가장 마지막 생각
  let idx = -1;
  mine.forEach((t, i) => { if (now >= t.at) idx = i; });
  if (idx !== thoughtIdx) {
    thoughtIdx = idx;
    thought.className = 'thought';             // 애니메이션 초기화
    if (idx >= 0) {
      thought.textContent = mine[idx].text;
      void thought.offsetWidth;                // 다시 튀어나오게 하는 트릭
      thought.className = 'thought show ' + (idx % 2 === 0 ? 'left' : 'right');   // 왼쪽·오른쪽 번갈아
    }
  }

  // 교수님: at분부터 until분 전까지만 보임 (until 없으면 10분 동안)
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

  const frames = [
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
  if (!opening) frames.reverse().forEach(f => { if (f.offset) f.offset = 1 - f.offset; });

  return box.animate(frames, {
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
  if (opening) box.classList.add('open');

  if (tv) await tvBox(box, btn, opening);     // 왼쪽: TV 효과
  else await genie(box, btn, opening).finished;   // 오른쪽: 빨려 나오기

  if (!opening) box.classList.remove('open');
  delete box.dataset.busy;
}

dockGif.addEventListener('click',  () => togglePanel(gifBox, dockGif, true));
dockInfo.addEventListener('click', () => togglePanel(infoBox, dockInfo, false));
