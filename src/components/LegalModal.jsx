import { useEffect } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function LegalModal({ activeDoc, onClose }) {
  useEffect(() => {
    if (!activeDoc) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const isPrivacy = activeDoc === 'privacy';

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#0a0908]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[82vh] overflow-y-auto bg-[#0a0908] border border-[#c6ac8f]/35 text-[#eae0d5] p-8 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#c6ac8f]/20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#c6ac8f] mb-1">
              {siteConfig.brand.name} — {siteConfig.brand.title}
            </p>
            <h2 id="legal-modal-title" className="font-serif text-2xl sm:text-3xl">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 border border-[#c6ac8f]/30 flex items-center justify-center text-[#eae0d5]/75 hover:border-[#c6ac8f] hover:text-[#c6ac8f] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#eae0d5]/80">
          {isPrivacy ? (
            <>
              <p>
                This website is maintained for the professional practice of{' '}
                {siteConfig.brand.name}, Chartered Accountant, Pakistan. Any
                information voluntarily submitted through inquiry forms or direct
                correspondence is used solely to evaluate and respond to your
                professional inquiry.
              </p>
              <p>
                Personal and financial details shared during consultations are
                treated with strict professional confidentiality and are not sold
                or shared with unauthorized third parties.
              </p>
              <p>
                Visitors should avoid transmitting highly sensitive financial
                documents, passwords, or statutory credentials through unencrypted
                web forms prior to formal engagement onboarding.
              </p>
            </>
          ) : (
            <>
              <p>
                The information presented on this website is intended for general
                informational purposes only and does not constitute formal
                accounting, tax, audit, or legal advice, nor does it establish a
                client-practitioner relationship.
              </p>
              <p>
                All services listed on this website are subject to formal
                engagement terms, professional independence checks, the
                practitioner’s actual qualifications, authorization, experience,
                and applicable Pakistani regulatory requirements.
              </p>
              <p>
                Copyright &copy; {siteConfig.brand.copyrightYear}{' '}
                {siteConfig.brand.name}. All Rights Reserved.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
