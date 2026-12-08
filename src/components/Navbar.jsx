import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const { pathname } = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape or resize to desktop
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  // Track scroll position for transparent -> solid transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll & animate mobile drawer with GSAP
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    if (mobileOpen && mobileMenuRef.current && !prefersReducedMotion()) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          mobileMenuRef.current,
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
        );
        gsap.fromTo(
          '.mobile-nav-item',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            delay: 0.08,
            ease: 'power3.out',
          }
        );
      }, mobileMenuRef);

      return () => ctx.revert();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? 'bg-[#0a0908]/95 backdrop-blur-md border-b border-[#c6ac8f]/20 py-3.5 sm:py-4'
            : 'bg-gradient-to-b from-[#0a0908]/85 via-[#0a0908]/40 to-transparent border-b border-transparent py-4 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <Link
            to="/"
            className="group flex flex-col min-w-0 focus-visible:outline-[#c6ac8f]"
            aria-label="Muhammad Faiz Alam — Chartered Accountant Home"
          >
            <span className="font-serif text-sm sm:text-base md:text-lg tracking-[0.1em] sm:tracking-[0.14em] text-[#eae0d5] font-medium leading-tight whitespace-nowrap">
              {siteConfig.brand.uppercaseName}
            </span>
            <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#c6ac8f] mt-0.5 whitespace-nowrap">
              {siteConfig.brand.title}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-10"
            aria-label="Primary Navigation"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-xs uppercase tracking-[0.18em] py-1 transition-colors duration-300 ${
                    isActive
                      ? 'text-[#c6ac8f]'
                      : 'text-[#eae0d5]/85 hover:text-[#c6ac8f]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[1px] bg-[#c6ac8f] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/contact"
              className="btn-primary-light inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          {/* Tablet CTA + Mobile/Tablet Menu Toggle */}
          <div className="flex lg:hidden items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex btn-primary-light items-center gap-2 px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] font-medium"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-11 h-11 border border-[#c6ac8f]/35 text-[#eae0d5] hover:border-[#c6ac8f] transition-colors cursor-pointer"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-40 lg:hidden bg-[#0a0908] pt-24 sm:pt-28 pb-[max(2.5rem,env(safe-area-inset-bottom))] px-5 sm:px-8 flex flex-col justify-between overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col border-t border-[#c6ac8f]/20 max-w-xl w-full mx-auto">
            {navLinks.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `mobile-nav-item flex items-center justify-between py-5 sm:py-6 border-b border-[#c6ac8f]/15 font-serif text-2xl sm:text-3xl transition-colors ${
                    isActive ? 'text-[#c6ac8f]' : 'text-[#eae0d5]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="text-xs font-sans tracking-[0.2em] text-[#c6ac8f]/70">
                  0{idx + 1}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mobile-nav-item mt-10 space-y-6 max-w-xl w-full mx-auto">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary-light w-full inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="text-xs text-[#eae0d5]/60 space-y-1">
              <p className="uppercase tracking-[0.18em] text-[#c6ac8f]">
                {siteConfig.brand.subtitle}
              </p>
              <p>{siteConfig.brand.location}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
