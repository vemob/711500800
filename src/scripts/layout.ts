const menus = document.querySelectorAll<HTMLDetailsElement>('header details');
const langLinks = document.querySelectorAll<HTMLAnchorElement>('.lang a');
function closeMenus(except?: HTMLDetailsElement) {
  menus.forEach((menu) => {
    if (menu !== except) menu.open = false;
  });
}
function updateLinks() {
  langLinks.forEach((link) => (link.hash = location.hash));
}
updateLinks();
window.addEventListener('hashchange', updateLinks);
menus.forEach((menu) => {
  menu.addEventListener('toggle', () => {
    if (menu.open) closeMenus(menu);
  });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    document.querySelector<HTMLElement>('header details[open] summary')?.focus();
    closeMenus();
  }
});
for (const type of ['click', 'focusin']) {
  document.addEventListener(type, (event) => {
    const target = event.target as Element;
    if (target.closest('a') && type === 'click') closeMenus();
    else if (!target.closest('header details')) closeMenus();
  });
}
try {
  const remembered = localStorage.getItem('cargataxi-language');
  langLinks.forEach((link) => {
    if (link.lang === remembered) link.style.order = '-1';
    link.addEventListener('click', () => {
      try {
        localStorage.setItem('cargataxi-language', link.lang);
      } catch {}
    });
  });
} catch {}
const bar = document.querySelector<HTMLElement>('.progress div')!;
function progress() {
  const range = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = 'scaleY(' + (range ? Math.min(1, Math.max(0, scrollY / range)) : 0) + ')';
}
progress();
window.addEventListener('scroll', progress, { passive: true });
window.addEventListener('resize', progress);
window.addEventListener('load', progress);
