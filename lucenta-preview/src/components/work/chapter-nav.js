(() => {
  const frame = document.querySelector("#ned-frame"),
    nav = document.createElement("nav");
  if (!frame && !document.getElementById("xiaodu-intro")) return;
  const labels = frame
    ? {
        background: "项目概述",
        design: "设计思路",
        palette: "项目色彩",
        works: "商品图与 Listing",
        "brand-story": "品牌故事",
        "premium-aplus": "高级 A+",
        "banner-system": "Banner 设计",
        "case-reflection": "案例复盘",
      }
    : {
        "xiaodu-intro": "项目介绍",
        "xiaodu-palette": "项目色彩",
        "xiaodu-main-images": "主图展示",
        "xiaodu-detail-pages": "详情页设计",
        "xiaodu-posters": "海报展示",
      };
  const ids = Object.keys(labels),
    num = (i) => String(i + 1).padStart(2, "0");
  nav.id = "chapters";
  nav.hidden = true;
  nav.setAttribute("aria-label", frame ? "NED 项目章节" : "小度项目章节");
  nav.innerHTML = `<button class="bar" aria-expanded="false" aria-controls="chapter-list"></button><div class="list" id="chapter-list"><div class="cap">项目目录<button aria-label="关闭目录">×</button></div>${ids.map((id, i) => `<a href="#${id}" class="item"><span class="num">${num(i)}</span><span class="name">${labels[id]}</span></a>`).join("")}</div>`;
  document.body.append(nav);
  const bar = nav.querySelector(".bar"),
    links = [...nav.querySelectorAll(".item")],
    close = nav.querySelector(".cap button");
  const wide = matchMedia(
    "(min-width:1024px) and (min-height:540px) and (hover:hover) and (pointer:fine)",
  );
  let doc,
    sections,
    active = -1,
    raf,
    small,
    ready = false;
  const opened = () => nav.classList.contains("open");
  function expand(on, restore = false) {
    nav.classList.toggle("open", on);
    bar.setAttribute("aria-expanded", on);
    if (restore && small) bar.focus({ preventScroll: true });
  }
  function update() {
    raf = 0;
    if (!sections) return;
    if (small !== !wide.matches) {
      small = !wide.matches;
      nav.classList.toggle("small", small);
      expand(false);
    }
    const rect = frame?.getBoundingClientRect() ?? {
        top: 0,
        bottom: sections.at(-1).getBoundingClientRect().bottom,
      },
      line = Math.min(260, innerHeight * 0.3),
      tops = sections.map((s) => rect.top + s.getBoundingClientRect().top);
    const i = tops.findLastIndex((y) => y <= line);
    const hide =
      i < 0 ||
      rect.bottom < innerHeight * 0.55 ||
      !!doc.querySelector("dialog[open]") ||
      !!document.querySelector("#menu[open]");
    if (nav.hidden !== hide) nav.hidden = hide;
    if (hide) {
      expand(false);
      return;
    }
    if (frame && !small) {
      const top = innerHeight / 2 - links.length * 20;
      links.forEach((a, k) => a.classList.toggle("dark", top + 40 * k + 20 < tops[3]));
    } else if (frame && small && !opened()) {
      const bottom = innerHeight - rect.top;
      const collision = [...doc.querySelectorAll('button,summary,.aplus__tabs,a[href^="#"]')].some(
        (el) => {
          const r = el.getBoundingClientRect();
          return (
            r.width && r.right > innerWidth - 220 && r.top < bottom - 9 && r.bottom > bottom - 66
          );
        },
      );
      nav.classList.toggle("avoid", collision);
    }
    if (i !== active) {
      active = i;
      links.forEach((el, n) =>
        n === i ? el.setAttribute("aria-current", "location") : el.removeAttribute("aria-current"),
      );
      bar.innerHTML = `<span>${num(i)} / ${num(ids.length - 1)}</span><strong>${labels[ids[i]]}</strong>`;
      bar.setAttribute("aria-label", `展开项目目录，当前 ${num(i)} ${labels[ids[i]]}`);
    }
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(update);
  }
  function jump(id, push = false) {
    const i = ids.indexOf(id);
    if (i < 0 || !sections) return;
    expand(false);
    const target = sections[i];
    target.tabIndex = -1;
    if (frame) target.style.outline = "none";
    target.focus({ preventScroll: true });
    if (push && location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    const y =
      (frame?.getBoundingClientRect().top ?? 0) + target.getBoundingClientRect().top + scrollY;
    scrollTo({
      top: y - Math.min(88, innerHeight * 0.23),
      behavior:
        push && !matchMedia("(prefers-reduced-motion:reduce)").matches ? "smooth" : "instant",
    });
  }
  nav.addEventListener("pointerenter", () => {
    if (!small) expand(true);
  });
  nav.addEventListener("pointerleave", () => {
    if (!small && !nav.matches(":has(:focus-visible)")) expand(false);
  });
  nav.addEventListener("focusin", () => {
    if (!small) expand(true);
  });
  nav.addEventListener("focusout", (e) => {
    if (!nav.contains(e.relatedTarget) && !nav.matches(":hover")) expand(false);
  });
  bar.onclick = () => {
    expand(true);
    links[active].focus({ preventScroll: true });
  };
  close.onclick = () => expand(false, true);
  links.forEach(
    (a, i) =>
      (a.onclick = (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        jump(ids[i], true);
      }),
  );
  function outside(e) {
    if (opened() && !nav.contains(e.target)) expand(false);
  }
  function key(e) {
    if (e.key === "Escape" && opened()) {
      expand(false, true);
    }
    if (small && opened() && e.key === "Tab") {
      if (e.shiftKey && document.activeElement === close) {
        e.preventDefault();
        links.at(-1).focus();
      } else if (!e.shiftKey && document.activeElement === links.at(-1)) {
        e.preventDefault();
        close.focus();
      }
    }
  }
  function init() {
    if (ready) return;
    doc = frame ? frame.contentDocument : document;
    if (!doc || ids.some((id) => !doc.getElementById(id))) return;
    ready = true;
    sections = ids.map((id) => doc.getElementById(id));
    for (const root of new Set([doc, document])) {
      root.addEventListener("pointerdown", outside, true);
      root.addEventListener("keydown", key);
      new MutationObserver(schedule).observe(root.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ["open", "hidden"],
      });
    }
    const observer = new ResizeObserver(schedule);
    [frame, ...sections].filter(Boolean).forEach((s) => observer.observe(s));
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    wide.addEventListener("change", schedule);
    addEventListener("hashchange", () => jump(location.hash.slice(1)));
    update();
    Promise.all([doc.fonts.ready, document.fonts.ready]).then(() =>
      requestAnimationFrame(() => requestAnimationFrame(() => jump(location.hash.slice(1)))),
    );
  }
  if (frame) frame.addEventListener("load", init);
  if (!frame || frame.contentDocument?.readyState === "complete") init();
})();
