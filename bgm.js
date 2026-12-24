/* =========================================================
   배경음악 (BGM)
   장면마다 곡을 바꿔 틀고, 바뀔 때는 서서히 넘어감
   · 크롬은 화면을 한 번 클릭하기 전엔 소리를 막아서, 첫 클릭부터 재생
   · 오른쪽 위 🔊 버튼으로 끄고 켜기 (껐는지는 기억해 둠)
   · 다른 탭으로 가면 잠시 멈추고, 돌아오면 이어서
   ========================================================= */

/* ----- 곡 목록 : audio 폴더에 이 이름으로 넣으면 돼요 ----- */
const BGM_TRACKS = {
  start: { src: "audio/amb_field.mp3", volume: 0.3 }, // 시작화면: 바람 · 풀 소리 (자연 소리)
  homeEvening: { src: "audio/bgm_home_evening.mp3", volume: 0.15 }, // 집: 방에 들어왔을 때 · 과제 고르기 (잔잔한 음악)
  school: { src: "audio/amb_classroom.mp3", volume: 0.15 }, // 강의실에 들어왔을 때: 웅성웅성
  ending: { src: "audio/bgm_ending.mp3", volume: 0.2 }, // 엔딩: 잔잔한 코티지코어 음악
};
const BGM_FADE = 800; // 곡이 바뀔 때 서서히 넘어가는 시간 (ms)

/* ----- 앉은 뒤 생활 소리 (음악 대신 깔림) ----- */
const ROOM_AMB = { src: "audio/amb_room.mp3", volume: 0.5 }; // 방: 키보드 · 마우스 · 시계 초침
const LECTURE_AMB = { src: "audio/amb_lecture.mp3", volume: 0.5 }; // 강의실: 분필 · 필기 · 종이 · 타자 · 새소리

/* ----- 효과음 ----- */
const SFX = {
  whoosh: { src: "audio/sfx_whoosh.mp3", volume: 0.7 }, // 일기장이 하늘에서 떨어질 때 슈우욱
  thud: { src: "audio/sfx_thud.mp3", volume: 0.8 }, // 바닥에 쿵
  popup: { src: "audio/sfx_popup.mp3", volume: 0.45 }, // 미션 팝업 · 조각 획득 팝업이 열릴 때
  tok: { src: "audio/sfx_tok.mp3", volume: 0.35 }, // 작은 알림 · HOW TO PLAY 창
  bookopen: { src: "audio/sfx_bookopen.mp3", volume: 0.8 }, // 바닥의 일기장을 클릭해서 펼칠 때
  bookclose: { src: "audio/sfx_bookclose.mp3", volume: 0.8 }, // 미션을 받고 작은 일기장이 다시 덮일 때
  paper: { src: "audio/sfx_bookopen.mp3", volume: 0.6 }, // 일기장에서 모은 기록(메모지)을 누를 때
  chairSchool: { src: "audio/sfx_chair_school.mp3", volume: 0.2 }, // 강의실 의자에 앉을 때
  chairHome: { src: "audio/sfx_chair_home.mp3", volume: 0.2 }, // 방에서 과제를 골라 앉을 때
  door: { src: "audio/sfx_door.mp3", volume: 0.5 }, // 집 · 학교에 들어갈 때, 시작화면으로 돌아올 때
  clickGif: { src: "audio/sfx_click_gif.mp3", volume: 0.2 }, // 왼쪽 아래 GIF 아이콘
  clickHome: { src: "audio/sfx_click_home.mp3", volume: 0.3 }, // 집: 보고서 · 프리셋 버튼
  clickSchool: { src: "audio/sfx_click_school.mp3", volume: 0.5 }, // 학교: 보고서 · 프리셋 버튼
  folder: { src: "audio/sfx_folder.mp3", volume: 0.5 }, // 방 의자를 눌러 과제 폴더 창이 뜰 때
  swoosh: { src: "audio/sfx_swoosh.mp3", volume: 0.6 }, // 일기장 마지막 장(???)을 눌러 엔딩으로 갈 때
  ui: { src: "audio/sfx_ui.mp3", volume: 0.4 }, // 돌아가기 · 다시 고르기 · 일기장 아이콘 · 일기장 닫기
  write: { src: "audio/sfx_write.mp3", volume: 0.5 }, // 일기 조각을 처음 펼쳐 글이 써질 때 (최초 1회)
};

(() => {
  const game = document.querySelector(".game");
  if (!game) return;

  const MUTE_KEY = "sittingDiary.mute";
  let muted = false;
  try {
    muted = localStorage.getItem(MUTE_KEY) === "1";
  } catch (e) {}
  let unlocked = false; // 첫 클릭 전에는 재생 안 함
  let nowKey = null; // 지금 틀고 있는 곡 이름
  let nowAudio = null;
  let landed = false; // 첫 연출에서 일기장이 땅에 닿았는지

  const hash = () => location.hash || "#start";
  const loading = () => !!document.getElementById("loader");

  /* 앉은 자리가 집인지 학교인지 (script.js 가 저장해 둔 값) */
  function seatPlace() {
    try {
      return (JSON.parse(localStorage.getItem("sittingSpot")) || {}).place || "school";
    } catch (e) {
      return "school";
    }
  }
  function inHome() {
    const h = hash();
    return h === "#home" || h === "#tasks" || (h === "#seat" && seatPlace() === "home");
  }

  /* 지금 장면에 맞는 곡 (자리에 앉으면 음악은 끄고 생활 소리만) */
  function trackForScene() {
    if (loading()) return landed ? "start" : null; // 첫 로딩 중엔 조용히, 땅에 닿으면 바람 소리
    const h = hash();
    if (h === "#home" || h === "#tasks") return "homeEvening";
    if (h === "#school") return "school";
    if (h === "#ending") return "ending";
    if (h === "#seat") return null;
    return "start";
  }

  /* 소리 크기를 ms 동안 to 까지 */
  function fade(audio, to, ms, done) {
    const from = audio.volume,
      t0 = performance.now();
    cancelAnimationFrame(audio._fade);
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      audio.volume = Math.min(1, Math.max(0, from + (to - from) * k));
      if (k < 1) audio._fade = requestAnimationFrame(step);
      else if (done) done();
    };
    audio._fade = requestAnimationFrame(step);
  }

  /* 새 오디오 만들기 */
  function makeAudio(src, loop) {
    const a = src ? new Audio(src) : new Audio(); // 빈 주소("")를 주면 페이지 주소로 바뀌니 따로

    a.loop = loop;
    a.preload = "auto";
    return a;
  }

  /* 반복 재생 소리를 처음부터 서서히 틀기 (막히면 onFail) */
  function start(a, src, volume, onFail) {
    a._unlocking = false;
    cancelAnimationFrame(a._fade);
    a.src = src;
    a.volume = 0;
    a.muted = muted;
    a.play()
      .then(() => fade(a, volume, BGM_FADE))
      .catch(onFail);
  }

  /* 곡은 오디오 두 개를 번갈아 씀 (첫 클릭 때 미리 '허락'을 받아 두어서, 나중에 장면이 바뀌어도 막히지 않음) */
  const players = [makeAudio(null, true), makeAudio(null, true)];
  let cur = 0;

  function play(key) {
    if (key === nowKey) return; // 같은 곡이면 그대로 이어서
    const old = nowAudio;
    if (old) fade(old, 0, BGM_FADE, () => old.pause()); // 이전 곡은 서서히 끄기
    nowKey = key;
    nowAudio = null;
    if (!BGM_TRACKS[key]) return;

    cur = 1 - cur;
    const a = (nowAudio = players[cur]);
    start(a, BGM_TRACKS[key].src, BGM_TRACKS[key].volume, () => {
      // 막혔거나 파일이 없으면: 다음 클릭 때 다시 시도
      if (nowAudio === a) nowKey = nowAudio = null;
    });
  }

  /* 앉은 뒤 생활 소리: 방 / 강의실 */
  const room = makeAudio(null, true);
  let roomOn = null; // 지금 틀고 있는 생활 소리
  function updateRoom() {
    const want = hash() === "#seat" && !loading() ? (inHome() ? ROOM_AMB : LECTURE_AMB) : null;
    if (want === roomOn) return;
    roomOn = want;
    if (want) start(room, want.src, want.volume, () => (roomOn = null));
    else fade(room, 0, BGM_FADE, () => room.pause());
  }

  function update() {
    play(trackForScene());
    updateRoom();
  }

  /* 효과음 오디오 (미리 불러 둠) */
  const sfxCache = {};
  for (const [k, v] of Object.entries(SFX)) sfxCache[k] = makeAudio(v.src, false);

  /* ----- 효과음 재생 (tryAnyway: 첫 클릭 전이라도 브라우저가 허락하면 재생) ----- */
  function sfx(key, tryAnyway) {
    if (muted || !SFX[key] || (!unlocked && !tryAnyway)) return;
    const a = sfxCache[key];
    cancelAnimationFrame(a._fade);
    a._unlocking = false;
    a.pause();
    a.currentTime = 0; // 처음부터 다시
    a.muted = false;
    a.volume = SFX[key].volume;
    a.play().catch(() => {});
  }

  /* 첫 클릭 · 첫 키 입력에서 모든 소리를 한 번씩 무음으로 틀어 허락받기 */
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    [...players, room, ...Object.values(sfxCache)].forEach((a) => {
      if (!a.paused) return; // 이미 나오고 있는 소리는 건드리지 않음
      if (!a.src) a.src = SFX.tok.src;
      a.muted = true;
      a._unlocking = true;
      a.play()
        .then(() => {
          if (a._unlocking && a !== nowAudio) {
            a.pause();
            a.currentTime = 0;
          } // 그 사이 진짜로 틀었으면 그대로 둠
        })
        .catch(() => {})
        .finally(() => {
          a._unlocking = false;
          a.muted = muted;
        });
    });
    update();
  }
  document.addEventListener("pointerdown", unlock, { once: true, capture: true });
  document.addEventListener("keydown", unlock, { once: true, capture: true });

  /* ----- 장면이 바뀔 때: 문 소리 · 의자 소리 · 곡 바꾸기 ----- */
  let prevHash = hash(); // 바로 전 장면
  const INSIDE = ["#home", "#tasks", "#school", "#seat"];
  window.addEventListener("hashchange", () => {
    const now = hash();
    // 시작화면 → 집 · 학교: 문 열고 들어가기 / 안 → 시작화면: 문 열고 나오기
    if (
      (prevHash === "#start" && (now === "#home" || now === "#school")) ||
      (INSIDE.includes(prevHash) && now === "#start")
    )
      sfx("door");
    // 자리를 골라 앉는 순간: 방 의자 / 강의실 의자
    if (now === "#seat") sfx(seatPlace() === "home" ? "chairHome" : "chairSchool");
    prevHash = now;
    update();
  });

  /* 첫 로딩 연출 소리: loader.js · mission.js 가 보내는 신호 */
  document.addEventListener("loader:fall", () => sfx("whoosh", true)); // 슈욱
  document.addEventListener("loader:thud", () => sfx("thud", true)); // 쿵
  const landNow = (ms) => () => {
    landed = true; // 책이 땅에 닿음 · 미션을 받음 → 바람 소리 시작
    setTimeout(update, ms);
  };
  document.addEventListener("loader:land", landNow(250));
  document.addEventListener("mission:accepted", landNow(300));
  document.addEventListener("loader:done", () => setTimeout(update, 300));

  /* ----- 다른 탭으로 가면 멈추고, 돌아오면 이어서 ----- */
  document.addEventListener("visibilitychange", () => {
    for (const a of [...players, room]) {
      if (document.hidden && !a.paused) {
        a._away = true;
        a.pause();
      } else if (!document.hidden && a._away) {
        a._away = false;
        a.play().catch(() => {});
      }
    }
  });

  /* ----- 🔊 끄기 · 켜기 버튼 (오른쪽 위 일기장 아이콘 왼쪽) ----- */
  const SPEAKER = '<path d="M4 9v6h4l5 4V5L8 9z" />';
  const ON = `<svg viewBox="0 0 24 24">${SPEAKER}<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>`;
  const OFF = `<svg viewBox="0 0 24 24">${SPEAKER}<path d="M17 9.5l5 5M22 9.5l-5 5" /></svg>`;
  const btn = document.createElement("button");
  btn.className = "bgm-btn";
  btn.type = "button";
  game.appendChild(btn);

  function drawBtn() {
    btn.innerHTML = muted ? OFF : ON;
    btn.classList.toggle("off", muted);
    btn.setAttribute("aria-label", muted ? "소리 켜기" : "소리 끄기");
  }
  btn.addEventListener("click", () => {
    muted = !muted;
    try {
      localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    } catch (e) {}
    for (const a of [...players, room]) a.muted = muted;
    if (muted) for (const a of Object.values(sfxCache)) a.pause(); // 나오던 효과음도 바로 멈춤
    drawBtn();
  });
  drawBtn();

  /* ----- 팝업이 열리는 순간을 지켜보다가 효과음 (다른 파일은 안 고쳐도 됨) ----- */
  function watch(el, cls, key) {
    if (!el) return;
    let was = el.classList.contains(cls);
    new MutationObserver(() => {
      const now = el.classList.contains(cls);
      if (now && !was) sfx(key);
      was = now;
    }).observe(el, { attributes: true, attributeFilter: ["class"] });
  }
  watch(document.getElementById("mission"), "open", "popup"); // 미션 팝업
  watch(document.querySelector(".dy-get"), "open", "popup"); // 일기 조각 획득 팝업
  watch(document.getElementById("diaryToast"), "show", "tok"); // 위쪽 작은 알림
  watch(document.getElementById("guide"), "open", "tok"); // HOW TO PLAY 창

  /* 작은 일기장이 펼쳐질 때 · 덮일 때 (mission.js 의 flipMiniBook 을 감싸서 소리만 더함) */
  if (typeof flipMiniBook === "function") {
    const baseFlip = flipMiniBook;
    flipMiniBook = function (open) {
      sfx(open ? "bookopen" : "bookclose");
      return baseFlip.apply(this, arguments);
    };
  }

  /* ----- 버튼 클릭 소리 (다른 파일이 화면을 바꾸기 전에 먼저 확인하도록 capture) ----- */
  let writeStop = 0;
  document.addEventListener(
    "click",
    (e) => {
      const on = (sel) => e.target.closest(sel);
      if (on(".diary .dy-tile.got")) sfx("paper"); // 일기장에서 모은 기록(메모지)
      else if (on(".diary .dy-epi")) {
        // 8장을 다 모으고 마지막 장(???)을 눌러 엔딩으로 넘어갈 때 파앗
        if (typeof DiaryStore !== "undefined" && DiaryStore.isComplete() && hash() !== "#ending") sfx("swoosh");
      } else if (on(".room-chair")) sfx("folder"); // 방 의자 → 과제 폴더 창
      else if (on(".back, #seatBack, #missionBtn, .dy-close, #missionStart")) {
        sfx("ui");
        if (on(".dy-close")) {
          // 일기장을 닫으면 쓰는 소리도 멈춤
          clearTimeout(writeStop);
          sfxCache.write.pause();
        }
      } else if (on("#dockGif")) sfx("clickGif");
      else if (on("#dockInfo, #presetBtn, #presetList button")) sfx(inHome() ? "clickHome" : "clickSchool");
    },
    true,
  );

  /* 일기가 한 줄씩 써질 때 사각사각: 조각 · 마지막 장을 처음 펼칠 때만 (diary.js 가 그때만 reveal 을 붙임) */
  const page = document.querySelector(".dy-right");
  if (page)
    new MutationObserver((recs) => {
      const turnedOn = recs.some((r) => !(r.oldValue || "").includes("reveal"));
      if (!turnedOn || !page.classList.contains("reveal")) return;
      if (!page.querySelector(".dy-info, .dy-sign")) return; // 첫 미션 안내(프롤로그)는 빼기
      const lines = page.querySelectorAll(".dy-body p, .dy-ps, .dy-sign").length;
      const a = sfxCache.write;
      clearTimeout(writeStop);
      sfx("write");
      // CSS: 첫 줄 0.6초 뒤 시작, 한 줄 0.9초, 다음 줄은 0.6초 간격 → 마지막 줄이 다 써지면 멈춤
      const end = 600 + (lines - 1) * 600 + 900;
      writeStop = setTimeout(() => fade(a, 0, 300, () => a.pause()), end - 300);
    }).observe(page, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });

  // 다른 파일에서도 쓸 수 있게
  window.Bgm = { play, update, sfx, isMuted: () => muted, now: () => nowKey };
})();
