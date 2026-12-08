import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';
import HeroSlider from '../components/HeroSlider';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import FAQSection from '../components/FAQSection';
import { DynamicIcon } from '../components/IconMap';
import { initScrollReveals } from '../animations/animationUtils';
import {
  trustHighlights,
  homeServicesOverview,
  whyChooseUsItems,
  workingProcessSteps,
} from '../data/servicesData';

export default function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = initScrollReveals(pageRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <SEO
        title="Muhammad Faiz Alam | Chartered Accountant — Pakistan"
        description="Muhammad Faiz Alam, Chartered Accountant in Pakistan. Professional accounting, taxation, auditing, corporate compliance, and financial advisory services."
      />

      <div ref={pageRef}>
        {/* A. HERO SECTION — THREE AUTOMATIC SLIDES */}
        <HeroSlider />

        {/* B. INTRODUCTION / TRUST SECTION */}
        <section className="bg-[#eae0d5] text-[#22333b] py-16 sm:py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="Practice Overview"
                  title="Professional Financial Expertise. Personal Commitment."
                  theme="light"
                />

                <div data-reveal="up" className="mt-8 space-y-5 text-base leading-relaxed text-[#22333b]/85">
                  <p>
                    <strong className="font-medium text-[#0a0908]">
                      Muhammad Faiz Alam
                    </strong>{' '}
                    is a Chartered Accountant offering dedicated accounting,
                    taxation, auditing, and financial consultancy services in
                    Pakistan. Every engagement is approached with technical
                    rigor, regulatory discipline, and a clear understanding of
                    your financial priorities.
                  </p>
                  <p>
                    Whether supporting individual tax compliance or guiding
                    growing enterprises through financial reporting and advisory
                    decisions, the practice focuses on dependable execution and
                    transparent communication.
                  </p>
                </div>

                <div data-reveal="up" className="mt-8 sm:mt-9">
                  <Link
                    to="/about"
                    className="btn-primary-dark w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium"
                  >
                    <span>About Muhammad Faiz Alam</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              <div
                data-reveal-stagger
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#22333b]/15"
              >
                {trustHighlights.map((item) => (
                  <div
                    key={item.title}
                    data-reveal-item
                    className="p-7 sm:p-8 border-r border-b border-[#22333b]/15 hover:bg-[#0a0908]/[0.03] transition-colors"
                  >
                    <div className="w-7 h-7 border border-[#5e503f]/40 flex items-center justify-center text-[#5e503f] mb-5">
                      <Check className="w-3.5 h-3.5" strokeWidth={2} />
                    </div>
                    <h3 className="font-serif text-xl text-[#0a0908] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#22333b]/80">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* C. SERVICES OVERVIEW */}
        <section className="bg-[#22333b] text-[#eae0d5] py-16 sm:py-24 lg:py-32 border-t border-[#c6ac8f]/20 surface-grain">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-16">
              <SectionHeader
                eyebrow="Core Practice Areas"
                title="Comprehensive Financial & Advisory Solutions."
                description="Structured services designed to bring order, compliance, and clarity to personal and corporate finances across Pakistan."
                theme="dark"
              />

              <div data-reveal="up" className="shrink-0 w-full sm:w-auto">
                <Link
                  to="/services"
                  className="btn-outline-light w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>

            <div
              data-reveal-stagger
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
            >
              {homeServicesOverview.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  categorySlug={service.categorySlug}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* D. WHY CHOOSE US */}
        <section className="bg-[#eae0d5] text-[#22333b] py-16 sm:py-24 lg:py-32 border-t border-[#22333b]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="mb-12 sm:mb-16">
              <SectionHeader
                eyebrow="Distinction & Standards"
                title="Why Work With Muhammad Faiz Alam?"
                description="A practice built on technical precision, ethical stewardship, and direct professional accountability."
                theme="light"
              />
            </div>

            <div
              data-reveal-stagger
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-10 sm:gap-y-12"
            >
              {whyChooseUsItems.map((item) => (
                <div
                  key={item.title}
                  data-reveal-item
                  className="pt-8 border-t border-[#22333b]/20 group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 border border-[#5e503f]/35 group-hover:border-[#0a0908] group-hover:bg-[#0a0908] group-hover:text-[#eae0d5] text-[#5e503f] flex items-center justify-center transition-colors duration-300">
                      <DynamicIcon
                        name={item.icon}
                        className="w-5 h-5"
                        strokeWidth={1.5}
                      />
                    </div>
                    <span className="text-xs font-sans tracking-[0.22em] text-[#5e503f]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#0a0908] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#22333b]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. WORKING PROCESS */}
        <section className="bg-[#0a0908] text-[#eae0d5] py-16 sm:py-24 lg:py-32 border-t border-[#c6ac8f]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="mb-12 sm:mb-16 lg:mb-20">
              <SectionHeader
                eyebrow="Engagement Methodology"
                title="A Structured Four-Step Working Process."
                description="Every assignment follows a clear, transparent workflow from initial consultation through ongoing professional support."
                theme="dark"
              />
            </div>

            <div
              data-reveal-stagger
              className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0"
            >
              {/* Horizontal architectural connector line on desktop */}
              <div
                className="hidden lg:block absolute top-7 left-0 right-0 h-[1px] bg-[#c6ac8f]/25"
                aria-hidden="true"
              />

              {workingProcessSteps.map((step, idx) => (
                <div
                  key={step.step}
                  data-reveal-item
                  className={`relative border-l border-[#c6ac8f]/20 pl-6 sm:pl-7 lg:border-l-0 lg:pl-0 lg:pr-8 ${
                    idx !== 0 ? 'lg:pl-8 lg:border-l lg:border-[#c6ac8f]/15' : ''
                  }`}
                >
                  <div className="relative z-10 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-[#0a0908] border border-[#c6ac8f] text-[#c6ac8f] font-serif text-lg sm:text-xl mb-5 sm:mb-8">
                    {step.step}
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-[#eae0d5] mb-2.5 sm:mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#eae0d5]/70">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <FAQSection theme="light" />

        {/* F. CALL TO ACTION */}
        <CTASection
          eyebrow="Schedule a Consultation"
          heading="Let's Build Your Financial Confidence."
          description="Whether you are an individual, entrepreneur, startup, or established business, get professional financial guidance tailored to your requirements."
          primaryButton={{ label: 'Schedule a Consultation', to: '/contact' }}
          secondaryButton={{ label: 'Contact Us', to: '/contact' }}
        />
      </div>
    </PageTransition>
  );
}
