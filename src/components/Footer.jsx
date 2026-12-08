import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Globe,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { initScrollReveals } from '../animations/animationUtils';
import LegalModal from './LegalModal';

export default function Footer() {
  const footerRef = useRef(null);
  const [legalDoc, setLegalDoc] = useState(null);

  useEffect(() => {
    const ctx = initScrollReveals(footerRef.current);
    return () => ctx.revert();
  }, []);

  const whatsappUrl = buildWhatsAppUrl();

  const socialItems = [
    {
      label: 'LinkedIn',
      href: siteConfig.social.linkedin,
      icon: Linkedin,
    },
    {
      label: 'Facebook',
      href: siteConfig.social.facebook,
      icon: Facebook,
    },
    {
      label: 'Website / X',
      href: siteConfig.social.x,
      icon: Globe,
    },
  ];

  return (
    <>
      <footer
        ref={footerRef}
        className="bg-[#0a0908] text-[#eae0d5] border-t border-[#c6ac8f]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-20 sm:pb-12">
          <div
            data-reveal-stagger
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 pb-12 sm:pb-16 border-b border-[#c6ac8f]/15"
          >
            {/* Column 1: Brand */}
            <div data-reveal-item className="lg:col-span-4 space-y-5">
              <div>
                <p className="font-serif text-xl tracking-[0.12em] text-[#eae0d5]">
                  {siteConfig.brand.uppercaseName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#c6ac8f] mt-1">
                  {siteConfig.brand.title}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[#eae0d5]/70 max-w-sm">
                {siteConfig.brand.tagline}
              </p>

              {/* Social & WhatsApp links */}
              <div className="flex items-center gap-3 pt-2">
                {socialItems.map(({ label, href, icon: Icon }) =>
                  href ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 border border-[#c6ac8f]/25 flex items-center justify-center text-[#eae0d5]/75 hover:border-[#c6ac8f] hover:text-[#c6ac8f] transition-colors"
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </a>
                  ) : (
                    <span
                      key={label}
                      title={`${label} link can be configured in .env`}
                      aria-label={`${label} (configurable)`}
                      className="w-10 h-10 border border-[#c6ac8f]/15 flex items-center justify-center text-[#eae0d5]/40"
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                  )
                )}
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-10 h-10 border border-[#c6ac8f]/25 flex items-center justify-center text-[#eae0d5]/75 hover:border-[#c6ac8f] hover:text-[#c6ac8f] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    aria-label="Contact via WhatsApp"
                    title="Configure VITE_WHATSAPP_NUMBER to enable direct WhatsApp link"
                    className="w-10 h-10 border border-[#c6ac8f]/25 flex items-center justify-center text-[#eae0d5]/65 hover:border-[#c6ac8f] hover:text-[#c6ac8f] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                )}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div data-reveal-item className="lg:col-span-2 space-y-4">
              <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-[#c6ac8f]">
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm text-[#eae0d5]/75">
                <li>
                  <Link to="/" className="hover:text-[#c6ac8f] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="hover:text-[#c6ac8f] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="hover:text-[#c6ac8f] transition-colors"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-[#c6ac8f] transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Our Services */}
            <div data-reveal-item className="lg:col-span-3 space-y-4">
              <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-[#c6ac8f]">
                Our Services
              </h3>
              <ul className="space-y-3 text-sm text-[#eae0d5]/75">
                <li>
                  <Link
                    to="/services#accounting-bookkeeping"
                    className="hover:text-[#c6ac8f] transition-colors"
                  >
                    Accounting
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#taxation-pakistan"
                    className="hover:text-[#c6ac8f] transition-colors"
                  >
                    Taxation
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#audit-assurance"
                    className="hover:text-[#c6ac8f] transition-colors"
                  >
                    Audit &amp; Assurance
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#corporate-business-services"
                    className="hover:text-[#c6ac8f] transition-colors"
                  >
                    Corporate Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#financial-advisory"
                    className="hover:text-[#c6ac8f] transition-colors"
                  >
                    Financial Advisory
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Information */}
            <div data-reveal-item className="lg:col-span-3 space-y-4">
              <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-[#c6ac8f]">
                Contact Information
              </h3>
              <ul className="space-y-3.5 text-sm text-[#eae0d5]/75">
                <li className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#c6ac8f] mt-0.5 shrink-0"
                    strokeWidth={1.5}
                  />
                  {siteConfig.contact.email ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="hover:text-[#c6ac8f] transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    <span className="text-[#eae0d5]/60">
                      {siteConfig.contact.emailPlaceholder}
                    </span>
                  )}
                </li>
                <li className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#c6ac8f] mt-0.5 shrink-0"
                    strokeWidth={1.5}
                  />
                  {siteConfig.contact.phone ? (
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="hover:text-[#c6ac8f] transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  ) : (
                    <span className="text-[#eae0d5]/60">
                      {siteConfig.contact.phonePlaceholder}
                    </span>
                  )}
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#c6ac8f] mt-0.5 shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>{siteConfig.brand.location}</span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="editorial-link text-xs uppercase tracking-[0.18em] text-[#c6ac8f]"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#eae0d5]/55">
            <p>
              &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All
              Rights Reserved.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-[#c6ac8f] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="hover:text-[#c6ac8f] transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  );
}
