import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../animations/gsapConfig';
import { heroSlidesData } from '../data/servicesData';

const AUTOPLAY_MS = 5500;
const SWIPE_THRESHOLD_PX = 45;

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroRef = useRef(null);
  const bgContainerRef = useRef(null);
  const slideImageRefs = useRef([]);
  const contentRef = useRef(null);
  const progressBarRef = useRef(null);
  const timerRef = useRef(null);
  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);

  const totalSlides = heroSlidesData.length;

  const goToSlide = useCallback(
    (nextIndex, userTriggered = false) => {
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(normalized);
      if (userTriggered) {
        setIsPaused(true);
      }
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1, true);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1, true);
  }, [activeIndex, goToSlide]);

  // Touch swipe handlers for mobile & tablet
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Only trigger slide switch on predominantly horizontal swipes
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  // Subtle background parallax on scroll (desktop only for optimal mobile performance)
  useEffect(() => {
    if (
      !heroRef.current ||
      !bgContainerRef.current ||
      prefersReducedMotion() ||
      window.innerWidth < 1024
    ) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.to(bgContainerRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  // GSAP transition on active slide change (image crossfade + subtle zoom + text entrance)
  useEffect(() => {
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      slideImageRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (idx === activeIndex) {
          gsap.killTweensOf(el);
          if (reduced) {
            gsap.set(el, { autoAlpha: 1, scale: 1, zIndex: 2 });
          } else {
            gsap.fromTo(
              el,
              { autoAlpha: 0, scale: 1.07, zIndex: 2 },
              {
                autoAlpha: 1,
                scale: 1.01,
                duration: 1.35,
                ease: 'power2.out',
              }
            );
            gsap.to(el, {
              scale: 1.06,
              duration: AUTOPLAY_MS / 1000 + 1.5,
              ease: 'none',
              delay: 1.1,
            });
          }
        } else {
          gsap.killTweensOf(el);
          gsap.to(el, {
            autoAlpha: 0,
            zIndex: 1,
            duration: reduced ? 0.01 : 1.0,
            ease: 'power2.inOut',
          });
        }
      });

      if (contentRef.current) {
        const elements = contentRef.current.querySelectorAll('[data-hero-stagger]');
        gsap.killTweensOf(elements);
        if (reduced) {
          gsap.set(elements, { y: 0, opacity: 1 });
        } else {
          gsap.fromTo(
            elements,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.09,
              delay: 0.14,
              ease: 'power3.out',
            }
          );
        }
      }

      if (progressBarRef.current) {
        gsap.killTweensOf(progressBarRef.current);
        if (isPaused || reduced) {
          gsap.set(progressBarRef.current, { scaleX: isPaused ? 0 : 1 });
        } else {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: AUTOPLAY_MS / 1000,
              ease: 'none',
            }
          );
        }
      }
    }, heroRef);

    return () => ctx.revert();
  }, [activeIndex, isPaused]);

  // Automatic slide advancement
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return undefined;
    }

    timerRef.current = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeIndex, isPaused, totalSlides]);

  const currentSlide = heroSlidesData[activeIndex];

  return (
    <section
      ref={heroRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Featured Practice Highlights"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0a0908] flex items-center"
    >
      {/* Background Slides with Parallax Container */}
      <div
        ref={bgContainerRef}
        className="absolute inset-0 lg:-top-10 lg:-bottom-10 pointer-events-none"
      >
        {heroSlidesData.map((slide, idx) => (
          <div
            key={slide.id}
            ref={(el) => {
              slideImageRefs.current[idx] = el;
            }}
            className="absolute inset-0 will-change-transform"
            style={{ opacity: idx === 0 ? 1 : 0 }}
            aria-hidden={idx !== activeIndex}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}

        {/* Editorial Dark Overlay for Crisp Contrast across Mobile, Tablet & Desktop */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(95deg, rgba(10, 9, 8, 0.92) 0%, rgba(10, 9, 8, 0.78) 55%, rgba(34, 51, 59, 0.56) 100%)',
          }}
        />
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(10, 9, 8, 0.62) 0%, rgba(10, 9, 8, 0.14) 36%, rgba(10, 9, 8, 0.88) 100%)',
          }}
        />
      </div>

      {/* Foreground Slide Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-32 sm:pt-36 sm:pb-36">
        <div ref={contentRef} key={currentSlide.id} className="max-w-3xl">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-3 mb-5 sm:mb-6"
          >
            <span className="h-[1px] w-7 sm:w-10 bg-[#c6ac8f] shrink-0" aria-hidden="true" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#c6ac8f]">
              {currentSlide.eyebrow}
            </span>
          </div>

          <h1
            data-hero-stagger
            className="font-serif text-[32px] sm:text-5xl md:text-6xl lg:text-[64px] font-medium leading-[1.1] sm:leading-[1.08] text-[#eae0d5] mb-5 sm:mb-6"
          >
            {currentSlide.headline}
          </h1>

          <p
            data-hero-stagger
            className="text-sm sm:text-base md:text-lg leading-relaxed text-[#eae0d5]/82 max-w-2xl mb-8 sm:mb-10 font-light"
          >
            {currentSlide.subheading}
          </p>

          <div
            data-hero-stagger
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <Link
              to={currentSlide.primaryCta.to}
              className="btn-primary-light inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium"
            >
              <span>{currentSlide.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            </Link>

            <Link
              to={currentSlide.secondaryCta.to}
              className="btn-outline-light inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium"
            >
              <span>{currentSlide.secondaryCta.label}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Slide Controls & Indicators */}
      <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-[#c6ac8f]/20 bg-[#0a0908]/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3.5 sm:py-5 flex items-center justify-between gap-4">
          {/* Slide Indicators */}
          <div
            className="flex items-center gap-3.5 sm:gap-6"
            role="tablist"
            aria-label="Hero slides"
          >
            {heroSlidesData.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => goToSlide(idx, true)}
                  className="group flex items-center gap-2 sm:gap-3 text-left cursor-pointer min-h-[44px] py-2"
                >
                  <span
                    className={`text-xs font-sans tracking-[0.18em] transition-colors ${
                      isActive
                        ? 'text-[#c6ac8f]'
                        : 'text-[#eae0d5]/45 group-hover:text-[#eae0d5]/80'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative h-[1px] w-6 sm:w-12 md:w-14 bg-[#eae0d5]/20 overflow-hidden">
                    {isActive && (
                      <span
                        ref={progressBarRef}
                        className="absolute inset-0 bg-[#c6ac8f] origin-left"
                        style={{ transform: 'scaleX(0)' }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Pause-Play / Next */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? 'Resume automatic slideshow'
                  : 'Pause automatic slideshow'
              }
              title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="w-10 h-10 sm:w-11 sm:h-11 border border-[#c6ac8f]/30 text-[#eae0d5]/80 hover:border-[#c6ac8f] hover:text-[#c6ac8f] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5" strokeWidth={1.75} />
              ) : (
                <Pause className="w-3.5 h-3.5" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-10 h-10 sm:w-11 sm:h-11 border border-[#c6ac8f]/30 text-[#eae0d5]/80 hover:border-[#c6ac8f] hover:text-[#c6ac8f] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-10 h-10 sm:w-11 sm:h-11 border border-[#c6ac8f]/30 text-[#eae0d5]/80 hover:border-[#c6ac8f] hover:text-[#c6ac8f] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
