(() => {
  const q = s => document.querySelector(s);
  const menu = q("#menu"),
    nav = q("nav");
  function setMenu(on) {
    menu.setAttribute("aria-expanded", String(on));
    nav.classList.toggle("open", on);
  }
  menu.onclick = () => setMenu(!nav.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.onkeydown = (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  };
  const header = q("header");
  function headerLine() {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  headerLine();
  addEventListener("scroll", headerLine, { passive: true });
})();
