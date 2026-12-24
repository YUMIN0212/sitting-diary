/* =========================================================
   일기장: 과제·의자를 고를 때마다 일기 조각이 하나씩 열림
   - 과제·의자를 고른 뒤 아래 시간 막대를 끝까지 당기면 그 조각을 얻음
     (집 과제 → home-1~4, 강의실 의자 → school-1~4)
   - 처음 끝까지 가면 가운데에 '새로운 착석 기록 획득!' 팝업
   - 이미 모은 자리·과제를 다시 끝까지 가면 위쪽에 작은 알림
   - 오른쪽 위 책 아이콘 → 일기장 (잠긴 조각은 자물쇠, 모은 조각은 내용)
   - 8개를 다 모으면 마지막 장이 열림 (누르면 ending.js 가 엔딩으로)
   - 아무것도 모으기 전엔 첫 장(프롤로그)이 펼쳐짐 (미션 안내 팝업은 mission.js)
   (mission.js 다음에 불러옴: missionBtn · setHidden 을 씀 / script.js 의 slider · showTime 도 씀)
   ========================================================= */
(() => {
  const game = document.querySelector(".game");
  const SEEN_KEY = "sittingDiary.seen"; // 일기장에서 이미 펼쳐 본 조각 (NEW 표시용)

  /* ----- 펼쳐 본 조각 기억 ----- */
  let seen = [];
  try {
    seen = JSON.parse(localStorage.getItem(SEEN_KEY)) || [];
  } catch (e) {}
  const saveSeen = () => {
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(seen));
    } catch (e) {}
  };
  const isNew = (id) => DiaryStore.has(id) && !seen.includes(id);

  /* ----- 아이콘 ----- */
  const LOCK_BODY = '<rect x="5" y="10.5" width="14" height="10" rx="2.2" /><path d="M12 14.5v2.5" />';
  const LOCK = `<svg viewBox="0 0 24 24">${LOCK_BODY}<path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></svg>`;
  const LOCK_OPEN = `<svg viewBox="0 0 24 24"><path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.6-1.6" />${LOCK_BODY}</svg>`;
  const HOME = '<svg viewBox="0 0 24 24"><path d="M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6" /></svg>';
  const SCHOOL = '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v5" /></svg>';

  /* 획득 팝업의 일기장 한 장에 크게 적히는 낱말 (마음대로 바꿔도 돼요) */
  const KEYWORD = {
    "home-1": "1px",
    "home-2": "아이디어",
    "home-3": "AI",
    "home-4": "새벽 2시",
    "school-1": "집 가고 싶다",
    "school-2": "은신",
    "school-3": "빈자리",
    "school-4": "맨 앞줄",
  };
  /* 일기 본문에서 노란 형광펜을 칠할 구절 (본문에 있는 글자 그대로) */
  const MARK = {
    "school-1": "거의 누워 있었다",
    "school-2": "수업 듣는 척",
    "school-3": "목 스트레칭",
    "school-4": "고개가 자꾸 아래로",
    "home-1": "1px",
    "home-2": "아이디어는 그대로",
    "home-3": "다른 건 절대 건드리지 마.",
    "home-4": "아, 이미 오늘이구나.",
  };
  const PLACE = {
    home: { name: "집", sub: "과제하는 자리", icon: HOME, en: "HOME" },
    school: { name: "학교", sub: "수업 듣는 자리", icon: SCHOOL, en: "SCHOOL" },
  };
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  /* ----- 화면 만들기 (index.html 은 건드리지 않음) ----- */
  game.insertAdjacentHTML(
    "beforeend",
    `
    <div id="diaryToast" class="dy-toast" role="status" aria-live="polite">
      <span class="dy-toast-page"></span>
      <span class="dy-toast-text"><b></b><small></small></span>
      <span class="dy-toast-more"></span>
    </div>
    <div id="diaryGet" class="dy-get" aria-hidden="true">
      <div class="dy-get-card" role="dialog" aria-label="새로운 착석 기록 획득">
        <div class="dy-get-art">
          <span class="dy-get-burst"></span>
          <i class="dy-get-star s1">✦</i><i class="dy-get-star s2">✦</i><i class="dy-get-star s3">✦</i>
          <div class="dy-get-page"><span class="dy-get-date"></span><b class="dy-get-word"></b><span class="dy-get-check">✓</span></div>
        </div>
        <h3 class="dy-get-title"></h3>
        <p class="dy-get-quote"></p>
        <p class="dy-get-chip">일기 조각 수집<b></b></p>
        <button class="dy-get-btn" type="button"></button>
      </div>
    </div>
    <div id="diary" class="diary" aria-hidden="true">
      <div class="dy-book" role="dialog" aria-label="나의 착석 일기">
        <button class="dy-close" type="button" aria-label="일기장 닫기">✕</button>
        <section class="dy-left">
          <header class="dy-head">
            <h3><small>MY SITTING DIARY</small>나의 착석 일기</h3>
            <p class="dy-progress"><b class="dy-num"></b><i><span class="dy-fill"></span></i></p>
          </header>
          <div class="dy-groups">${["home", "school"]
            .map(
              (place) => `
            <div class="dy-group">
              <p class="dy-group-name">${PLACE[place].icon}<span>${PLACE[place].name}<small>${PLACE[place].sub}</small></span></p>
              <div class="dy-tiles">${DIARY_PIECES.filter((p) => p.place === place)
                .map((p) => `<button class="dy-tile" type="button" data-id="${p.id}"></button>`)
                .join("")}</div>
            </div>`,
            )
            .join("")}</div>
          <button class="dy-tile dy-epi" type="button" data-id="epilogue"></button>
        </section>
        <span class="dy-rings" aria-hidden="true">${"<i></i>".repeat(11)}</span>
        <section class="dy-right"></section>
        <nav class="dy-tabs" aria-label="바로 가기">
          <button type="button" data-go="home">${HOME}<span>집</span></button>
          <button type="button" data-go="school">${SCHOOL}<span>학교</span></button>
        </nav>
      </div>
    </div>`,
  );

  const diary = document.getElementById("diary");
  const toast = document.getElementById("diaryToast");
  const getPop = document.getElementById("diaryGet");
  const right = diary.querySelector(".dy-right");
  const epiTile = diary.querySelector(".dy-epi");
  const getEl = (s) => getPop.querySelector(s);
  let current = null; // 지금 오른쪽에 펼친 조각 id

  /* ----- 왼쪽: 조각 칸 · 마지막 장 칸 · 책갈피 · 진행 막대 ----- */
  function drawTiles() {
    diary.querySelectorAll(".dy-tiles .dy-tile").forEach((tile) => {
      const p = DiaryStore.get(tile.dataset.id);
      const got = DiaryStore.has(p.id);
      tile.classList.toggle("got", got);
      tile.classList.toggle("new", isNew(p.id));
      tile.classList.toggle("on", current === p.id);
      const hint = p.place === "home" ? `과제${p.no} 폴더에서 시간을 끝까지` : p.oneLine; // 잠긴 칸 힌트
      tile.innerHTML =
        `<span class="dy-no">#${p.no}</span>` +
        (got ? `<strong>${p.title}</strong><em class="dy-emo">${p.mood}</em><i class="dy-stamp">✓</i>` : `${LOCK}<em>${hint}</em>`);
      tile.setAttribute("aria-label", got ? `${PLACE[p.place].name} ${p.no} · ${p.title}` : `${PLACE[p.place].name} ${p.no} · 잠김`);
    });

    /* 마지막 장 칸: 잠김(회색) → 8장 다 모으면 빛나며 '???' → 한 번 읽고 나면 제목 */
    const done = DiaryStore.isComplete();
    const read = done && DiaryStore.epilogueSeen();
    epiTile.classList.toggle("ready", done && !read);
    epiTile.classList.toggle("read", read);
    epiTile.classList.toggle("on", current === "epilogue");
    epiTile.innerHTML = !done
      ? `${LOCK}<strong>마지막 장</strong><em>조각 8장을 모두 모으면 열려요</em>`
      : read
        ? `${LOCK_OPEN}<strong>${DIARY_EPILOGUE.title}</strong>`
        : `<strong>???</strong>`;
    epiTile.setAttribute("aria-label", done ? "마지막 장 열기" : "마지막 장 · 잠김");

    const place = (current || "").split("-")[0];
    diary.querySelectorAll(".dy-tabs button").forEach((b) => b.classList.toggle("on", b.dataset.go === place));
    const n = DiaryStore.count();
    diary.querySelector(".dy-num").textContent = `${n} / ${DiaryStore.total}`;
    diary.querySelector(".dy-fill").style.width = `${(n / DiaryStore.total) * 100}%`;
    drawIcon();
  }

  /* ----- 오른쪽 위 책 아이콘 상태: 0장 회색 · 안 읽은 조각 빨간 ! · 8장 완성 노란 책 + ✓ ----- */
  const ICON_BOOK =
    '<rect x="5" y="2.5" width="14" height="19" rx="1.5" /><path d="M5 17.5h14" /><path d="M8 6.5h5.5M8 9.5h3" /><path d="M14.5 2.5h2.5v4.5h-2.5z" fill="#333" />';
  const ICON_DONE =
    '<rect x="5" y="2.5" width="14" height="19" rx="1.5" fill="#ffd75e" /><path d="M5 17.5h14" /><path d="M8.8 10.2l2.2 2.2 4.4-4.6" />';
  function drawIcon() {
    const svg = missionBtn.querySelector("svg");
    if (svg) svg.innerHTML = DiaryStore.isComplete() ? ICON_DONE : ICON_BOOK;
    missionBtn.classList.toggle("has-new", DiaryStore.list().some(isNew));
    missionBtn.classList.toggle("empty", DiaryStore.count() === 0);
  }

  /* ----- 오른쪽: 진짜 일기장 한 쪽 (머리말 · 본문 줄노트 · 꼬리말) ----- */
  const pad = (n) => String(n).padStart(2, "0");
  const lines = (arr, word) =>
    arr
      .map((l, i) => `<p style="--i:${i}">${word ? l.split(word).join(`<mark>${word}</mark>`) : l}</p>`) // 핵심 낱말에 형광펜
      .join("");
  const lockedPage = (text) => `<div class="dy-locked">${LOCK}<p>${text}</p></div>`;

  function sheet({ label, no = "", date = "", title, info = "", body = "", ps = "", psAt = 0, page }) {
    return `
      <header class="dy-sheet-head">
        <span>${label}</span>
        <span class="dy-fields"><i>No.</i><u>${no}</u><i>Date.</i><u>${date}</u></span>
      </header>
      <h4>${title}</h4>
      ${info ? `<p class="dy-info">${info}</p>` : ""}
      <div class="dy-body">${body}</div>
      ${ps ? `<p class="dy-ps" style="--i:${psAt}">P.S. ${ps}</p>` : ""}
      <footer class="dy-sheet-foot"><span>${page}</span></footer>`;
  }

  /* 프롤로그 본문 */
  const PROLOGUE = [
    '<span class="dy-dear">Dear diary,</span>',
    "지난 일주일 동안 참 많은 시간을 앉아서 보냈다.",
    "학교에서는 수업을 듣고, 집에서는 과제를 하고...",
    "&nbsp;",
    "그런데 정작, 내가 어떻게 앉아 있었는지는 잘 기억나지 않는다.",
    "내가 앉았던 자리들을 다시 찾아가 봐야겠다.",
  ];

  function drawPage(id) {
    current = id;
    right.classList.remove("reveal");
    const total = DiaryStore.total;
    let reveal = false;

    if (!id) {
      // 첫 장(프롤로그)
      right.innerHTML = sheet({ label: "00 · PROLOGUE", title: "앗, 일기장이 텅 비었다!", page: `0 / ${total}`, body: lines(PROLOGUE) });
    } else if (id === "epilogue") {
      const e = DIARY_EPILOGUE;
      const done = DiaryStore.isComplete();
      right.innerHTML = sheet({
        label: "09 · EPILOGUE",
        no: "09",
        page: "END",
        title: done ? e.title : "마지막 장",
        body: done
          ? lines(e.body) + `<p class="dy-sign" style="--i:${e.body.length}">${e.sign}</p>`
          : lockedPage("조각 8장을 모두 모으면<br />마지막 장이 열려요."),
      });
      if (done && !DiaryStore.epilogueSeen()) {
        DiaryStore.setEpilogueSeen();
        reveal = true;
      }
    } else {
      const p = DiaryStore.get(id);
      const idx = (p.place === "home" ? 0 : 4) + p.no; // 왼쪽 순서대로: 집 1~4 → 학교 5~8
      const base = { label: `${pad(idx)} · ${PLACE[p.place].en}`, no: pad(idx), page: `${idx} / ${total}` };
      if (!DiaryStore.has(id)) {
        right.innerHTML = sheet({
          ...base,
          title: "???",
          body: lockedPage(
            p.place === "home"
              ? `방에서 <b>과제${p.no}</b> 폴더를 고르고<br />아래 시간 막대를 끝까지 당기면 열려요.`
              : `힌트: <b>${p.oneLine}</b><br />이 자리에 앉아 시간 막대를 끝까지 당겨 보세요.`,
          ),
        });
      } else {
        right.innerHTML = sheet({
          ...base,
          date: p.date,
          title: p.heading,
          info:
            `<span>${p.time}</span><span>${p.weather}</span><span>기분 · <b class="dy-mood">${p.mood}</b></span>` +
            `<span class="dy-where">${p.place === "school" ? p.where : p.course}</span>`, // 2단: 강의실 자리 / 과제 과목
          body: lines(p.body, MARK[p.id]),
          ps: p.ps,
          psAt: p.body.length, // P.S. 는 본문 다 쓴 다음
        });
        if (isNew(id)) {
          // 처음 펼칠 때: 한 줄씩 써지듯
          seen.push(id);
          saveSeen();
          reveal = true;
        }
      }
    }
    if (reveal) {
      void right.offsetWidth; // 애니메이션을 처음부터 다시
      right.classList.add("reveal");
    }
    drawTiles();
  }

  /* ----- 열기 · 닫기 ----- */
  /* id 가 없으면: 안 읽은 조각 → 지금 보던 장 → 마지막으로 모은 조각 → 첫 장 */
  function openDiary(id) {
    const list = DiaryStore.list();
    drawPage(id || list.find(isNew) || current || list.at(-1) || null);
    diary.classList.add("open");
    setHidden(diary, false);
    hideToast();
    // 키보드로도 바로 쓸 수 있게 닫기 버튼에 포커스 (보이기 전환이 시작된 뒤에야 들어가서 살짝 늦게)
    setTimeout(() => diary.querySelector(".dy-close").focus({ preventScroll: true }), 60);
  }
  function closeDiary() {
    const hadFocus = diary.contains(document.activeElement);
    diary.classList.remove("open");
    setHidden(diary, true);
    if (hadFocus && location.hash !== "#ending") missionBtn.focus({ preventScroll: true }); // 연 자리로 포커스 돌려주기
  }

  diary.querySelector(".dy-close").addEventListener("click", closeDiary);
  diary.addEventListener("click", (e) => {
    if (e.target === diary) return closeDiary(); // 바깥 어두운 곳을 누르면 닫힘
    const tile = e.target.closest(".dy-tile"); // (다 모은 뒤 마지막 장 칸은 ending.js 가 먼저 가로챔)
    if (tile) return drawPage(tile.dataset.id);
    const tab = e.target.closest(".dy-tabs button");
    if (tab) {
      // 책갈피: 그 묶음의 첫 조각(모은 것 우선)으로
      const ids = DIARY_PIECES.filter((p) => p.place === tab.dataset.go).map((p) => p.id);
      drawPage(ids.find((i) => DiaryStore.has(i)) || ids[0]);
    }
  });

  /* 오른쪽 위 책 아이콘 → 일기장 */
  missionBtn.addEventListener("click", () => openDiary());

  /* ----- 조각 얻기: 과제·의자를 고른 뒤 시간 막대를 끝까지 당기면 ----- */
  let spot = null; // 지금 앉아 있는 자리 { place, no }
  try {
    // 새로고침 전에 앉아 있던 자리 (script.js 가 기억해 둔 것)
    const s = JSON.parse(localStorage.getItem("sittingSpot"));
    if (s?.n) spot = { place: s.place, no: String(s.n) };
  } catch (e) {}
  let reached = Number(slider.value) >= Number(slider.max) - 0.5; // 끝에 닿아 있는 동안 한 번만
  const pick = (place, no) => {
    spot = { place, no };
    reached = false;
  };
  document.querySelectorAll(".folder").forEach((f) => f.addEventListener("click", () => pick("home", f.dataset.task)));
  document.querySelectorAll(".chair").forEach((c) => c.addEventListener("click", () => pick("school", c.dataset.seat)));

  function checkEnd(v) {
    const max = Number(slider.max);
    if (!spot || !max) return;
    if (v < max - 0.5) return (reached = false);
    if (reached) return;
    reached = true;
    collect(spot.place, spot.no);
  }
  /* script.js 의 showTime(막대 끌기 · 프리셋 이동 모두 여기를 거침)에 끝 검사를 덧붙임 */
  const baseShowTime = showTime;
  showTime = function (v) {
    try {
      baseShowTime(v);
    } finally {
      checkEnd(Number(v)); // 화면 갱신 중 오류가 나도 끝 검사는 꼭
    }
  };

  function collect(place, no) {
    if (!DiaryStore.missionSeen()) return; // 미션을 시작한 뒤부터
    const id = DiaryStore.idOf(place, no);
    if (DiaryStore.has(id)) showAgain(DiaryStore.get(id)); // 이미 모은 자리·과제 → 위쪽 작은 알림
    else DiaryStore.add(id); // 처음 → 'diary:collect' → 획득 팝업
  }

  /* ----- 위쪽 작은 알림 ----- */
  let toastTimer = 0;
  function hideToast() {
    toast.classList.remove("show");
  }
  function showToast(title, sub, more, id, ms) {
    toast.querySelector("b").textContent = title;
    toast.querySelector("small").textContent = sub;
    toast.querySelector(".dy-toast-more").textContent = more;
    toast.dataset.id = id;
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, ms);
  }
  /* 다시 끝까지 갔을 때 */
  const showAgain = (p) =>
    showToast(
      p.place === "home" ? "이미 기록한 과제예요" : "이미 기록한 자리예요",
      `${PLACE[p.place].name} · ${p.title}`,
      "다시 보기 →",
      p.id,
      3200,
    );
  /* 8장을 다 모은 뒤: 누르면 일기장 (빛나는 마지막 장 칸이 보임) */
  const showUnlock = () => showToast("마지막 장이 열렸어요", "일기 조각 8장을 모두 모았어요", "열어 보기 →", "", 4500);
  toast.addEventListener("click", () => openDiary(toast.dataset.id || undefined)); // 알림을 누르면 그 조각으로

  /* ----- 처음 끝까지 갔을 때: 가운데 획득 팝업 ----- */
  const queue = []; // 한꺼번에 여러 장을 얻으면 차례로
  document.addEventListener("diary:collect", (e) => {
    queue.push(e.detail);
    hideToast();
    if (diary.classList.contains("open")) drawTiles();
    if (queue.length === 1) setTimeout(showGet, 350); // 장면이 바뀐 뒤 살짝 늦게 등장
  });

  function showGet() {
    const d = queue[0];
    if (!d) return;
    const { piece: p, count, total, complete } = d;
    const [, mm, dd] = p.date.split(".");
    getEl(".dy-get-title").textContent = complete ? "마지막 착석 기록 획득!" : "새로운 착석 기록 획득!";
    getEl(".dy-get-date").textContent = `${MONTHS[mm - 1]}. ${dd}`;
    getEl(".dy-get-word").textContent = KEYWORD[p.id] || p.mood;
    getEl(".dy-get-quote").textContent = `「${p.heading}」`;
    getEl(".dy-get-chip b").textContent = `${count} / ${total}`;
    getEl(".dy-get-btn").textContent = complete ? "일기장 완성하기" : "일기장에 기록하기";
    getPop.classList.toggle("complete", complete);
    getPop.classList.add("open");
    setHidden(getPop, false);
    setTimeout(() => getEl(".dy-get-btn").focus({ preventScroll: true }), 60);
  }

  /* '일기장에 기록하기': 종이가 오른쪽 위 책 아이콘으로 쏙 날아감 */
  function recordPiece() {
    if (!getPop.classList.contains("open")) return;
    const page = getEl(".dy-get-page");
    const a = page.getBoundingClientRect();
    const b = missionBtn.getBoundingClientRect();
    const g = game.getBoundingClientRect();
    const fly = page.cloneNode(true);
    fly.classList.add("dy-fly");
    Object.assign(fly.style, { left: `${a.left - g.left}px`, top: `${a.top - g.top}px` });
    game.appendChild(fly);
    getPop.classList.remove("open");
    setHidden(getPop, true);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    fly
      .animate(
        [
          { transform: "rotate(8deg) scale(1)", opacity: 1 },
          { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 60}px) rotate(-10deg) scale(0.6)`, opacity: 1, offset: 0.5 },
          { transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(0.12)`, opacity: 0.3 },
        ],
        { duration: 700, easing: "cubic-bezier(0.5, 0, 0.4, 1)", fill: "forwards" },
      )
      .finished.then(() => {
        fly.remove();
        drawIcon();
        missionBtn.classList.remove("bump");
        void missionBtn.offsetWidth;
        missionBtn.classList.add("bump");
        const done = queue.shift();
        if (queue.length) setTimeout(showGet, 250); // 남은 기록이 있으면 다음 장
        else if (done?.complete) setTimeout(showUnlock, 500); // 마지막 조각까지 → 마지막 장 열림 알림
      });
  }
  getEl(".dy-get-btn").addEventListener("click", recordPiece);

  /* ----- 키보드: 획득 팝업 Enter·Esc = 기록하기 / 일기장 Esc = 닫기 ----- */
  document.addEventListener("keydown", (e) => {
    if (getPop.classList.contains("open")) {
      if (e.key === "Enter" || e.key === "Escape") {
        e.preventDefault();
        recordPiece();
      }
      return;
    }
    if (e.key === "Escape" && diary.classList.contains("open")) closeDiary();
  });

  /* 처음부터 다시 */
  document.addEventListener("diary:reset", () => {
    seen = [];
    saveSeen();
    current = null;
    drawTiles();
  });

  drawTiles();
  window.openDiary = openDiary;
  window.closeDiary = closeDiary;
})();
