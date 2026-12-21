/* =========================================================
   미션: 일기 조각 8개 모으기 — 데이터 + 저장
   (script.js 보다 먼저 불러옴)
   ========================================================= */

/* ----- 일기 조각 8개 -----
   id       : 조각 이름표 (school-1 ~ 4, home-1 ~ 4)
   place    : 'school' 또는 'home'
   no       : SEATS / TASKS 번호 (어느 자리·과제와 연결되는지)
   title    : 왼쪽 칸에 보이는 자리 · 과제 이름
   diaryNo  : 일기 번호 (날짜 순서, DIARY 01 ~ 08)
   heading  : 일기 제목
   date     : 날짜 · day : 요일
   time     : 시간대 · course : 수업 · 과제 이름
   where    : 장소
   weather  : 그날 날씨
   mood     : 그날 기분 (이모지 하나)
   oneLine  : 잠긴 칸 힌트 (강의실 자리 설명)
   body     : 일기 본문 (한 줄씩)
   ps       : 맨 아래 P.S. */
const DIARY_PIECES = [
  /* ---------- 학교 ---------- */
  {
    id: "school-1",
    place: "school",
    no: 1,
    title: "끝나자마자 나갈 거라석",
    diaryNo: 1,
    heading: "앉자마자 집에 가고 싶다.",
    date: "2026.10.21",
    day: "수요일",
    time: "09:00 – 10:30",
    course: "사고와 표현",
    where: "한누리관 206호 · 맨 뒷줄 좌측 1번째",
    weather: "맑음",
    mood: "😪",
    oneLine: "문에서 제일 가까운 자리",
    body: [
      "오늘은 수업 끝나자마자 나가려고 맨 뒷줄 바깥쪽에 앉았다.",
      "나름 전략적인 자리 선정이었다.",
      "&nbsp;",
      "아침 수업이라 그런지 아무리 고쳐 앉아도 잠이 온다.",
      "처음에는 허리를 펴고 앉았는데 정신을 차려 보니 의자에 거의 누워 있었다.",
      "수업은 90분인데 왜 체감상 3시간이지?",
      "&nbsp;",

      "아무튼 오늘도 무사히 출석했다. 출석에 의의를 두기로 했다.",
    ],
    ps: "집에서 나온 지 얼마 안 됐는데 벌써 집에 가고 싶다.",
  },
  {
    id: "school-2",
    place: "school",
    no: 2,
    title: "눈에 안 띄고 싶어석",
    diaryNo: 3,
    heading: "교수님, 저는 없는 사람입니다.",
    date: "2026.10.26",
    day: "월요일",
    time: "10:00 – 11:30",
    course: "사고와 표현",
    where: "한누리관 206호 · 맨 뒷줄 우측 3번째",
    weather: "흐림",
    mood: "🫣",
    oneLine: "앞사람 뒤에 숨는 자리",
    body: [
      "밀린 과제가 있어서 오늘은 최대한 눈에 안 띄는 뒷자리에 앉았다.",
      "앞사람 뒤에 몸을 슬쩍 숨기고 조용히 내 할 일을 했다.",
      "&nbsp;",

      "이 정도면 교수님한테 안 보이겠지?",
      "근데 괜히 교수님이 이쪽을 쳐다보시는 것 같다.",
      "그럴 때마다 급하게 허리를 펴고 세상 열심히 듣는 학생인 척했다.",
      "&nbsp;",

      "수업 듣는 것보다 자연스럽게 수업 듣는 척하는 게 더 힘들다.",
    ],
    ps: "오늘의 목표는 학습이 아니라 은신.",
  },
  {
    id: "school-3",
    place: "school",
    no: 3,
    title: "자리 없어서 여기 앉았석",
    diaryNo: 5,
    heading: "내 자리는 내가 정하는 게 아니었다.",
    date: "2026.10.27",
    day: "화요일",
    time: "11:00 – 12:00",
    course: "English for Academic Purposes",
    where: "한누리관 106호 · 중간줄 우측 3번째",
    weather: "바람",
    mood: "😮‍💨",
    oneLine: "늦게 와서 남은 아무 자리",
    body: [
      "오늘은 강의실에 조금 늦게 도착했다.",
      "역시 좋은 자리는 이미 다 나갔다.",
      "&nbsp;",

      "남아 있는 자리에 조용히 앉았는데 뭔가 불편하다.",
      "화면을 보려고 고개를 빼고, 몸을 옆으로 기울이고,",
      "다시 자세를 고쳐 앉았다.",
      "&nbsp;",

      "영어 공부를 하러 왔는데 어째 목 스트레칭을 더 많이 한 것 같다.",
      "다음부터는 10분 일찍 와야지. 저번에도 이렇게 다짐했던 것 같지만.",
    ],
    ps: "좌석 선택권은 일찍 오는 자에게만 주어진다.",
  },
  {
    id: "school-4",
    place: "school",
    no: 4,
    title: "수업 열심히 듣자석",
    diaryNo: 8,
    heading: "앞자리에 앉으면\n공부를 잘할 줄 알았다.",
    date: "2026.10.28",
    day: "수요일",
    time: "13:00 – 14:00",
    course: "English for Academic Purposes",
    where: "한누리관 106호 · 맨 앞줄 좌측 2번째",
    weather: "햇살 가득",
    mood: "😵",
    oneLine: "교수님과 눈 마주치는 자리",
    body: [
      "오늘은 정말 열심히 수업을 듣겠다는 마음으로 맨 앞자리에 앉았다.",
      "허리도 펴고, 교수님 말씀에 고개도 끄덕이고. 시작은 꽤 좋았다.",
      "&nbsp;",

      "문제는 어젯밤에 잠을 제대로 못 잤다는 것이다.",
      "시간이 지날수록 고개가 자꾸 아래로 떨어진다.",
      "교수님과 너무 가까워서 마음대로 졸 수도 없다.",
      "&nbsp;",
      "앞자리가 이렇게 긴장되는 자리였나?",
      "그래도 오늘만큼은 열심히 듣는 학생이었다.",
      "다음 수업은 다시 뒷자리로 가야겠다.",
    ],
    ps: "학구열은 A+, 체력은 F.",
  },

  /* ---------- 집 ---------- */
  {
    id: "home-1",
    place: "home",
    no: 1,
    title: "커뮤니케이션디자인기초",
    diaryNo: 2,
    heading: "1px 때문에 이러고 있다.",
    date: "2026.10.22",
    day: "목요일",
    time: "17:00 – 18:15",
    course: "커뮤니케이션디자인기초",
    where: "집 · 내 방 책상",
    weather: "노을",
    mood: "🧐",
    oneLine: "1px을 옮겼다 되돌리는 저녁",
    body: [
      "오늘은 진짜 과제를 빨리 끝내고 쉬려고 했다.",
      "근데 글자 위치가 미묘하게 거슬린다.",
      "왼쪽으로 1px, 오른쪽으로 1px.",
      "확대했다가 축소했다가… 그렇게 한참을 수정했다.",
      "&nbsp;",
      "작업에 집중하다 보니 얼굴이 모니터에 점점 가까워졌다.",
      "이러다 모니터 안으로 들어갈 듯하다.",
      "&nbsp;",
      "결국 처음 디자인이 제일 괜찮았다.",
      "내 75분 돌려줘.",
    ],
    ps: "디자인 정렬은 완벽한데 척추 정렬은 엉망이다.",
  },
  {
    id: "home-2",
    place: "home",
    no: 2,
    title: "AR·VR서비스기획론",
    diaryNo: 4,
    heading: "아이디어야, 어디 있니?",
    date: "2026.10.26",
    day: "월요일",
    time: "20:00 – 21:15",
    course: "AR·VR서비스기획론",
    where: "집 · 내 방 책상",
    weather: "밤",
    mood: "🫠",
    oneLine: "아이디어를 기다리는 밤",
    body: [
      "학교에서 그렇게 앉아 있었는데 집에 오자마자 또 앉았다.",
      "오늘은 기획 과제를 해야 하는데…",
      "아무리 생각해도 좋은 아이디어가 안 떠오른다.",
      "&nbsp;",
      "턱을 괴고, 다리를 꼬고, 등받이에 기대고. 자세는 계속 바뀌는데 아이디어는 그대로다.",
      "레퍼런스라도 찾아보려고 핀터레스트를 켰다.",
      "&nbsp;",
      "예쁜 건 많은데 정작 내 과제에 쓸 건 없다.",
      "일단 내일 다시 생각해 봐야겠다.",
    ],
    ps: "창의력은 로딩 중. 엉덩이는 정상 근무 중.",
  },
  {
    id: "home-3",
    place: "home",
    no: 3,
    title: "AR·VR프레이밍디자인",
    diaryNo: 6,
    heading: "AI야, 다른 건 건드리지 말라고.",
    date: "2026.10.27",
    day: "화요일",
    time: "21:00 – 22:30",
    course: "AR·VR프레이밍디자인",
    where: "집 · 내 방 책상",
    weather: "깊은 밤",
    mood: "😤",
    oneLine: "AI와 끝없이 씨름한 밤",
    body: [
      "AI를 쓰면 과제를 빨리 끝낼 수 있을 줄 알았다.",
      "색상만 바꿔 달라고 했는데 형태까지 바꿨다.",
      "형태를 원래대로 돌려 달라고 했더니 이번에는 색상이 이상해졌다.",
      "&nbsp;",
      "'다른 건 절대 건드리지 마.'",
      "이 말을 오늘 몇 번이나 했는지 모르겠다.",
      "&nbsp;",
      "처음에는 열정적으로 모니터를 바라봤는데 이제는 등받이에 기대서 결과물이 나오기만 기다리고 있다.",
      "내가 AI를 사용하는 건지 AI가 나를 훈련시키는 건지 모르겠다.",
    ],
    ps: "인공지능과 인간의 자존심을 건 한판 승부.",
  },
  {
    id: "home-4",
    place: "home",
    no: 4,
    title: "정보인터랙션디자인기초",
    diaryNo: 7,
    heading: "내일의 나에게 미뤘더니 내가 왔다.",
    date: "2026.10.28",
    day: "수요일",
    time: "02:00 – 03:30",
    course: "정보인터랙션디자인기초",
    where: "집 · 내 방 책상",
    weather: "새벽",
    mood: "🥱",
    oneLine: "마감 6시간 전, 새벽 2시",
    body: [
      "새벽 두 시. 남들은 자고 있을 시간에 나는 아직도 과제 중이다.",
      "어제의 내가 내일의 나에게 미뤄 둔 과제를 오늘의 내가 하고 있다.",
      "&nbsp;",
      "신기하게도 마감이 가까워지니까 그렇게 안 떠오르던 아이디어가",
      "막 떠오른다. 진작 이랬으면 얼마나 좋았을까.",
      "&nbsp;",
      "엉덩이는 아프고 다리는 저리지만",
      "지금 일어나면 흐름이 끊길 것 같아서 계속 앉아 있었다.",
      "내일은 꼭 일찍 자야지.",
      "아, 이미 오늘이구나.",
    ],
    ps: "마감 버프 활성화. 인간과 의자의 경계가 흐려지는 중.",
  },
];

/* ----- 8개를 다 모으면 열리는 에필로그 ----- */
const DIARY_EPILOGUE = {
  title: "관찰을 마치며",
  body: [
    "&nbsp;",
    "매일같이 앉아 있던 의자,",
    "그 위에서 보낸 수많은 시간들.",
    "&nbsp;",
    "당연하게만 생각했던 나의 앉는 모습은",
    "생각보다 다양한 이야기를 담고 있었다.",
    "&nbsp;",
    "무심코 지나쳤던 일상의 작은 습관들.",
    "이제는 조금 더 신경 써 보기로 했다.",
    "&nbsp;",
    "오늘의 착석 일기는 여기까지!",
    "내일은 조금 다르게 앉아 볼까?",
  ],
  sign: "— 드디어 착석을 마친 나",
};

/* =========================================================
   저장: 브라우저(localStorage)에 수집 상태를 기억
   새로고침하거나 다시 들어와도 그대로 남음
   ========================================================= */
const DiaryStore = (() => {
  const KEY = "sittingDiary.v1";
  const blank = () => ({
    pieces: [],
    missionSeen: false,
    started: false,
    epilogueSeen: false,
  });

  function read() {
    try {
      return { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) };
    } catch (e) {
      return blank();
    }
  }
  function write(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      /* 저장이 막혀 있어도 게임은 계속 */
    }
  }

  let data = read();

  return {
    total: DIARY_PIECES.length, // 8

    /* 조각 */
    idOf(place, no) {
      return `${place}-${no}`;
    }, // ('school', 2) → 'school-2'
    get(id) {
      return DIARY_PIECES.find((p) => p.id === id);
    },
    has(id) {
      return data.pieces.includes(id);
    },
    list() {
      return [...data.pieces];
    }, // 모은 순서대로
    count() {
      return data.pieces.length;
    },
    isComplete() {
      return data.pieces.length >= DIARY_PIECES.length;
    },

    /* 조각 얻기: 처음 얻으면 true, 이미 있으면 false
       처음 얻을 때 'diary:collect' 이벤트를 보냄 (알림·배지용) */
    add(id) {
      if (!this.get(id) || this.has(id)) return false;
      data.pieces.push(id);
      write(data);
      document.dispatchEvent(
        new CustomEvent("diary:collect", {
          detail: {
            id,
            piece: this.get(id),
            count: this.count(),
            total: this.total,
            complete: this.isComplete(),
          },
        }),
      );
      return true;
    },

    /* 미션 팝업 · START · 에필로그 기록 */
    missionSeen() {
      return data.missionSeen;
    },
    setMissionSeen() {
      data.missionSeen = true;
      write(data);
    },
    started() {
      return data.started;
    },
    setStarted() {
      data.started = true;
      write(data);
    },
    epilogueSeen() {
      return data.epilogueSeen;
    },
    setEpilogueSeen() {
      data.epilogueSeen = true;
      write(data);
    },

    /* 처음부터 다시 */
    reset() {
      data = blank();
      write(data);
      document.dispatchEvent(new CustomEvent("diary:reset"));
    },
  };
})();
