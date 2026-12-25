import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function reveal() {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    for (const item of document.querySelectorAll('[data-reveal]')) {
      if (item.getBoundingClientRect().top < innerHeight) continue;
      gsap.from(item, {
        y: 18,
        opacity: 0.72,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: item, start: 'top 96%', once: true },
      });
    }
  });
}
