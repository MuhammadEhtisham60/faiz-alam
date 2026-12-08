import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';
import SectionHeader from '../components/SectionHeader';
import CredentialsSection from '../components/CredentialsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';
import { DynamicIcon } from '../components/IconMap';
import { initScrollReveals } from '../animations/animationUtils';
import { siteConfig } from '../config/siteConfig';
import { aboutApproachItems, areasOfExpertise } from '../data/servicesData';

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = initScrollReveals(pageRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <SEO
        title="About Muhammad Faiz Alam | Chartered Accountant — Pakistan"
        description="Learn about Muhammad Faiz Alam, Chartered Accountant in Pakistan, and his professional approach to accounting, taxation, audit, and financial advisory."
      />

      <div ref={pageRef}>
        {/* A. ABOUT HERO */}
        <section className="relative bg-[#0a0908] text-[#eae0d5] pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-32 overflow-hidden border-b border-[#c6ac8f]/20">
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={siteConfig.assets.aboutHero}
              alt="Executive financial advisory office architecture"
              className="w-full h-full object-cover object-center opacity-40"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10, 9, 8, 0.85) 0%, rgba(10, 9, 8, 0.72) 55%, rgba(10, 9, 8, 0.96) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div data-reveal="up" className="max-w-3xl">
              <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
                <span className="h-[1px] w-8 sm:w-10 bg-[#c6ac8f]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#c6ac8f]">
                  Chartered Accountant — Pakistan
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] text-[#eae0d5] mb-4 sm:mb-6">
                About Muhammad Faiz Alam
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-light text-[#c6ac8f] tracking-wide">
                Professional Excellence. Financial Clarity. Trusted Guidance.
              </p>
            </div>
          </div>
        </section>

        {/* B. PERSONAL PROFILE SECTION */}
        <section className="bg-[#eae0d5] text-[#22333b] py-16 sm:py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
              {/* Left: Easy-to-replace Professional Portrait */}
              <div className="lg:col-span-5 max-w-sm sm:max-w-md mx-auto w-full lg:max-w-none">
                <div
                  data-reveal="image"
                  className="relative border border-[#22333b]/20 bg-[#0a0908] p-3"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#22333b]">
                    <img
                      src={siteConfig.assets.profilePortrait}
                      alt="Muhammad Faiz Alam — Chartered Accountant portrait"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="pt-4 pb-2 px-2 flex items-center justify-between text-[#eae0d5]">
                    <div>
                      <p className="font-serif text-base text-[#eae0d5]">
                        {siteConfig.brand.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#c6ac8f]">
                        {siteConfig.brand.title}
                      </p>
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#eae0d5]/60">
                      {siteConfig.brand.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Authentic Professional Introduction */}
              <div data-reveal="up" className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-[#5e503f]" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-[0.24em] text-[#5e503f]">
                    Personal Profile
                  </span>
                </div>

                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0a0908] leading-tight">
                    {siteConfig.brand.name}
                  </h2>
                  <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#5e503f] font-medium">
                    {siteConfig.brand.subtitle}
                  </p>
                </div>

                <div className="space-y-5 text-base leading-relaxed text-[#22333b]/85 pt-2">
                  <p>
                    Financial clarity is the foundation of sound personal and
                    corporate decision-making. As a Chartered Accountant in
                    Pakistan, Muhammad Faiz Alam provides structured accounting,
                    taxation, auditing, financial management, and business
                    consultancy services tailored to the needs of individuals,
                    entrepreneurs, and organizations.
                  </p>
                  <p>
                    The practice is centered on technical accuracy, disciplined
                    regulatory compliance, and thoughtful advisory support. Rather
                    than treating accounting and taxation as isolated annual tasks,
                    each engagement is structured to give clients dependable
                    financial visibility throughout the year.
                  </p>
                  <p>
                    From establishing orderly bookkeeping and financial reporting
                    frameworks to navigating Pakistani income tax, sales tax, and
                    corporate compliance matters, every assignment is handled with
                    professional integrity, confidentiality, and attention to
                    detail.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-4">
                  <Link
                    to="/services"
                    className="btn-primary-dark w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium"
                  >
                    <span>Explore Practice Services</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                  <Link
                    to="/contact"
                    className="editorial-link text-xs uppercase tracking-[0.18em] text-[#0a0908] px-2 py-2 self-start sm:self-auto"
                  >
                    <span>Schedule a Consultation</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* C. PROFESSIONAL APPROACH */}
        <section className="bg-[#22333b] text-[#eae0d5] py-16 sm:py-24 lg:py-32 border-t border-[#c6ac8f]/20 surface-grain">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="mb-12 sm:mb-16">
              <SectionHeader
                eyebrow="Guiding Principles"
                title="Our Professional Approach."
                description="Every client engagement is grounded in six enduring standards of professional practice."
                theme="dark"
              />
            </div>

            <div
              data-reveal-stagger
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#c6ac8f]/20"
            >
              {aboutApproachItems.map((item, idx) => (
                <div
                  key={item.title}
                  data-reveal-item
                  className="p-6 sm:p-8 lg:p-10 border-r border-b border-[#c6ac8f]/20 bg-[#0a0908]/35 hover:bg-[#0a0908]/65 transition-colors duration-300"
                >
                  <span className="text-xs font-sans tracking-[0.22em] text-[#c6ac8f] block mb-5">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl text-[#eae0d5] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#eae0d5]/72">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* D. AREAS OF EXPERTISE */}
        <section className="bg-[#eae0d5] text-[#22333b] py-16 sm:py-24 lg:py-32 border-t border-[#22333b]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="mb-12 sm:mb-16">
              <SectionHeader
                eyebrow="Core Competencies"
                title="Areas of Expertise."
                description="Focused financial disciplines supporting regulatory readiness, operational control, and strategic clarity."
                theme="light"
              />
            </div>

            <div
              data-reveal-stagger
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            >
              {areasOfExpertise.map((area) => (
                <article
                  key={area.title}
                  data-reveal-item
                  className="border border-[#22333b]/20 bg-[#eae0d5] hover:border-[#0a0908] p-8 transition-colors duration-300"
                >
                  <div className="w-11 h-11 border border-[#5e503f]/40 text-[#5e503f] flex items-center justify-center mb-6">
                    <DynamicIcon
                      name={area.icon}
                      className="w-5 h-5"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="font-serif text-xl text-[#0a0908] mb-3">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#22333b]/80">
                    {area.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* REUSABLE PROFESSIONAL CREDENTIALS (EDITABLE PLACEHOLDERS) */}
        <CredentialsSection />

        {/* REUSABLE CLIENT TESTIMONIALS (EDITABLE PLACEHOLDERS) */}
        <TestimonialsSection />

        {/* E. ABOUT PAGE CTA */}
        <CTASection
          eyebrow="Direct Advisory"
          heading="Your Financial Matters Deserve Professional Attention."
          description="Reach out to discuss your accounting, taxation, audit, or corporate advisory needs with Muhammad Faiz Alam."
          primaryButton={{
            label: "Let's Discuss Your Requirements",
            to: '/contact',
          }}
          secondaryButton={null}
        />
      </div>
    </PageTransition>
  );
}
