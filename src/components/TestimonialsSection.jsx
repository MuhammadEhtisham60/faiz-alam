import { Quote } from 'lucide-react';
import SectionHeader from './SectionHeader';

const placeholderSlots = [
  {
    id: 'slot-1',
    label: 'Client Endorsement Slot 01',
    prompt:
      '[Add verified client testimonial regarding taxation, accounting, or advisory engagement — only with client permission.]',
    attribution: '[Client Name / Designation — Optional]',
    organization: '[Organization / Industry — Pakistan]',
  },
  {
    id: 'slot-2',
    label: 'Client Endorsement Slot 02',
    prompt:
      '[Add verified client feedback highlighting responsiveness, accuracy, and regulatory clarity.]',
    attribution: '[Client Name / Designation — Optional]',
    organization: '[Organization / Industry — Pakistan]',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#22333b] text-[#eae0d5] py-16 sm:py-24 lg:py-28 border-t border-[#c6ac8f]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14">
          <SectionHeader
            eyebrow="Client Perspectives"
            title="Verified Client Feedback."
            description="Reserved for authentic, client-approved endorsements. No synthetic reviews or unverified client names are displayed."
            theme="dark"
          />
        </div>

        <div
          data-reveal-stagger
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {placeholderSlots.map((slot) => (
            <figure
              key={slot.id}
              data-reveal-item
              className="border border-[#c6ac8f]/25 bg-[#0a0908]/45 p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <Quote
                    className="w-6 h-6 text-[#c6ac8f]/70"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#c6ac8f]/70">
                    {slot.label}
                  </span>
                </div>
                <blockquote className="font-serif text-lg sm:text-xl leading-relaxed text-[#eae0d5]/80 italic">
                  {slot.prompt}
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-6 border-t border-[#c6ac8f]/15">
                <p className="text-sm font-medium text-[#eae0d5]">
                  {slot.attribution}
                </p>
                <p className="text-xs text-[#c6ac8f]/75 mt-1">
                  {slot.organization}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
