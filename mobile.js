/* =========================================================
   모바일 · 태블릿 (마우스 없는 터치 기기)에서만
   - 호버 효과 대신: 탭하면 .tap 을 잠깐 붙여서 같은 효과를 보여 줌
     (CSS 의 :hover 는 :hover:where(:not(.touch *)) 로 적어서 터치 기기에선 꺼 둠
      → 폰에서 한 번 누른 버튼이 계속 노랗게 남아 있는 문제도 없음)
   - 누르면 다른 화면으로 넘어가는 것(건물 · 의자 · 폴더 · 일기장)은
     효과를 0.35초 보여 준 뒤 넘어감
   - 가운데 크게 띄운 보고서 · GIF 상자는 바깥을 탭하면 닫힘
   - 시간 막대가 얇아서 손가락으로 잡기 어려우니, 막대 둘레를 눌러도 움직이게
   ========================================================= */
(() => {
  const touch = matchMedia("(hover: none) and (pointer: coarse)");
  const root = document.documentElement;
  const sync = () => root.classList.toggle("touch", touch.matches);
  sync();
  touch.addEventListener("change", sync);

  const NAV = ".building, .chair, .room-chair, .folder, .drop-diary.landed"; // 누르면 화면이 바뀌는 것
  const PRESS = "a, button, .dy-toast"; // 나머지: 누르는 동안 + 잠깐

  function flash(el, ms) {
    el.classList.add("tap");
    clearTimeout(el.tapTimer);
    el.tapTimer = setTimeout(() => el.classList.remove("tap"), ms);
  }

  // 버튼을 누르는 순간 호버 모양을 잠깐
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (!touch.matches) return;
      const el = e.target.closest(PRESS);
      if (el && !el.matches(NAV)) flash(el, 350);
    },
    { passive: true },
  );

  // window 에서 먼저 받아야 효과음(bgm.js)이 두 번 나지 않음
  let replaying = null;
  window.addEventListener(
    "click",
    (e) => {
      if (!touch.matches || !(e.target instanceof Element)) return;

      // 1) 보고서 · GIF 상자가 열려 있으면: 바깥을 탭했을 때 먼저 닫기
      for (const [box, btn] of [
        [document.querySelector("#seat .info"), document.getElementById("dockInfo")],
        [document.querySelector("#seat .gif-box"), document.getElementById("dockGif")],
      ]) {
        if (!box?.classList.contains("open") || box.contains(e.target) || btn.contains(e.target)) continue;
        btn.click(); // 닫기
        if (!e.target.closest(".dock-btn")) {
          // 다른 아이콘을 누른 게 아니면 여기서 끝 (뒤에 있는 것까지 눌리지 않게)
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
      }

      // 2) 화면이 바뀌는 것: 효과를 보여 준 뒤 원래 클릭을 다시 실행
      const el = e.target.closest(NAV);
      if (!el || el === replaying) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (el.tapWait) return; // 기다리는 중에 또 눌러도 한 번만
      el.tapWait = true;
      flash(el, 900);
      setTimeout(() => {
        el.tapWait = false;
        replaying = el;
        el.click();
        replaying = null;
      }, 350);
    },
    true,
  );

  // 시간 막대: TIME 글자 ~ 눈금 숫자 사이 아무 데나 누르고 밀어도 움직임
  const slider = document.getElementById("timeSlider");
  const wrap = slider?.closest(".slider-wrap");
  let dragging = false;
  function seek(e) {
    const r = slider.getBoundingClientRect();
    const knob = slider.closest(".game").clientWidth * 0.02; // 손잡이 지름 (2cqw)
    const p = Math.min(1, Math.max(0, (e.clientX - r.left - knob / 2) / (r.width - knob)));
    const v = Math.round(+slider.min + p * (slider.max - slider.min));
    if (v === +slider.value) return;
    slider.value = v;
    slider.dispatchEvent(new Event("input", { bubbles: true }));
  }
  wrap?.addEventListener("pointerdown", (e) => {
    if (!touch.matches || e.target === slider) return; // 막대 자체는 원래대로
    dragging = true;
    wrap.setPointerCapture(e.pointerId);
    seek(e);
  });
  wrap?.addEventListener("pointermove", (e) => dragging && seek(e));
  ["pointerup", "pointercancel"].forEach((t) => wrap?.addEventListener(t, () => (dragging = false)));
})();
