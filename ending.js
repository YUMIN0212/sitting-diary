/* =========================================================
   엔딩 장면
   일기장의 마지막 장 칸을 누르면 (8장을 다 모았을 때)
   화면이 하얗게 번지며 #ending 으로 → 맑은 낮이 노을을 지나 밤으로 저묾
   → 앉아 있던 졸라맨이 일어나 기지개 + 말풍선 → 오른쪽 아래 버튼
   ========================================================= */

/* 말풍선 문구 (자유롭게 고쳐도 돼요) */
const ENDING_SAY_UP = "으아… 허리야…"; // 일어나는 순간
const ENDING_SAY_STAND = "내 엉덩이 살아있나?"; // 완전히 일어선 순간

(() => {
  const game = document.querySelector(".game");
  if (!game) return;

  /* ----- 장면 만들기 (index.html 에 따로 넣지 않아도 됨) ----- */
  const scene = document.createElement("section");
  scene.id = "ending";
  scene.className = "scene end";
  scene.innerHTML = `
    <div class="end-sky day"></div>
    <div class="end-sky sunset"></div>
    <div class="end-sunbox"><div class="end-sun"></div></div>
    <div class="end-sky night"></div>
    <div class="end-stars"></div>
    <i class="end-shoot"></i>
    <div class="end-moon"></div>
    <div class="end-clouds">
      <i class="end-cloud c1"></i><i class="end-cloud c2"></i><i class="end-cloud c3"></i><i class="end-cloud c4"></i>
    </div>
    <div class="end-horizon"></div>
    <div class="end-land day">
      <i class="end-hill h1"></i><i class="end-hill h2"></i><i class="end-hill h3"></i>
      <div class="end-ground"></div>
    </div>
    <div class="end-land night">
      <i class="end-hill h1"></i><i class="end-hill h2"></i><i class="end-hill h3"></i>
      <div class="end-ground"></div>
    </div>
    <div class="end-glow"></div>
    <div class="end-flies"></div>
    <div class="end-man">
      <i class="end-sprite"></i>
      <img class="end-chair" src="images/end_chair.webp" alt="" />
      <img class="end-body" src="images/end_man.webp" alt="" />
      <span class="end-yay"><i></i><i></i><i></i></span>
      <p class="end-say"></p>
    </div>
    <div class="end-vignette"></div>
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
  const man = $(".end-man"),
    sprite = $(".end-sprite"),
    body = $(".end-body"),
    say = $(".end-say");
  function talk(text) {
    // 말풍선 글을 바꾸고 톡 튀어나오게
    say.textContent = text;
    man.classList.remove("talk");
    void say.offsetWidth;
    man.classList.add("talk");
  }
  const rand = (a, b) => a + Math.random() * (b - a);

  // 별 뿌리기
  for (let i = 0; i < 60; i++) {
    const s = document.createElement("i");
    s.style.left = rand(0, 100).toFixed(1) + "%";
    s.style.top = rand(0, 95).toFixed(1) + "%";
    s.style.setProperty("--d", rand(0, 3).toFixed(2) + "s");
    if (Math.random() < 0.2) s.style.transform = "scale(1.7)";
    $(".end-stars").appendChild(s);
  }
  // 반딧불 (들판 위를 둥둥)
  for (let i = 0; i < 14; i++) {
    const f = document.createElement("i");
    f.style.left = rand(5, 95).toFixed(1) + "%";
    f.style.top = rand(20, 90).toFixed(1) + "%";
    f.style.setProperty("--x", rand(-3, 3).toFixed(1) + "cqw");
    f.style.setProperty("--y", rand(-2.5, 1).toFixed(1) + "cqw");
    f.style.setProperty("--s", rand(3, 6).toFixed(1) + "s");
    f.style.setProperty("--d", rand(0, 3).toFixed(2) + "s");
    $(".end-flies").appendChild(f);
  }

  // 그림 미리 불러오기
  [
    "images/ending_stand.webp",
    "images/end_chair.webp",
    "images/end_man.webp",
  ].forEach((src) => {
    new Image().src = src;
  });

  /* ----- 시간 흐름 (건너뛰기를 누르면 바로 끝 장면으로) ----- */
  const SKY = 11000; // CSS 의 --t 와 같게 (낮 → 밤)
  let run = 0;
  let anims = [];
  const wait = (ms, id) =>
    new Promise((ok, no) =>
      setTimeout(() => (id === run ? ok() : no("skip")), ms),
    );
  const keep = (a) => (anims.push(a), a);

  function resetScene() {
    anims.forEach((a) => a.cancel());
    anims = [];
    scene.classList.remove("play", "done");
    man.classList.remove("split", "yay", "talk");
    sprite.style.backgroundPosition = "0 0";
    void scene.offsetWidth; // 애니메이션 처음부터 다시
  }

  function standUp() {
    // 16장면을 차례로 (한 장면 0.15초)
    return keep(
      sprite.animate(
        [{ backgroundPosition: "0% 0" }, { backgroundPosition: "100% 0" }],
        { duration: 2400, easing: "steps(16, jump-none)", fill: "forwards" },
      ),
    ).finished;
  }

  function stretch() {
    // 사람만 위로 쭉 늘였다가 돌아오기 (두 번)
    man.classList.add("split", "yay");
    talk(ENDING_SAY_STAND);
    return keep(
      body.animate(
        [
          { transform: "none" },
          { transform: "scale(0.97, 1.12)", offset: 0.35 },
          { transform: "scale(0.97, 1.12)", offset: 0.6 },
          { transform: "scale(1.03, 0.96)", offset: 0.8 },
          { transform: "none" },
        ],
        { duration: 1400, iterations: 2, easing: "ease-in-out" },
      ),
    ).finished;
  }

  async function play() {
    const id = ++run;
    resetScene();
    scene.classList.add("play");
    try {
      await wait(SKY - 800, id); // 낮 → 노을 → 밤이 되는 동안 앉아 있음
      talk(ENDING_SAY_UP); // 일어나는 순간
      await standUp();
      await wait(250, id);
      await stretch(); // 기지개 + 말풍선
      await wait(600, id);
      finish();
    } catch (e) {
      /* 건너뛰기 */
    }
  }

  function finish() {
    // 끝 장면: 밤 · 일어선 졸라맨 · 말풍선 · 버튼
    run++;
    anims.forEach((a) => {
      if (a.playState !== "finished") a.finish();
    });
    scene.classList.add("play", "done");
    scene.getAnimations({ subtree: true }).forEach((a) => {
      // 하늘 · 땅 저무는 애니메이션은 끝으로
      if (a.effect && a.effect.getTiming().iterations !== Infinity) a.finish();
    });
    man.classList.add("split", "talk");
    man.classList.remove("yay");
    say.textContent = ENDING_SAY_STAND;
  }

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
    if (location.hash !== "#ending") {
      run++;
      resetScene();
    }
  });
})();
