import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTASection({
  eyebrow = 'Begin a Conversation',
  heading = "Let's Build Your Financial Confidence.",
  description = 'Whether you are an individual, entrepreneur, startup, or established business, get professional financial guidance tailored to your requirements.',
  primaryButton = { label: 'Schedule a Consultation', to: '/contact' },
  secondaryButton = { label: 'Contact Us', to: '/contact' },
}) {
  return (
    <section className="relative bg-[#0a0908] text-[#eae0d5] border-t border-[#c6ac8f]/20 overflow-hidden surface-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-28">
        <div
          data-reveal="up"
          className="border border-[#c6ac8f]/25 bg-[#22333b]/35 p-7 sm:p-12 lg:p-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
              <span className="h-[1px] w-8 bg-[#c6ac8f]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#c6ac8f]">
                {eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-5xl text-[#eae0d5] leading-[1.14] sm:leading-[1.12] mb-4 sm:mb-5">
              {heading}
            </h2>

            {description && (
              <p className="text-sm sm:text-base leading-relaxed text-[#eae0d5]/75 max-w-xl">
                {description}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 shrink-0 w-full lg:w-auto">
            {primaryButton && (
              <Link
                to={primaryButton.to}
                className="btn-primary-light inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-4 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium"
              >
                <span>{primaryButton.label}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            )}
            {secondaryButton && (
              <Link
                to={secondaryButton.to}
                className="btn-outline-light inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-4 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium"
              >
                <span>{secondaryButton.label}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
