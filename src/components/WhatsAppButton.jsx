import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

export default function WhatsAppButton() {
  const [showNotice, setShowNotice] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Inquire on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center justify-center sm:justify-start gap-3 w-12 h-12 sm:w-auto sm:h-auto bg-[#22333b] text-[#eae0d5] border border-[#c6ac8f]/40 hover:border-[#c6ac8f] hover:bg-[#0a0908] sm:px-4 sm:py-3 transition-all duration-300 shadow-lg"
      >
        <MessageCircle className="w-5 h-5 text-[#c6ac8f]" strokeWidth={1.6} />
        <span className="hidden sm:inline text-xs uppercase tracking-[0.16em]">
          WhatsApp
        </span>
      </a>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {showNotice && (
        <div
          role="dialog"
          aria-label="WhatsApp Configuration Notice"
          className="w-[min(18rem,calc(100vw-2rem))] bg-[#0a0908] border border-[#c6ac8f]/35 p-4 text-xs text-[#eae0d5]/85 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="uppercase tracking-[0.18em] text-[#c6ac8f] font-medium">
              WhatsApp Inquiry
            </span>
            <button
              type="button"
              onClick={() => setShowNotice(false)}
              aria-label="Close notice"
              className="text-[#eae0d5]/60 hover:text-[#eae0d5] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="leading-relaxed text-[#eae0d5]/70 mb-3">
            WhatsApp number ({siteConfig.contact.whatsappPlaceholder}) is not yet
            configured in environment settings. You may reach out via the Contact
            page.
          </p>
          <Link
            to="/contact"
            onClick={() => setShowNotice(false)}
            className="editorial-link uppercase tracking-[0.16em] text-[#c6ac8f]"
          >
            Go to Contact Page
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        aria-label="WhatsApp Contact"
        className="flex items-center justify-center sm:justify-start gap-3 w-12 h-12 sm:w-auto sm:h-auto bg-[#22333b] text-[#eae0d5] border border-[#c6ac8f]/40 hover:border-[#c6ac8f] hover:bg-[#0a0908] sm:px-4 sm:py-3 transition-all duration-300 shadow-lg cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 text-[#c6ac8f]" strokeWidth={1.6} />
        <span className="hidden sm:inline text-xs uppercase tracking-[0.16em]">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
