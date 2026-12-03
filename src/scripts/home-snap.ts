const hero = document.querySelector<HTMLElement>('[data-hero]');
const projects = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-project]'));
const artwork = document.querySelector<HTMLElement>('.home-art-collection');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

if (hero && projects.length) {
  const sections = [hero, ...projects, ...(artwork ? [artwork] : [])];
  let lockedUntil = 0;
  let lastWheel = 0;
  let touch: { x: number; y: number; direction: number } | undefined;
  const ignored = (target: EventTarget | null) => target instanceof Element && !!target.closest('dialog, details[open], input, textarea, select, [contenteditable="true"]');
  const positions = () => sections.map((section, index) => index ? section.getBoundingClientRect().top + window.scrollY : 0);

  function destination(direction: number) {
    const stops = positions();
    const current = window.scrollY;
    if (current > stops[stops.length - 1] + 24) return;
    const index = direction > 0 ? stops.findIndex(top => top > current + 24) : stops.findLastIndex(top => top < current - 24);
    if (index < 0) return;
    // Let visitors read all of a section that exceeds the viewport before leaving it.
    const sourceIndex = direction > 0 ? index - 1 : index + 1;
    const source = sections[sourceIndex];
    if (source && source.offsetHeight > window.innerHeight + 40) {
      const top = stops[sourceIndex];
      if (direction > 0 && current < top + source.offsetHeight - window.innerHeight - 24) return;
      if (direction < 0 && current > top + 24) return;
    }
    return stops[index];
  }
  function go(top: number) {
    lockedUntil = performance.now() + 1000;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  window.addEventListener('wheel', event => {
    if (reduced.matches || event.ctrlKey || ignored(event.target) || Math.abs(event.deltaY) <= Math.abs(event.deltaX) || Math.abs(event.deltaY) < 2) return;
    const now = performance.now();
    const momentum = now - lastWheel < 180;
    lastWheel = now;
    if (now < lockedUntil) { event.preventDefault(); return; }
    const top = destination(Math.sign(event.deltaY));
    if (top === undefined) return;
    event.preventDefault();
    if (!momentum) go(top);
  }, { passive: false });
  window.addEventListener('touchstart', event => {
    touch = !reduced.matches && !ignored(event.target) && event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY, direction: 0 } : undefined;
  }, { passive: true });
  window.addEventListener('touchmove', event => {
    if (!touch || event.touches.length !== 1) { touch = undefined; return; }
    const dx = touch.x - event.touches[0].clientX;
    const dy = touch.y - event.touches[0].clientY;
    if (Math.abs(dy) < 12 || Math.abs(dx) > Math.abs(dy)) return;
    if (destination(Math.sign(dy)) === undefined) return;
    event.preventDefault();
    touch.direction = Math.sign(dy);
  }, { passive: false });
  window.addEventListener('touchend', () => {
    if (touch?.direction && performance.now() >= lockedUntil) {
      const top = destination(touch.direction);
      if (top !== undefined) go(top);
    }
    touch = undefined;
  }, { passive: true });
  window.addEventListener('touchcancel', () => { touch = undefined; }, { passive: true });
}
