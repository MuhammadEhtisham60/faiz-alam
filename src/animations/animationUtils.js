import { gsap, prefersReducedMotion } from './gsapConfig';

/**
 * Registers clean, subtle reveal animations scoped to a container ref.
 * Always returns a gsap.context() so callers can revert cleanly on unmount.
 */
export function initScrollReveals(containerElement) {
  if (!containerElement || prefersReducedMotion()) {
    return { revert: () => {} };
  }

  return gsap.context(() => {
    // Generic fade-up elements
    gsap.utils.toArray('[data-reveal="up"]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // Staggered card / list containers
    gsap.utils.toArray('[data-reveal-stagger]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-item]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    // Image curtain / scale reveal
    gsap.utils.toArray('[data-reveal="image"]').forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 1.06, opacity: 0.2 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, containerElement);
}
