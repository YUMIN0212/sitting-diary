/* ===== 로딩 화면: 큰 그림을 미리 불러오면서 진행률 표시 ===== */
(() => {
  const loader = document.getElementById("loader");
  if (!loader) return;

  /* 로딩 화면은 맨 처음 한 번만: 미션을 시작한 적이 있으면 바로 건너뜀
     (다시 보고 싶으면 콘솔에서 DiaryStore.reset() 후 새로고침) */
  if (typeof DiaryStore !== "undefined" && DiaryStore.missionSeen()) {
    loader.remove();
    document.dispatchEvent(new Event("loader:done")); // mission.js: 오른쪽 위 책 아이콘만 보여 줌
    return;
  }

  // 미리 불러올 그림 (시작화면 → 집 → 학교 순)
  const IMAGES = [
    "images/start_bg.png",
    "images/clouds.png",
    "images/title.png",
    "images/home.png",
    "images/school.png",
    "images/man.png",
    "images/myroom.png",
    "images/roomchair.png",
    "images/dialog_face.png",
    "images/classroom.png",
    "images/dialog_face_school.png",
    "images/folder.svg",
    "images/legend/hair.png",
    "images/legend/pain.png",
    "images/legend/chair.png",
    "images/legend/leg_move.png",
    "images/legend/leg_swell.png",
  ];
  const TIPS = [
    "의자 닦는 중…",
    "오늘 앉을 자리 고르는 중…",
    "엉덩이 자리 데우는 중…",
  ];
  /* ----- 소리 시점 (ms) : 숫자만 바꾸면 돼요 ----- */
  const SOUND = {
    // 모두 '로딩 바가 다 찬 순간'부터 몇 ms 뒤인지
    whoosh: 1400, // 슈욱 (클수록 늦게)
    thud: 500, // 쿵   (클수록 늦게)
    land: 2400, // 바람 소리 시작 (책이 땅에 닿을 때쯤)
  };
  const sound = (name) => document.dispatchEvent(new Event("loader:" + name));

  let MIN_TIME = 1600; // 최소 보여 줄 시간 (ms) — GIF 길이를 알아내면 그 길이로 바뀜
  const GIF_TIME = 0; // GIF 길이를 직접 정하고 싶으면 ms 로 적기 (예: 4200). 0 이면 자동

  const fill = document.getElementById("ldFill");
  const pct = document.getElementById("ldPct");
  const clock = document.getElementById("ldClock");
  const tip = document.getElementById("ldTip");
  let t0 = performance.now();
  let loaded = 0,
    shown = 0;

  /* ---------- GIF: 길이 재고, 한 번만 재생되게 ---------- */
  const gif = loader.querySelector(".ld-gif");
  let gifReady = !gif;

  function gifDuration(buf) {
    // 프레임 시간을 모두 더함
    let total = 0;
    for (let i = 0; i < buf.length - 5; i++) {
      if (buf[i] === 0x21 && buf[i + 1] === 0xf9 && buf[i + 2] === 0x04) {
        const d = buf[i + 4] | (buf[i + 5] << 8); // 1/100초 단위
        total += (d < 2 ? 10 : d) * 10;
        i += 7;
      }
    }
    return total;
  }
  function playOnce(buf) {
    // 반복 설정(NETSCAPE2.0)을 빼면 마지막 장면에서 멈춤
    for (let i = 0; i < buf.length - 19; i++) {
      if (
        buf[i] === 0x21 &&
        buf[i + 1] === 0xff &&
        buf[i + 2] === 0x0b &&
        String.fromCharCode(...buf.slice(i + 3, i + 14)) === "NETSCAPE2.0"
      ) {
        const out = new Uint8Array(buf.length - 19);
        out.set(buf.subarray(0, i));
        out.set(buf.subarray(i + 19), i);
        return out;
      }
    }
    return buf;
  }
  async function prepareGif() {
    const src = gif.dataset.src || gif.getAttribute("src");
    let ms = GIF_TIME;
    gif.addEventListener(
      "load",
      () => {
        if (ms) {
          MIN_TIME = ms;
          t0 = performance.now();
        } // GIF 가 뜬 순간부터 한 바퀴
        gifReady = true;
      },
      { once: true },
    );
    gif.addEventListener(
      "error",
      () => {
        gifReady = true;
      },
      { once: true },
    );
    try {
      const buf = new Uint8Array(await (await fetch(src)).arrayBuffer());
      if (!ms) ms = gifDuration(buf);
      gif.src = URL.createObjectURL(
        new Blob([playOnce(buf)], { type: "image/gif" }),
      );
    } catch (e) {
      gif.src = src; // 파일로 직접 열었을 때: 그냥 보여 주기
    }
  }
  if (gif) prepareGif();

  /* ---------- 진행 바 ---------- */
  function draw(p) {
    fill.style.width = p + "%";
    pct.textContent = Math.round(p) + "%";
    const m = 9 * 60 + Math.round((p / 100) * 18.5 * 60); // 09:00 → 03:30
    clock.textContent = `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  }

  // 실제 불러온 정도와 'GIF(최소) 시간' 중 느린 쪽에 맞춰 차오름
  function tick() {
    const real = (loaded / IMAGES.length) * 100;
    const byTime = gifReady
      ? Math.min((performance.now() - t0) / MIN_TIME, 1) * 100
      : 0;
    shown += (Math.min(real, byTime) - shown) * 0.15;
    if (Math.min(real, byTime) >= 100) shown = 100;
    draw(shown);
    if (shown < 100) requestAnimationFrame(tick);
    else {
      setTimeout(finish, 1000); // 다 채워진 채로 1초 멈췄다가 전환
      if (typeof DiaryStore !== "undefined" && !DiaryStore.missionSeen()) {
        // 낙하 소리
        setTimeout(() => sound("fall"), SOUND.whoosh); // 슈욱
        setTimeout(() => sound("thud"), SOUND.thud); // 쿵
        setTimeout(() => sound("land"), SOUND.land); // 바람 소리
      }
    }
  }

  /* ---------- 끝: 미션을 처음 받는 사람이면 낙하 연출 ---------- */
  function finish() {
    clearInterval(tipTimer);
    const showMission =
      typeof DiaryStore !== "undefined" && !DiaryStore.missionSeen();
    if (!showMission || !document.getElementById("dropDiary")) {
      end();
      return;
    }
    fall(); // 클릭 없이 바로 이어짐
  }

  function end() {
    loader.classList.add("done");
    document.dispatchEvent(new Event("loader:done")); // 미션 팝업이 이 신호를 기다림
    setTimeout(() => loader.remove(), 800);
  }

  /* ---------- 하늘을 뚫고 떨어지는 연출 (약 2초): 땅이 올라오고 다이어리가 길 위에 착지 ---------- */
  function fall() {
    const FALL = 2000; // 전체 길이 (ms)
    const SLOW = 1100; // 이때부터 속도가 줄며 착지
    const drop = document.getElementById("dropDiary");
    const diary = drop.querySelector(".dd-body");
    const rand = (a, b) => a + Math.random() * (b - a);
    const easeOut = (p) => 1 - Math.pow(1 - p, 3);

    // 구름: 로딩 구름과 같은 모양, 크기만 다르게
    const clouds = Array.from({ length: 7 }, () => {
      const el = document.createElement("span");
      el.className = "ld-cloud fall-cloud";
      el.style.left = rand(-8, 88) + "%";
      loader.appendChild(el);
      return { el, y: rand(0, 110), speed: rand(0.8, 1.3), s: rand(0.5, 1.1) };
    });
    // 속도선: 다이어리 주변에만
    const lines = Array.from({ length: 12 }, () => {
      const el = document.createElement("span");
      el.className = "fall-line";
      el.style.height = rand(3, 8) + "cqw";
      loader.appendChild(el);
      return {
        el,
        x: rand(-0.75, 0.75),
        off: Math.random(),
        speed: rand(1.6, 2.6),
      };
    });

    // 땅: 시작화면 배경 그림 (착지할 때 아래에서 올라옴)
    const ground = document.createElement("img");
    ground.className = "ld-ground";
    ground.alt = "";
    ground.src = "images/start_bg.png";
    loader.prepend(ground);

    loader.classList.add("fall");
    drop.classList.add("falling");

    const box = loader.getBoundingClientRect();
    const cqw = box.width / 100;
    const start = performance.now();
    let last = start,
      prevTop = null;

    function frame(now) {
      const t = now - start,
        dt = (now - last) / 1000;
      last = now;

      // 속도: 0.3초 동안 빨라지고 → 유지 → SLOW 부터 서서히 멈춤
      const v =
        t < 300
          ? t / 300
          : t < SLOW
            ? 1
            : Math.max(0, 1 - easeOut((t - SLOW) / (FALL - SLOW)));

      // 구름이 아래에서 위로 지나감 (= 내가 떨어지는 중)
      clouds.forEach((o) => {
        o.y -= v * o.speed * 200 * dt; // 화면 높이 % / 초
        if (o.y < -30 && t < 350) o.y += rand(130, 150); // 처음 잠깐만 아래에서 다시 나타남
        o.el.style.transform = `translateY(${o.y * 0.5625}cqw) scale(${o.s})`; // 높이 % → cqw (16:9)
        o.el.style.opacity =
          0.85 * Math.max(0, Math.min(1, 1 - (t - 500) / 400)); // 0.5초부터 옅어져 0.9초엔 사라짐
      });

      // 속도선: 다이어리 둘레에서 위로 스쳐 지나감, 다이어리가 빠를수록 진하게
      const r = diary.getBoundingClientRect();
      const cx = (r.left + r.width / 2 - box.left) / cqw;
      const top = (r.top - box.top) / cqw,
        h = r.height / cqw,
        w = r.width / cqw;
      const speed =
        prevTop === null ? 0 : Math.abs(top - prevTop) / Math.max(dt, 0.001); // cqw/초
      prevTop = top;
      const show = t > 250 ? Math.min(speed / 40, 1) : 0;
      lines.forEach((o) => {
        o.off = (o.off + o.speed * dt) % 1;
        const y = top + h * 0.9 - o.off * (h + 14); // 다이어리 아래쪽 → 위쪽 너머로
        o.el.style.transform = `translate(${cx + o.x * w * 0.9}cqw, ${y}cqw)`;
        o.el.style.opacity = show * (1 - Math.abs(o.off - 0.5) * 1.6);
      });

      // 착지할 때 땅(시작화면 배경)이 아래에서 올라오며 하늘과 자연스럽게 이어짐
      if (t > SLOW) {
        const p = easeOut(Math.min((t - SLOW) / (FALL - SLOW), 1));
        ground.style.transform = `translateY(${100 * (1 - p)}%)`;
        loader.style.setProperty("--sky-op", 1 - p);
      }

      if (t < FALL) requestAnimationFrame(frame);
      else {
        [...clouds, ...lines].forEach((o) => o.el.remove());
        ground.style.transform = "none";
        setTimeout(() => {
          drop.classList.replace("falling", "landed");
        }, 80); // 길 위에 놓인 상태로
        // 다이어리를 눌러 팝업 → START 를 누르면 그때 로딩 화면이 걷히며 시작화면
        document.addEventListener(
          "mission:accepted",
          () => {
            loader.classList.add("done");
            setTimeout(() => loader.remove(), 900);
          },
          { once: true },
        );
        document.dispatchEvent(new Event("loader:done")); // 미션 쪽: 다이어리 클릭을 기다림
      }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 안내 문구: 한 번씩만, 마지막에서 멈춤 ---------- */
  let ti = 0;
  const tipTimer = setInterval(() => {
    if (ti >= TIPS.length - 1) return clearInterval(tipTimer);
    tip.classList.add("fade");
    setTimeout(() => {
      tip.textContent = TIPS[++ti];
      tip.classList.remove("fade");
    }, 300);
  }, 1400);

  /* ---------- 그림 불러오기 (실패해도 넘어감) ---------- */
  IMAGES.forEach((src) => {
    const img = new Image();
    img.onload = img.onerror = () => loaded++;
    img.src = src;
  });
  requestAnimationFrame(tick);
})();
