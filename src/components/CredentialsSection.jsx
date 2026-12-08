import SectionHeader from './SectionHeader';
import { credentialPlaceholders } from '../data/servicesData';

export default function CredentialsSection() {
  return (
    <section className="bg-[#0a0908] text-[#eae0d5] py-16 sm:py-24 lg:py-28 border-t border-[#c6ac8f]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14">
          <SectionHeader
            eyebrow="Professional Credentials"
            title="Verified Standing & Practice Information."
            description="Structured credential fields ready to display verified professional memberships, registration numbers, and practice authorizations."
            theme="dark"
          />
          <p className="text-xs uppercase tracking-[0.18em] text-[#c6ac8f]/75 max-w-xs lg:text-right">
            Editable Practice Placeholders — Update with verified registration details
          </p>
        </div>

        <div
          data-reveal-stagger
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#c6ac8f]/20"
        >
          {credentialPlaceholders.map((cred) => (
            <div
              key={cred.label}
              data-reveal-item
              className="p-8 border-r border-b border-[#c6ac8f]/20 bg-[#22333b]/15 flex flex-col justify-between min-h-[180px]"
            >
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#c6ac8f]">
                {cred.label}
              </span>
              <div className="mt-6">
                <p className="font-serif text-xl text-[#eae0d5] leading-snug">
                  {cred.value}
                </p>
                <p className="mt-2 text-xs text-[#eae0d5]/55">{cred.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
