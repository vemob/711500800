document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((gallery) => {
  const track = gallery.querySelector<HTMLElement>('[data-track]')!;
  const items = Array.from(track.children) as HTMLElement[];
  const photoMode = gallery.classList.contains('hero');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = gallery.querySelectorAll<HTMLButtonElement>('[data-dir]');
  let index = 0;
  function step(dir: number) {
    if (photoMode) {
      items[index].hidden = true;
      index = (index + dir + items.length) % items.length;
      items[index].hidden = false;
      gallery.querySelector('.current')!.textContent = '0' + (index + 1);
      gallery.style.setProperty('--portion', ((index + 1) / items.length) * 100 + '%');
      if (!reduced.matches)
        items[index].animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 280 });
    } else {
      const width = items[1]?.offsetLeft - items[0].offsetLeft || track.clientWidth;
      track.scrollBy({ left: width * dir, behavior: reduced.matches ? 'instant' : 'smooth' });
    }
  }
  buttons.forEach((btn) => btn.addEventListener('click', () => step(Number(btn.dataset.dir))));
  if (photoMode) {
    let x = 0,
      y = 0;
    track.addEventListener(
      'touchstart',
      (e) => {
        x = e.touches[0].clientX;
        y = e.touches[0].clientY;
      },
      { passive: true },
    );
    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - x;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - y))
        step(dx < 0 ? 1 : -1);
    });
  } else {
    const update = () => {
      buttons[0].disabled = track.scrollLeft < 2;
      buttons[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };
    track.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(track);
    update();
  }
});
