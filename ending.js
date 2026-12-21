/* =========================================================
   엔딩 장면
   일기장의 마지막 장 칸을 누르면 (8장을 다 모았을 때)
   화면이 하얗게 번지며 #ending 으로 → 엔딩 영상 (강의실 → 방, 일어나 기지개)
   → 영상이 끝나면 마지막 장면에 멈추고 크레딧이 천천히 올라감
   → 크레딧이 끝나면 오른쪽 아래 버튼
   ========================================================= */

const ENDING_VIDEO = "video/ending.mp4"; // 엔딩 영상 파일

/* 말풍선 문구와 나오는 때 (영상 시작부터 몇 초 뒤) — 자유롭게 고쳐도 돼요 */
const ENDING_SAY_UP = "으아… 허리야…"; // 의자에서 일어날 때
const ENDING_SAY_STAND = "드디어 서보네"; // 일어서서 기지개 켤 때 (끝까지 남음)
const ENDING_SAY_UP_AT = 7.4;
const ENDING_SAY_STAND_AT = 8.8;

/* 크레딧 (줄마다 한 줄씩 — 자유롭게 고쳐도 돼요)
   '# '  로 시작 : 큰 제목
   '## ' 로 시작 : 작은 소제목 (역할)
   빈 줄        : 띄우기
   나머지       : 보통 글
   맨 마지막 줄은 화면 가운데에 멈춰서 남아요 */
const ENDING_CREDITS = `
# SITTING MAN
THE WAY I SIT

## 기획 · 디자인 · 개발
박유민

## 소속
상명대학교 디자인대학 커뮤니케이션디자인학과

## 영상 · 이미지 생성 · 코드 작성
Claude · ChatGPT · Gemini

## 효과음 · 배경음
Pixabay

## 함께 쓴 도구
Figma · Claude · Adobe Illustrator · Adobe Photoshop



오늘도 오래 앉아 있었던 당신에게

# THANK YOU FOR PLAYING
`;

const ENDING_CREDITS_SPEED = 11; // 화면 높이만큼 올라가는 데 걸리는 시간 (초) — 클수록 천천히

(() => {
  const game = document.querySelector(".game");
  if (!game) return;

  /* ----- 장면 만들기 (index.html 에 따로 넣지 않아도 됨) ----- */
  const scene = document.createElement("section");
  scene.id = "ending";
  scene.className = "scene end";
  scene.innerHTML = `
    <video class="end-video" src="${ENDING_VIDEO}" playsinline preload="auto"></video>
    <div class="end-talk"><p class="end-say"></p></div>
    <div class="end-credits"><div class="end-roll"></div></div>
    <div class="end-btns">
      <button class="end-replay" type="button">처음부터 다시 하기</button>
      <button class="end-diary" type="button">일기장 보기</button>
    </div>
    <button class="end-skip" type="button">건너뛰기 ▸▸</button>`;
  game.appendChild(scene);

  const flash = document.createElement("div");
  flash.className = "end-flash";
  game.appendChild(flash);

  const $ = (s) => scene.querySelector(s);
  const video = $(".end-video"); // 영상 속 소리도 함께 (배경음악은 그 아래 그대로)
  const soundOff = () => !!(window.Bgm && Bgm.isMuted()); // 오른쪽 위 🔊 버튼을 따라감
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest(".bgm-btn"))
        setTimeout(() => {
          video.muted = soundOff();
        }, 0);
    },
    true,
  );
  const talkBox = $(".end-talk"),
    say = $(".end-say");
  let said = 0; // 0: 아직 · 1: 일어날 때 말함 · 2: 기지개 때 말함
  function talk(text) {
    // 말풍선 글을 바꾸고 톡 튀어나오게
    say.textContent = text;
    talkBox.classList.remove("talk");
    void say.offsetWidth;
    talkBox.classList.add("talk");
  }
  video.addEventListener("timeupdate", () => {
    // 영상 시간에 맞춰 말풍선
    const t = video.currentTime;
    if (said < 1 && t >= ENDING_SAY_UP_AT) {
      said = 1;
      talk(ENDING_SAY_UP);
    }
    if (said < 2 && t >= ENDING_SAY_STAND_AT) {
      said = 2;
      talk(ENDING_SAY_STAND);
    }
  });

  /* ----- 크레딧 만들기 ----- */
  const credits = $(".end-credits"),
    roll = $(".end-roll");
  ENDING_CREDITS.trim()
    .split("\n")
    .forEach((line) => {
      const el = document.createElement("p");
      const t = line.trim();
      if (t.startsWith("## ")) {
        el.className = "cr-role";
        el.textContent = t.slice(3);
      } else if (t.startsWith("# ")) {
        el.className = "cr-title";
        el.textContent = t.slice(2);
      } else if (!t) {
        el.className = "cr-gap";
      } else {
        el.className = "cr-name";
        el.textContent = t;
      }
      roll.appendChild(el);
    });
  let rollAnim = null;
  function rollEnd() {
    // 마지막 줄이 화면 가운데에 오는 위치
    const H = credits.clientHeight,
      last = roll.lastElementChild;
    return -(H / 2 + last.offsetTop + last.offsetHeight / 2);
  }
  function startCredits(id) {
    scene.classList.add("credits");
    const to = rollEnd(),
      H = credits.clientHeight;
    rollAnim = roll.animate(
      [{ transform: "translateY(0)" }, { transform: `translateY(${to}px)` }],
      {
        duration: (-to / H) * ENDING_CREDITS_SPEED * 1000,
        easing: "cubic-bezier(0.2, 0, 0.4, 1)",
        fill: "forwards",
      },
    );
    rollAnim.finished
      .then(() => {
        if (id === runId) showButtons();
      })
      .catch(() => {});
  }
  function showButtons() {
    playing = false;
    scene.classList.add("done");
  }

  /* ----- 영상 재생 (건너뛰기를 누르면 바로 마지막 장면으로) ----- */
  let playing = false,
    runId = 0;

  function resetScene() {
    playing = false;
    video.pause();
    try {
      video.currentTime = 0;
    } catch (e) {}
    scene.classList.remove("play", "done", "credits");
    runId++;
    if (rollAnim) {
      rollAnim.cancel();
      rollAnim = null;
    }
    said = 0;
    talkBox.classList.remove("talk");
  }

  function play() {
    resetScene();
    playing = true;
    scene.classList.add("play");
    video.muted = soundOff();
    video.play().catch(() => {
      // 소리 때문에 막히면 소리 없이라도 재생
      video.muted = true;
      video.play().catch(() => finish()); // 그래도 막히면 바로 끝 장면
    });
  }

  function lastFrame() {
    // 영상의 마지막 화면에 멈춤
    video.pause();
    if (video.duration && video.currentTime < video.duration - 0.1) {
      try {
        video.currentTime = video.duration - 0.05;
      } catch (e) {}
    }
  }

  function finish() {
    // 건너뛰기: 마지막 화면 + 크레딧 끝 + 버튼
    lastFrame();
    scene.classList.add("play");
    if (!scene.classList.contains("credits")) startCredits(runId);
    if (rollAnim) rollAnim.finish();
    showButtons();
  }

  video.addEventListener("ended", () => {
    // 영상이 끝나면 잠깐 뒤 크레딧
    if (!playing) return;
    lastFrame();
    const id = runId;
    setTimeout(() => {
      if (id === runId && playing) startCredits(id);
    }, 800);
  });

  /* ----- 하얗게 번지며 시작 ----- */
  async function start(x, y) {
    const r = game.getBoundingClientRect();
    const cx = (x != null ? ((x - r.left) / r.width) * 100 : 50) + "%";
    const cy = (y != null ? ((y - r.top) / r.height) * 100 : 50) + "%";
    await flash.animate(
      [
        { opacity: 1, clipPath: `circle(0% at ${cx} ${cy})` },
        { opacity: 1, clipPath: `circle(150% at ${cx} ${cy})` },
      ],
      {
        duration: 700,
        easing: "cubic-bezier(0.5, 0, 0.3, 1)",
        fill: "forwards",
      },
    ).finished;

    if (window.closeDiary) window.closeDiary(true);
    else {
      // 예전 diary.js 여도 일기장은 닫히게
      const d = document.querySelector(".diary");
      if (d) {
        d.classList.remove("open", "intro");
        d.setAttribute("aria-hidden", "true");
      }
    }
    location.hash = "ending";
    play();
    await new Promise((ok) => setTimeout(ok, 200));
    flash.getAnimations().forEach((a) => a.cancel());
    flash.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 1200,
      easing: "ease-out",
    });
  }

  document.addEventListener("ending:start", (e) =>
    start(e.detail?.x, e.detail?.y),
  );

  // 일기장의 마지막 장 칸을 누르면 (8장을 다 모았을 때) 일기 쪽을 펼치지 않고 바로 엔딩으로
  document.addEventListener(
    "click",
    (e) => {
      const tile = e.target.closest(".diary .dy-epi");
      if (!tile || !DiaryStore.isComplete()) return;
      e.stopPropagation();
      e.preventDefault();
      if (location.hash === "#ending")
        return window.openDiary && window.openDiary("epilogue"); // 엔딩 중엔 그 장만 펼침
      DiaryStore.setEpilogueSeen();
      const r = tile.getBoundingClientRect();
      start(r.left + r.width / 2, r.top + r.height / 2);
    },
    true,
  );

  $(".end-skip").addEventListener("click", finish);
  $(".end-diary").addEventListener("click", () => {
    // 엔딩 화면 그대로, 그 위에 일기장 (마지막 장)
    if (window.openDiary) window.openDiary("epilogue");
  });
  $(".end-replay").addEventListener("click", () => {
    // 모은 조각을 비우고 시작화면으로
    if (window.closeDiary) window.closeDiary(true);
    DiaryStore.reset();
    DiaryStore.setMissionSeen(); // 첫 로딩 · 미션 소개는 다시 안 나오게
    DiaryStore.setStarted();
    location.hash = "start";
  });

  // 엔딩이 아닌 장면으로 가면 멈춤
  window.addEventListener("hashchange", () => {
    if (location.hash !== "#ending") resetScene();
  });
})();
