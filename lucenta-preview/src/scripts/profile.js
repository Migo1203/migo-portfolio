const profile = document.querySelector('[data-profile]');
const q = (s) => profile.querySelector(s),
  badge = q("aside"),
  reduced = matchMedia("(prefers-reduced-motion:reduce)");
let press = null,
  moved = false;
const tilt = (d) => badge.style.setProperty("--r", d + "deg");
badge.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0 || e.target.closest("button,a")) return;
  moved = false;
  press = { x: e.clientX, id: e.pointerId };
  badge.setPointerCapture(e.pointerId);
};
badge.onpointermove = (e) => {
  if (!press || press.id !== e.pointerId) return;
  const dx = e.clientX - press.x;
  if (Math.abs(dx) < 5 && !moved) return;
  moved = true;
  badge.classList.add("drag");
  tilt(Math.max(-9, Math.min(9, -dx * 0.09)));
};
function release(e) {
  if (press?.id !== e.pointerId) return;
  press = null;
  badge.classList.remove("drag");
  tilt(0);
}
badge.onpointerup =
  badge.onpointercancel =
  badge.onlostpointercapture =
    release;
badge.onpointerenter = (e) => {
  if (!press && e.pointerType === "mouse" && !reduced.matches) tilt(1.8);
};
badge.onpointerleave = () => {
  if (!press) tilt(0);
};
badge.onclick = (e) => {
  if (e.target.closest("a")) return;
  if (moved && !e.target.closest("button")) {
    moved = false;
    return;
  }
  moved = false;
  const flip = badge.classList.toggle("turned");
  q(".front").inert = flip;
  q(".back").inert = !flip;
  q(flip ? ".back button" : ".front button").focus({ preventScroll: true });
};

if(profile.classList.contains('embedded') && !reduced.matches && 'IntersectionObserver' in window){
 const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){profile.classList.add('enter');io.disconnect();}});
 io.observe(profile);
}
export {};
