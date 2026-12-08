import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Info,
  Check,
} from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';
import CTASection from '../components/CTASection';
import FAQSection from '../components/FAQSection';
import { DynamicIcon } from '../components/IconMap';
import { initScrollReveals } from '../animations/animationUtils';
import { serviceCategories } from '../data/servicesData';

export default function Services() {
  const pageRef = useRef(null);
  const { hash } = useLocation();
  const [expandedIds, setExpandedIds] = useState(() =>
    serviceCategories.map((c) => c.id)
  );

  useEffect(() => {
    const ctx = initScrollReveals(pageRef.current);
    return () => ctx.revert();
  }, []);

  // Scroll smoothly to category hash when arriving from Home / Footer links
  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    setExpandedIds((prev) =>
      prev.includes(targetId) ? prev : [...prev, targetId]
    );
    const timer = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [hash]);

  const toggleCategory = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === serviceCategories.length;

  const toggleAll = () => {
    setExpandedIds(allExpanded ? [] : serviceCategories.map((c) => c.id));
  };

  const jumpToCategory = (id) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageTransition>
      <SEO
        title="Services | Muhammad Faiz Alam — Chartered Accountant Pakistan"
        description="Explore accounting, audit & assurance, Pakistan income & sales tax compliance, corporate registration, financial advisory, payroll, and specialized consultancy services."
      />

      <div ref={pageRef}>
        {/* SERVICES HERO */}
        <section className="bg-[#0a0908] text-[#eae0d5] pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-48 lg:pb-24 border-b border-[#c6ac8f]/20 surface-grain">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div data-reveal="up" className="max-w-3xl">
              <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
                <span className="h-[1px] w-8 sm:w-10 bg-[#c6ac8f]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#c6ac8f]">
                  Practice Directory — Pakistan
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] text-[#eae0d5] mb-5 sm:mb-6">
                Chartered Accountancy &amp; Financial Advisory Services.
              </h1>
              <p className="text-sm sm:text-base md:text-lg leading-relaxed text-[#eae0d5]/78 font-light">
                Structured across nine core practice domains to serve
                individuals, startups, partnerships, and corporate enterprises
                with clarity and regulatory precision.
              </p>
            </div>

            {/* Regulatory & Eligibility Disclosure */}
            <div
              data-reveal="up"
              className="mt-8 sm:mt-12 border border-[#c6ac8f]/30 bg-[#22333b]/35 p-5 sm:p-7 flex items-start gap-3.5 sm:gap-4 max-w-4xl"
            >
              <Info
                className="w-5 h-5 text-[#c6ac8f] shrink-0 mt-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm leading-relaxed text-[#eae0d5]/82">
                <strong className="text-[#c6ac8f] font-medium">
                  Professional Scope &amp; Regulatory Notice:
                </strong>{' '}
                The services listed below represent areas relevant to a Chartered
                Accountancy and financial consultancy practice in Pakistan. Every
                engagement is undertaken strictly subject to the practitioner’s
                actual qualifications, authorization, experience, independence
                requirements, and applicable statutory eligibility.
              </p>
            </div>
          </div>
        </section>

        {/* CATEGORY NAVIGATION BAR — Horizontal swipe ribbon on mobile/tablet, wrapped on desktop */}
        <div className="bg-[#22333b] border-b border-[#c6ac8f]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar lg:flex-wrap lg:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0">
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => jumpToCategory(cat.id)}
                  className="shrink-0 whitespace-nowrap text-[11px] uppercase tracking-[0.14em] px-3.5 py-2.5 lg:py-1.5 min-h-[40px] lg:min-h-0 border border-[#c6ac8f]/25 text-[#eae0d5]/85 hover:border-[#c6ac8f] hover:text-[#c6ac8f] transition-colors cursor-pointer"
                >
                  {cat.number}. {cat.title.split('–')[0].trim()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleAll}
              className="self-start lg:self-auto shrink-0 text-xs uppercase tracking-[0.18em] text-[#c6ac8f] hover:text-[#eae0d5] transition-colors cursor-pointer py-1"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* ALL 9 SERVICE CATEGORIES */}
        <section className="bg-[#eae0d5] text-[#22333b] py-14 sm:py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6 sm:space-y-8">
            {serviceCategories.map((category) => {
              const isExpanded = expandedIds.includes(category.id);

              return (
                <article
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-24 sm:scroll-mt-28 border border-[#22333b]/20 bg-[#eae0d5] transition-colors"
                >
                  {/* Category Header Row */}
                  <div className="p-5 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 border border-[#5e503f]/40 bg-[#0a0908] text-[#c6ac8f] flex items-center justify-center">
                        <DynamicIcon
                          name={category.icon}
                          className="w-5 h-5"
                          strokeWidth={1.5}
                        />
                      </div>

                      <div className="min-w-0">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#5e503f] font-medium block mb-1">
                          Category {category.number} &middot;{' '}
                          {category.items.length} Services
                        </span>
                        <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#0a0908] leading-snug">
                          {category.title}
                        </h2>
                        <p className="mt-2.5 sm:mt-3 text-sm sm:text-base leading-relaxed text-[#22333b]/80">
                          {category.intro}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto lg:self-center">
                      <Link
                        to={`/contact?service=${encodeURIComponent(
                          category.title
                        )}`}
                        className="btn-primary-dark flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs uppercase tracking-[0.16em] font-medium"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => toggleCategory(category.id)}
                        aria-expanded={isExpanded}
                        aria-label={
                          isExpanded
                            ? `Collapse ${category.title}`
                            : `Expand ${category.title}`
                        }
                        className="w-11 h-11 shrink-0 border border-[#22333b]/30 hover:border-[#0a0908] text-[#0a0908] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expandable Service Items Grid */}
                  {isExpanded && (
                    <div className="border-t border-[#22333b]/15 bg-[#0a0908]/[0.025] px-5 sm:px-8 lg:px-10 py-6 sm:py-8">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3.5 sm:gap-y-4">
                        {category.items.map((serviceItem) => (
                          <li
                            key={serviceItem}
                            className="flex items-start gap-3 text-sm text-[#22333b]"
                          >
                            <Check
                              className="w-4 h-4 text-[#5e503f] shrink-0 mt-0.5"
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                            <span>{serviceItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* FAQ SECTION */}
        <FAQSection theme="dark" />

        {/* CTA SECTION */}
        <CTASection
          eyebrow="Tailored Engagement"
          heading="Need Guidance on a Specific Requirement?"
          description="Share an overview of your accounting, tax, audit, or corporate objectives to arrange an initial professional consultation."
          primaryButton={{ label: 'Request a Consultation', to: '/contact' }}
          secondaryButton={{ label: 'About the Practice', to: '/about' }}
        />
      </div>
    </PageTransition>
  );
}
