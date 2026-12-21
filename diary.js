/* =========================================================
   일기장: 과제·의자를 고를 때마다 일기 조각이 하나씩 열림
   - 과제·의자를 고른 뒤 아래 시간 막대를 끝까지 당기면 그 조각을 얻음
     (집 과제 → home-1~4, 강의실 의자 → school-1~4)
   - 처음 끝까지 가면 가운데에 '새로운 착석 기록 획득!' 팝업
   - 이미 모은 자리·과제를 다시 끝까지 가면 위쪽에 작은 알림
   - 오른쪽 위 책 아이콘 → 일기장 (잠긴 조각은 자물쇠, 모은 조각은 내용)
   - 8개를 다 모으면 마지막 장 '에필로그'가 열림
   - 처음엔 일기장 첫 장(프롤로그)이 미션 안내 + [일기 채우러 가기]
   (mission.js 다음에 불러옴)
   ========================================================= */
(() => {
  const game = document.querySelector(".game");
  const SEEN_KEY = "sittingDiary.seen"; // 일기장에서 이미 펼쳐 본 조각 (NEW 표시용)

  /* ----- 펼쳐 본 조각 기억 ----- */
  let seen = [];
  try {
    seen = JSON.parse(localStorage.getItem(SEEN_KEY)) || [];
  } catch (e) {
    seen = [];
  }
  const saveSeen = () => {
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(seen));
    } catch (e) {}
  };
  const isNew = (id) => DiaryStore.has(id) && !seen.includes(id);

  const LOCK =
    '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /><path d="M12 14.5v2.5" /></svg>';
  /* 마지막 장용 자물쇠: 고리(shackle)를 따로 그려서 마우스를 올리면 고리가 들리며 열림 */
  const LOCK_ANIM =
    '<svg viewBox="0 0 24 24"><path class="shackle" d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /><rect x="5" y="10.5" width="14" height="10" rx="2.2" /><path d="M12 14.5v2.5" /></svg>';
  const LOCK_OPEN =
    '<svg viewBox="0 0 24 24"><path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.6-1.6" /><rect x="5" y="10.5" width="14" height="10" rx="2.2" /><path d="M12 14.5v2.5" /></svg>';
  const HOME =
    '<svg viewBox="0 0 24 24"><path d="M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6" /></svg>';
  const SCHOOL =
    '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v5" /></svg>';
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
    home: { name: "집", sub: "과제하는 자리", icon: HOME },
    school: { name: "학교", sub: "수업 듣는 자리", icon: SCHOOL },
  };

  /* ----- 화면 만들기 (index.html 은 건드리지 않음) ----- */
  game.insertAdjacentHTML(
    "beforeend",
    `
    <div id="diaryToast" class="dy-toast" role="status" aria-live="polite">
      <span class="dy-toast-page"></span>
      <span class="dy-toast-text"><b></b><small></small></span>
      <span class="dy-toast-more">다시 보기 →</span>
    </div>
    <div id="diaryGet" class="dy-get" aria-hidden="true">
      <div class="dy-get-card" role="dialog" aria-label="새로운 착석 기록 획득">
        <p class="dy-get-eyebrow">NEW DIARY UNLOCKED!</p>
        <div class="dy-get-art">
          <span class="dy-get-burst"></span>
          <i class="dy-get-star s1">✦</i><i class="dy-get-star s2">✦</i><i class="dy-get-star s3">✦</i>
          <div class="dy-get-page"><span class="dy-get-date"></span><b class="dy-get-word"></b><span class="dy-get-check">✓</span></div>
        </div>
        <h3 class="dy-get-title">새로운 착석 기록 획득!</h3>
        <p class="dy-get-quote"></p>
        <p class="dy-get-meta"></p>
        <p class="dy-get-chip">일기 조각 수집<b></b></p>
        <button class="dy-get-btn" type="button">일기장에 기록하기</button>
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
          <div class="dy-groups"></div>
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
  const book = () => diary.querySelector(".dy-book");
  const toast = document.getElementById("diaryToast");
  const getPop = document.getElementById("diaryGet");
  const groups = diary.querySelector(".dy-groups");
  const right = diary.querySelector(".dy-right");
  const epiTile = diary.querySelector(".dy-epi");
  let current = null; // 지금 오른쪽에 펼친 조각 id

  /* 왼쪽: 집 4칸 + 학교 4칸 */
  groups.innerHTML = ["home", "school"]
    .map(
      (place) => `
    <div class="dy-group">
      <p class="dy-group-name">${PLACE[place].icon}<span>${PLACE[place].name}<small>${PLACE[place].sub}</small></span></p>
      <div class="dy-tiles">
        ${DIARY_PIECES.filter((p) => p.place === place)
          .map(
            (p) =>
              `<button class="dy-tile" type="button" data-id="${p.id}"></button>`,
          )
          .join("")}
      </div>
    </div>`,
    )
    .join("");

  function hintOf(p) {
    // 잠긴 칸에 보이는 힌트
    return p.place === "home"
      ? `과제${p.no} 폴더에서 시간을 끝까지`
      : p.oneLine;
  }

  function drawTiles() {
    diary.querySelectorAll(".dy-tiles .dy-tile").forEach((tile) => {
      const p = DiaryStore.get(tile.dataset.id);
      const got = DiaryStore.has(p.id);
      tile.classList.toggle("got", got);
      tile.classList.toggle("new", isNew(p.id));
      tile.classList.toggle("on", current === p.id);
      tile.innerHTML = got
        ? `<span class="dy-no">#${p.no}</span><strong>${p.title}</strong><em class="dy-emo">${p.mood}</em><i class="dy-stamp">✓</i>`
        : `<span class="dy-no">#${p.no}</span>${LOCK}<em>${hintOf(p)}</em>`;
    });
    /* 마지막 장 칸: 잠김(회색) → 8장 다 모으면 금빛으로 빛나며 '???' + 자물쇠 (마우스 올리면 자물쇠가 열림)
       → 한 번 읽고 나면 은은한 금빛 + 제목 */
    const done = DiaryStore.isComplete();
    const read = done && DiaryStore.epilogueSeen();
    epiTile.classList.remove("got"); // 찢긴 종이 모양은 쓰지 않음
    epiTile.classList.toggle("ready", done && !read);
    epiTile.classList.toggle("read", read);
    epiTile.classList.toggle("on", current === "epilogue");
    epiTile.innerHTML = !done
      ? `${LOCK}<strong>마지막 장</strong><em>조각 8장을 모두 모으면 열려요</em>`
      : read
        ? `${LOCK_OPEN}<strong>${DIARY_EPILOGUE.title}</strong>`
        : `<strong>???</strong>`;

    const place =
      current === "epilogue" ? "epilogue" : (current || "").split("-")[0];
    diary
      .querySelectorAll(".dy-tabs button")
      .forEach((b) => b.classList.toggle("on", b.dataset.go === place));
    const n = DiaryStore.count();
    diary.querySelector(".dy-num").textContent = `${n} / ${DiaryStore.total}`;
    diary.querySelector(".dy-fill").style.width =
      `${(n / DiaryStore.total) * 100}%`;
    drawIcon();
  }

  /* ----- 오른쪽 위 책 아이콘 상태 -----
     0장: 기본 · 안 읽은 조각 있음: 빨간 ! · 8장 완성: 노란 책 + ✓ */
  const ICON_BOOK =
    '<rect x="5" y="2.5" width="14" height="19" rx="1.5" /><path d="M5 17.5h14" /><path d="M8 6.5h5.5M8 9.5h3" /><path d="M14.5 2.5h2.5v4.5h-2.5z" fill="#333" />';
  const ICON_DONE =
    '<rect x="5" y="2.5" width="14" height="19" rx="1.5" fill="#ffd75e" /><path d="M5 17.5h14" /><path d="M8.8 10.2l2.2 2.2 4.4-4.6" />';
  function drawIcon() {
    const done = DiaryStore.isComplete();
    const svg = missionBtn.querySelector("svg");
    if (svg) svg.innerHTML = done ? ICON_DONE : ICON_BOOK;
    missionBtn.classList.toggle("has-new", DiaryStore.list().some(isNew));
    missionBtn.classList.toggle("empty", DiaryStore.count() === 0);
  }

  /* 오른쪽: 고른 조각의 일기 */
  /* 오른쪽 장: 진짜 일기장 한 쪽 (머리말 · 본문 줄노트 · 꼬리말) */
  const pad = (n) => String(n).padStart(2, "0");
  const lines = (arr, word) =>
    arr
      .map((l, i) => {
        const t = word ? l.split(word).join(`<mark>${word}</mark>`) : l; // 핵심 낱말에 형광펜
        return `<p style="--i:${i}">${t}</p>`;
      })
      .join("");

  function sheet({
    label,
    no = "",
    date = "",
    title,
    info = "",
    body = "",
    ps = "",
    psAt = 0,
    page,
  }) {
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

  function drawPage(id) {
    current = id;
    right.classList.remove("reveal");
    const total = DiaryStore.total;
    if (id === "intro" || !id) {
      // 첫 장(프롤로그): 처음엔 미션 안내 + 버튼, 그 뒤엔 진행 확인용
      right.innerHTML = sheet({
        label: "00 · PROLOGUE",
        title: "앗, 일기장이 텅 비었다!",
        page: `0 / ${total}`,
        body: prologue(id === "intro"),
      });
      if (id === "intro") right.classList.add("reveal");
    } else if (id === "epilogue") {
      const e = DIARY_EPILOGUE;
      const done = DiaryStore.isComplete();
      right.innerHTML = done
        ? sheet({
            label: "09 · EPILOGUE",
            no: "09",
            title: e.title,
            page: "END",
            body:
              lines(e.body) +
              `<p class="dy-sign" style="--i:${e.body.length}">${e.sign}</p>`,
          })
        : sheet({
            label: "09 · EPILOGUE",
            no: "09",
            title: "마지막 장",
            page: "END",
            body: lockedPage("조각 8장을 모두 모으면<br />마지막 장이 열려요."),
          });
      if (done && !DiaryStore.epilogueSeen()) {
        DiaryStore.setEpilogueSeen();
        right.classList.add("reveal");
      }
    } else {
      const p = DiaryStore.get(id);
      const idx = (p.place === "home" ? 0 : 4) + Number(p.no); // 왼쪽 순서대로: 집 1~4 → 학교 5~8
      const label = `${pad(idx)} · ${p.place === "home" ? "HOME" : "SCHOOL"}`;
      if (!DiaryStore.has(id)) {
        right.innerHTML = sheet({
          label,
          no: pad(idx),
          title: "???",
          page: `${idx} / ${total}`,
          body: lockedPage(
            p.place === "home"
              ? `방에서 <b>과제${p.no}</b> 폴더를 고르고<br />아래 시간 막대를 끝까지 당기면 열려요.`
              : `힌트: <b>${p.oneLine}</b><br />이 자리에 앉아 시간 막대를 끝까지 당겨 보세요.`,
          ),
        });
      } else {
        right.innerHTML = sheet({
          label,
          no: pad(idx),
          date: p.date,
          title: p.heading,
          page: `${idx} / ${total}`,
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
          right.classList.add("reveal");
          if (typeof paperSound === "function") paperSound(0.6);
        }
      }
    }
    void right.offsetWidth;
    drawTiles();
  }

  /* 프롤로그 본문: 일기 + 오늘의 할 일 체크리스트 (집 0/4 · 학교 0/4) */
  function prologue(withButton) {
    const got = (place) =>
      DiaryStore.list().filter((i) => i.startsWith(place)).length;
    const todo = (place, name, sub) => {
      const n = got(place);
      return `<span class="dy-todo${n === 4 ? " done" : ""}"><i>${n === 4 ? "✓" : ""}</i>${name} — ${sub}<b>${n}/4</b></span>`;
    };
    const rows = [
      '<span class="dy-dear">Dear diary,</span>',
      "지난 일주일 동안 참 많은 시간을 앉아서 보냈다.",
      "학교에서는 수업을 듣고, 집에서는 과제를 하고...",
      "&nbsp;",
      "그런데 정작, 내가 어떻게 앉아 있었는지는 잘 기억나지 않는다.",
      "내가 앉았던 자리들을 다시 찾아가 봐야겠다.",
    ];
    return (
      rows.map((l, i) => `<p style="--i:${i}">${l}</p>`).join("") +
      (withButton
        ? `<p class="dy-start-row" style="--i:${rows.length}"><button class="dy-start" type="button">일기 채우러 가기</button></p>`
        : "")
    );
  }

  function lockedPage(text) {
    return `<div class="dy-locked">${LOCK}<p>${text}</p></div>`;
  }

  /* ----- 열기 · 닫기 ----- */
  /* 강의실 하단 아이콘처럼: 작은 것(from)에서 상자가 깔때기 모양으로 빠져나와 펼쳐짐 (opening=false 면 거꾸로 빨려 들어감) */
  function genie(box, from, opening) {
    const r = box.getBoundingClientRect();
    const b = from.getBoundingClientRect();
    const dx = b.left + b.width / 2 - (r.left + r.width / 2);
    const dy = b.top + b.height / 2 - (r.top + r.height / 2);
    const bx = Math.min(
      95,
      Math.max(5, ((b.left + b.width / 2 - r.left) / r.width) * 100),
    );
    const keys = [
      {
        transform: `translate(${dx}px, ${dy}px) scale(0.12, 0.06)`,
        clipPath: `polygon(30% 0%, 70% 0%, ${bx + 4}% 100%, ${bx - 4}% 100%)`,
        opacity: 0,
      },
      {
        transform: `translate(${dx * 0.4}px, ${dy * 0.5}px) scale(0.6, 0.55)`,
        clipPath: `polygon(4% 0%, 96% 0%, ${bx + 18}% 100%, ${bx - 18}% 100%)`,
        opacity: 1,
        offset: 0.45,
      },
      {
        transform: "none",
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        opacity: 1,
      },
    ];
    if (!opening)
      keys.reverse().forEach((f) => {
        if (f.offset) f.offset = 1 - f.offset;
      });
    return box.animate(keys, {
      duration: opening ? 620 : 480,
      easing: opening
        ? "cubic-bezier(0.2, 0.8, 0.2, 1)"
        : "cubic-bezier(0.6, 0, 0.8, 0.4)",
      fill: "forwards",
    });
  }

  function openDiary(id, from) {
    diary.classList.toggle("intro", id === "intro"); // 첫 장: 닫기 · 칸 고르기 잠금
    const last = DiaryStore.list().slice(-1)[0] || null;
    const firstNew = DiaryStore.list().find(isNew);
    drawPage(id || firstNew || current || last);
    diary.classList.toggle("genie", !!from); // 작은 책에서 상자가 빠져나오는 연출
    diary.classList.add("open");
    setHidden(diary, false);
    if (from) {
      const anim = genie(book(), from, true);
      anim.finished.then(() => anim.cancel());
    }
    hideToast();
  }
  function closeDiary(force) {
    if (diary.classList.contains("intro") && force !== true) return; // 첫 장에서는 버튼으로만 시작
    diary.classList.remove("open");
    setHidden(diary, true);
  }

  diary.querySelector(".dy-close").addEventListener("click", closeDiary);
  diary.addEventListener("click", (e) => {
    if (e.target.closest(".dy-start")) return startMission();
    if (diary.classList.contains("intro")) return;
    if (e.target === diary) return closeDiary();
    const tile = e.target.closest(".dy-tile");
    if (tile && tile.dataset.id === "epilogue" && DiaryStore.isComplete()) {
      // 8장을 다 모았으면 → 엔딩 장면으로
      DiaryStore.setEpilogueSeen();
      const r = tile.getBoundingClientRect();
      return document.dispatchEvent(
        new CustomEvent("ending:start", {
          detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
        }),
      );
    }
    if (tile) return drawPage(tile.dataset.id);
    const tab = e.target.closest(".dy-tabs button");
    if (tab) {
      // 오른쪽 색인 탭: 그 묶음의 첫 조각(모은 것 우선)으로
      const go = tab.dataset.go;
      if (go === "epilogue") return drawPage("epilogue");
      const ids = DIARY_PIECES.filter((p) => p.place === go).map((p) => p.id);
      drawPage(ids.find((i) => DiaryStore.has(i)) || ids[0]);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!diary.classList.contains("open")) return;
    if (e.key === "Escape") closeDiary();
    if (e.key === "Enter" && diary.classList.contains("intro")) {
      e.preventDefault();
      startMission();
    }
  });

  /* [일기 채우러 가기]: 미션 시작 → 일기장 닫힘 → mission.js 가 다이어리를 아이콘으로 날려 보냄 */
  let starting = false;
  async function startMission() {
    if (!diary.classList.contains("intro") || starting) return;
    starting = true;
    DiaryStore.setMissionSeen();
    if (typeof paperSound === "function") paperSound(0.6);
    const drop = document.getElementById("dropDiary");
    if (drop && drop.isConnected) {
      // 펼쳐진 작은 책 속으로 다시 쏙 들어감
      diary.classList.add("closing");
      await genie(book(), drop, false).finished;
    }
    diary.classList.remove("intro");
    closeDiary();
    setTimeout(() => {
      diary.classList.remove("genie", "closing");
      book()
        .getAnimations()
        .forEach((a) => a.cancel());
    }, 350);
    current = null;
    starting = false;
    document.dispatchEvent(new Event("mission:accepted")); // mission.js: 작은 책이 덮이고 아이콘으로 날아감
  }

  /* 오른쪽 위 책 아이콘 → 일기장 */
  missionBtn.addEventListener("click", () => openDiary());

  /* ----- 조각 얻기: 과제·의자를 고른 뒤 시간 막대를 끝까지 당기면 ----- */
  let spot = null; // 지금 앉아 있는 자리 { place, no }
  try {
    // 새로고침 전에 앉아 있던 자리 (script.js 가 기억해 둔 것)
    const s = JSON.parse(localStorage.getItem("sittingSpot"));
    if (s && s.n) spot = { place: s.place, no: String(s.n) };
  } catch (e) {}
  document.querySelectorAll(".folder").forEach((f) =>
    f.addEventListener("click", () => {
      spot = { place: "home", no: f.dataset.task };
      reached = false;
    }),
  );
  document.querySelectorAll(".chair").forEach((c) =>
    c.addEventListener("click", () => {
      spot = { place: "school", no: c.dataset.seat };
      reached = false;
    }),
  );

  let reached = Number(slider.value) >= Number(slider.max) - 0.5; // 끝에 닿아 있는 동안 한 번만 (끝에서 다시 열면 바로 세지 않음)
  function checkEnd(v) {
    const max = Number(slider.max);
    if (!spot || !max) return;
    if (v < max - 0.5) {
      reached = false;
      return;
    }
    if (reached) return;
    reached = true;
    collect(spot.place, spot.no);
  }
  /* script.js 의 showTime(막대 끌기 · 프리셋 이동 모두 여기를 거침)에 끝 검사를 덧붙임 */
  const baseShowTime = showTime;
  showTime = function (v) {
    // 화면 갱신 중 오류가 나도 끝 검사는 꼭 하도록
    try {
      baseShowTime(v);
    } finally {
      checkEnd(Number(v));
    }
  };

  function collect(place, no) {
    if (!DiaryStore.missionSeen()) return; // 미션을 시작한 뒤부터
    const id = DiaryStore.idOf(place, no);
    if (DiaryStore.has(id))
      showAgain(DiaryStore.get(id)); // 이미 모은 자리·과제 → 위쪽 작은 알림
    else DiaryStore.add(id); // 처음 → 'diary:collect' → 획득 팝업
  }

  /* ----- 다시 끝까지 갔을 때: 위쪽 작은 알림 ----- */
  let toastTimer = 0;
  function hideToast() {
    toast.classList.remove("show");
  }
  function showAgain(p) {
    toast.querySelector("b").textContent =
      p.place === "home" ? "이미 기록한 과제예요" : "이미 기록한 자리예요";
    toast.querySelector("small").textContent =
      `${PLACE[p.place].name} · ${p.title}`;
    toast.dataset.id = p.id;
    toast.querySelector(".dy-toast-more").textContent = "다시 보기 →";
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3200);
  }
  /* 8장을 다 모은 뒤: 같은 모양의 알림으로 '마지막 장이 열렸어요' */
  function showUnlock() {
    toast.querySelector("b").textContent = "마지막 장이 열렸어요";
    toast.querySelector("small").textContent = "일기 조각 8장을 모두 모았어요";
    toast.querySelector(".dy-toast-more").textContent = "열어 보기 →";
    toast.dataset.id = ""; // 누르면 일기장 (빛나는 마지막 장 칸이 보임)
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 4500);
  }
  toast.addEventListener("click", () =>
    openDiary(toast.dataset.id || undefined),
  ); // 알림을 누르면 그 조각으로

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
    getPop.querySelector(".dy-get-eyebrow").textContent = complete
      ? "DIARY COMPLETE!"
      : "NEW DIARY UNLOCKED!";
    getPop.querySelector(".dy-get-title").textContent = complete
      ? "마지막 착석 기록 획득!"
      : "새로운 착석 기록 획득!";
    const [, mm, dd] = p.date.split(".");
    getPop.querySelector(".dy-get-date").textContent =
      `${["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][mm - 1]}. ${dd}`;
    getPop.querySelector(".dy-get-word").textContent = KEYWORD[p.id] || p.mood;
    getPop.querySelector(".dy-get-quote").textContent = `「${p.heading}」`;
    getPop.querySelector(".dy-get-meta").textContent =
      `${p.date} ${p.day} · ${p.place === "home" ? "HOME" : "SCHOOL"}`;
    getPop.querySelector(".dy-get-chip b").textContent = `${count} / ${total}`;
    getPop.querySelector(".dy-get-btn").textContent = complete
      ? "일기장 완성하기"
      : "일기장에 기록하기";
    getPop.classList.toggle("complete", complete);
    getPop.classList.add("open");
    setHidden(getPop, false);
    if (typeof paperSound === "function") paperSound(0.6);
  }

  /* '일기장에 기록하기': 종이가 오른쪽 위 책 아이콘으로 쏙 날아감 */
  function recordPiece() {
    if (!getPop.classList.contains("open")) return;
    const page = getPop.querySelector(".dy-get-page");
    const a = page.getBoundingClientRect();
    const b = missionBtn.getBoundingClientRect();
    const fly = page.cloneNode(true);
    fly.classList.add("dy-fly");
    const g = game.getBoundingClientRect();
    Object.assign(fly.style, {
      left: `${a.left - g.left}px`,
      top: `${a.top - g.top}px`,
    });
    game.appendChild(fly);
    getPop.classList.remove("open");
    setHidden(getPop, true);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    fly
      .animate(
        [
          { transform: "rotate(8deg) scale(1)", opacity: 1 },
          {
            transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 60}px) rotate(-10deg) scale(0.6)`,
            opacity: 1,
            offset: 0.5,
          },
          {
            transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(0.12)`,
            opacity: 0.3,
          },
        ],
        {
          duration: 700,
          easing: "cubic-bezier(0.5, 0, 0.4, 1)",
          fill: "forwards",
        },
      )
      .finished.then(() => {
        fly.remove();
        drawIcon();
        missionBtn.classList.remove("bump");
        void missionBtn.offsetWidth;
        missionBtn.classList.add("bump");
        const done = queue.shift();
        if (queue.length)
          setTimeout(showGet, 250); // 남은 기록이 있으면 다음 장
        else if (done && done.complete) setTimeout(showUnlock, 500); // 마지막 조각까지 → 마지막 장 열림 알림
      });
  }
  getPop.querySelector(".dy-get-btn").addEventListener("click", recordPiece);
  document.addEventListener("keydown", (e) => {
    if (
      (e.key === "Enter" || e.key === "Escape") &&
      getPop.classList.contains("open")
    ) {
      e.preventDefault();
      recordPiece();
    }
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
