// 동규던전 소개 페이지: 위 막대 색, 직업 탭, 사진 크게 보기. 스크립트가 꺼져도 내용은 모두 보입니다.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // 첫 화면을 지나면 위 막대를 짙게 칠합니다.
  const bar = document.querySelector(".bar");
  const hero = document.querySelector(".hero");
  if (bar && hero && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => bar.classList.toggle("is-solid", !entry.isIntersecting), {
      rootMargin: "-72px 0px 0px 0px",
    }).observe(hero);
  }

  // 직업 탭: 화살표 키로 옮기고, 고른 직업만 보여 줍니다.
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab, false));
      tab.addEventListener("keydown", (e) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (step === undefined) return;
        e.preventDefault();
        select(tabs[(i + step + tabs.length) % tabs.length], true);
      });
    });
    select(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0], false);
  });

  // 사진 크게 보기: <dialog> 하나로 보여 주고, 좌우 화살표와 Esc 를 받습니다.
  const box = document.querySelector(".lightbox");
  const items = [...document.querySelectorAll("[data-gallery] a")];
  if (!box || typeof box.showModal !== "function" || items.length === 0) return;
  const img = box.querySelector("img");
  const caption = box.querySelector("figcaption");
  let index = 0;
  const show = (i) => {
    index = (i + items.length) % items.length;
    const a = items[index];
    img.src = a.href;
    img.alt = a.querySelector("img").alt;
    const p = a.parentElement.querySelector("p");
    const badge = p.querySelector(".dev");
    caption.textContent = badge ? `${badge.textContent} · ${p.textContent.slice(badge.textContent.length)}` : p.textContent;
  };
  items.forEach((a, i) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      show(i);
      box.showModal();
    }),
  );
  box.querySelector(".lightbox__nav--prev").addEventListener("click", () => show(index - 1));
  box.querySelector(".lightbox__nav--next").addEventListener("click", () => show(index + 1));
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  // 사진 바깥(어두운 바탕)을 누르면 닫습니다.
  box.addEventListener("click", (e) => {
    if (e.target === box) box.close();
  });
});
