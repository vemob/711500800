export function initMap(section: HTMLElement) {
  const city = section.querySelector<HTMLInputElement>('#city')!;
  const town = section.querySelector<HTMLElement>('#town')!;
  const markers = section.querySelectorAll<SVGGElement>('[data-city]');
  const choices = section.querySelectorAll<HTMLButtonElement>('[data-town]');
  const panel = section.querySelector<HTMLElement>('.region-map')!;
  const quote = section.querySelector<HTMLElement>('#use-city')!;
  const toggle = section.querySelector<HTMLButtonElement>('[data-motion]')!;

  function select(name: string) {
    city.value = name;
    town.textContent = name;
    markers.forEach((marker) =>
      marker.setAttribute('aria-pressed', String(marker.dataset.city === name)),
    );
    choices.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.town === name)),
    );
  }

  choices.forEach((button) =>
    button.addEventListener('click', (event) => {
      select(button.dataset.town!);
      // Keep keyboard focus usable. Touch users can see the selection after tapping a list item.
      if (event.detail === 0) quote.focus({ preventScroll: true });
      if (matchMedia('(max-width:959px)').matches) {
        panel.scrollIntoView({ block: 'nearest' });
      } else {
        quote.scrollIntoView({ block: 'nearest' });
      }
    }),
  );
  markers.forEach((marker) => {
    marker.addEventListener('click', () => {
      select(marker.dataset.city!);
      quote.scrollIntoView({ block: 'nearest' });
    });
    marker.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select(marker.dataset.city!);
        quote.focus();
      }
    });
  });

  toggle.addEventListener('click', () => {
    const paused = panel.classList.toggle('paused');
    toggle.setAttribute('aria-label', paused ? toggle.dataset.play! : toggle.dataset.pause!);
  });
  const visibility = new IntersectionObserver(([entry]) => {
    panel.classList.toggle('in-view', entry.isIntersecting);
  });
  visibility.observe(panel);
}
