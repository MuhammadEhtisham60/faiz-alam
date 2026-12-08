import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  User,
  Briefcase,
  Send,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';
import { initScrollReveals } from '../animations/animationUtils';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { serviceCategories } from '../data/servicesData';

const serviceOptions = [
  'General Consultation',
  ...serviceCategories.map((c) => c.title),
];

const initialFormState = {
  fullName: '',
  email: '',
  phone: '',
  service: 'General Consultation',
  subject: '',
  message: '',
};

export default function Contact() {
  const pageRef = useRef(null);
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | unconfigured | error
  const [feedbackMessage, setFeedbackMessage] = useState('');

  useEffect(() => {
    const ctx = initScrollReveals(pageRef.current);
    return () => ctx.revert();
  }, []);

  // Pre-select service when arriving from a Services category inquiry button
  useEffect(() => {
    const requestedService = searchParams.get('service');
    if (requestedService && serviceOptions.includes(requestedService)) {
      setFormData((prev) => ({
        ...prev,
        service: requestedService,
        subject: prev.subject || `Inquiry: ${requestedService}`,
      }));
    }
  }, [searchParams]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please provide a brief subject for your inquiry.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      nextErrors.message =
        'Please share at least a brief overview of your requirements (minimum 15 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    const endpoint = siteConfig.contact.formEndpoint.trim();

    // Do NOT falsely claim a successful submission if no backend/email endpoint is configured.
    if (!endpoint) {
      setStatus('unconfigured');
      setFeedbackMessage(
        'This inquiry form is ready for submission but has not yet been connected to an email or backend endpoint (VITE_CONTACT_FORM_ENDPOINT). Your message was not transmitted.'
      );
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('success');
      setFeedbackMessage(
        'Thank you. Your inquiry has been received and will be reviewed promptly.'
      );
      setFormData(initialFormState);
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'We could not deliver your inquiry at this moment. Please try again shortly or reach out using the direct contact details provided.'
      );
    }
  };

  const whatsappUrl = buildWhatsAppUrl();

  const contactDetails = [
    {
      icon: User,
      label: 'Name',
      value: siteConfig.brand.name,
      href: null,
    },
    {
      icon: Briefcase,
      label: 'Professional Title',
      value: siteConfig.brand.title,
      href: null,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: siteConfig.brand.location,
      href: null,
    },
    {
      icon: Mail,
      label: 'Email',
      value: siteConfig.contact.email || siteConfig.contact.emailPlaceholder,
      href: siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : null,
      isPlaceholder: !siteConfig.contact.email,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: siteConfig.contact.phone || siteConfig.contact.phonePlaceholder,
      href: siteConfig.contact.phone ? `tel:${siteConfig.contact.phone}` : null,
      isPlaceholder: !siteConfig.contact.phone,
    },
    {
      icon: MapPin,
      label: 'Office Address',
      value:
        siteConfig.contact.officeAddress ||
        siteConfig.contact.officeAddressPlaceholder,
      href: null,
      isPlaceholder: !siteConfig.contact.officeAddress,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value:
        siteConfig.contact.whatsappNumber ||
        siteConfig.contact.whatsappPlaceholder,
      href: whatsappUrl,
      isPlaceholder: !siteConfig.contact.whatsappNumber,
    },
  ];

  return (
    <PageTransition>
      <SEO
        title="Contact Us | Muhammad Faiz Alam — Chartered Accountant Pakistan"
        description="Get in touch with Muhammad Faiz Alam, Chartered Accountant in Pakistan, for accounting, taxation, audit, corporate compliance, and financial advisory consultations."
      />

      <div ref={pageRef}>
        {/* CONTACT HERO */}
        <section className="bg-[#0a0908] text-[#eae0d5] pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-48 lg:pb-24 border-b border-[#c6ac8f]/20 surface-grain">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div data-reveal="up" className="max-w-3xl">
              <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
                <span className="h-[1px] w-8 sm:w-10 bg-[#c6ac8f]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#c6ac8f]">
                  Consultation &amp; Inquiries
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] text-[#eae0d5] mb-5 sm:mb-6">
                Let&apos;s Talk About Your Financial Goals.
              </h1>
              <p className="text-sm sm:text-base md:text-lg leading-relaxed text-[#eae0d5]/78 font-light">
                Have a question or need professional accounting, taxation, audit,
                or financial advisory assistance? Get in touch.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT DETAILS + FORM */}
        <section className="bg-[#eae0d5] text-[#22333b] py-14 sm:py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-start">
              {/* Left Column: Practice Contact Information */}
              <aside
                data-reveal="up"
                className="lg:col-span-5 bg-[#0a0908] text-[#eae0d5] border border-[#c6ac8f]/25 p-6 sm:p-8 lg:p-10"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-[#c6ac8f] block mb-3">
                  Direct Practice Details
                </span>
                <h2 className="font-serif text-3xl text-[#eae0d5] mb-8">
                  Contact Information
                </h2>

                <ul className="divide-y divide-[#c6ac8f]/15">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.label}
                        className="py-4 flex items-start gap-4"
                      >
                        <div className="w-9 h-9 shrink-0 border border-[#c6ac8f]/30 flex items-center justify-center text-[#c6ac8f]">
                          <Icon className="w-4 h-4" strokeWidth={1.5} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-[0.2em] text-[#c6ac8f]/85">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              target={
                                item.href.startsWith('http') ? '_blank' : undefined
                              }
                              rel={
                                item.href.startsWith('http')
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              className="text-sm text-[#eae0d5] hover:text-[#c6ac8f] transition-colors break-words mt-0.5 block"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p
                              className={`text-sm mt-0.5 break-words ${
                                item.isPlaceholder
                                  ? 'text-[#eae0d5]/60 italic'
                                  : 'text-[#eae0d5]'
                              }`}
                            >
                              {item.value}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {whatsappUrl && (
                  <div className="mt-8 pt-6 border-t border-[#c6ac8f]/20">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-light w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                )}
              </aside>

              {/* Right Column: Inquiry Form */}
              <div
                data-reveal="up"
                className="lg:col-span-7 border border-[#22333b]/20 bg-[#eae0d5] p-6 sm:p-10 lg:p-12"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-[#5e503f] block mb-2">
                  Send an Inquiry
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#0a0908] mb-3">
                  Request a Professional Consultation
                </h2>
                <p className="text-sm text-[#22333b]/75 mb-7 sm:mb-8">
                  Complete the form below with an overview of your financial,
                  taxation, audit, or corporate advisory requirements.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs uppercase tracking-[0.18em] text-[#22333b] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full min-h-[48px] bg-transparent border border-[#22333b]/30 focus:border-[#0a0908] px-4 py-3 text-base sm:text-sm text-[#0a0908] placeholder:text-[#22333b]/45 outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#5e503f]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs uppercase tracking-[0.18em] text-[#22333b] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full min-h-[48px] bg-transparent border border-[#22333b]/30 focus:border-[#0a0908] px-4 py-3 text-base sm:text-sm text-[#0a0908] placeholder:text-[#22333b]/45 outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#5e503f]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs uppercase tracking-[0.18em] text-[#22333b] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+92 3XX XXXXXXX"
                        className="w-full min-h-[48px] bg-transparent border border-[#22333b]/30 focus:border-[#0a0908] px-4 py-3 text-base sm:text-sm text-[#0a0908] placeholder:text-[#22333b]/45 outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#5e503f]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Service Required */}
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs uppercase tracking-[0.18em] text-[#22333b] mb-2"
                      >
                        Service Required
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full min-h-[48px] bg-[#eae0d5] border border-[#22333b]/30 focus:border-[#0a0908] px-4 py-3 text-base sm:text-sm text-[#0a0908] outline-none transition-colors"
                      >
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs uppercase tracking-[0.18em] text-[#22333b] mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Brief summary of your inquiry"
                      className="w-full min-h-[48px] bg-transparent border border-[#22333b]/30 focus:border-[#0a0908] px-4 py-3 text-base sm:text-sm text-[#0a0908] placeholder:text-[#22333b]/45 outline-none transition-colors"
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-[#5e503f]">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs uppercase tracking-[0.18em] text-[#22333b] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please describe your accounting, taxation, audit, or advisory requirements..."
                      className="w-full bg-transparent border border-[#22333b]/30 focus:border-[#0a0908] px-4 py-3 text-base sm:text-sm text-[#0a0908] placeholder:text-[#22333b]/45 outline-none transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#5e503f]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Honest Submission Feedback */}
                  {status === 'success' && (
                    <div
                      role="status"
                      className="border border-[#22333b] bg-[#22333b] text-[#eae0d5] p-4 flex items-start gap-3 text-sm"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#c6ac8f] shrink-0 mt-0.5" />
                      <p>{feedbackMessage}</p>
                    </div>
                  )}

                  {(status === 'unconfigured' || status === 'error') && (
                    <div
                      role="alert"
                      className="border border-[#5e503f] bg-[#5e503f]/10 text-[#0a0908] p-4 flex items-start gap-3 text-sm"
                    >
                      <AlertCircle className="w-5 h-5 text-[#5e503f] shrink-0 mt-0.5" />
                      <p>{feedbackMessage}</p>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary-dark w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 min-h-[48px] text-xs uppercase tracking-[0.18em] font-medium disabled:opacity-60 cursor-pointer"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-[#22333b]/65">
                      Please avoid sharing sensitive passwords or confidential
                      attachments prior to onboarding.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* OFFICE LOCATION / GOOGLE MAP PLACEHOLDER */}
        <section className="bg-[#0a0908] text-[#eae0d5] py-16 sm:py-20 lg:py-24 border-t border-[#c6ac8f]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
              <div>
                <div className="inline-flex items-center gap-3 mb-3">
                  <span className="h-[1px] w-8 bg-[#c6ac8f]" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-[0.24em] text-[#c6ac8f]">
                    Office Location
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#eae0d5]">
                  Practice Location — Pakistan
                </h2>
              </div>
              <p className="text-sm text-[#eae0d5]/65">
                {siteConfig.contact.officeAddress ||
                  siteConfig.contact.officeAddressPlaceholder}
              </p>
            </div>

            {siteConfig.contact.googleMapsEmbedUrl ? (
              <div className="border border-[#c6ac8f]/25 overflow-hidden h-[280px] sm:h-[360px] lg:h-[440px]">
                <iframe
                  title="Muhammad Faiz Alam Office Location Map"
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(30%) contrast(1.05)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div
                data-reveal="up"
                className="relative border border-[#c6ac8f]/25 bg-[#22333b]/25 h-[280px] sm:h-[340px] lg:h-[400px] flex flex-col items-center justify-center text-center p-6 sm:p-8 surface-grain"
              >
                <div className="w-14 h-14 border border-[#c6ac8f]/45 flex items-center justify-center text-[#c6ac8f] mb-6">
                  <MapPin className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl text-[#eae0d5] mb-2">
                  Office Map Placeholder
                </h3>
                <p className="text-sm text-[#eae0d5]/70 max-w-md leading-relaxed">
                  Add your verified office address and Google Maps embed URL via{' '}
                  <code className="text-[#c6ac8f] text-xs">
                    VITE_GOOGLE_MAPS_EMBED_URL
                  </code>{' '}
                  to display an interactive location map for clients in Pakistan.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
