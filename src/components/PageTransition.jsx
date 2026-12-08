import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

export default function PageTransition({ children }) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!wrapperRef.current || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, ease: 'power2.out' }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return <div ref={wrapperRef}>{children}</div>;
}
