/**
 * Centralized Practice Configuration
 * Replace values via .env variables or directly in this file.
 * No personal credentials, contact numbers, or addresses are invented.
 */

export const siteConfig = {
  brand: {
    name: 'Muhammad Faiz Alam',
    uppercaseName: 'MUHAMMAD FAIZ ALAM',
    title: 'Chartered Accountant',
    subtitle: 'Chartered Accountant | Tax & Financial Consultant',
    location: 'Pakistan',
    tagline: 'Professional accounting, taxation, and financial advisory solutions.',
    copyrightYear: 2026,
  },

  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || '',
    emailPlaceholder: '[Add Professional Email]',
    phone: import.meta.env.VITE_CONTACT_PHONE || '',
    phonePlaceholder: '[Add Contact Number]',
    officeAddress: import.meta.env.VITE_OFFICE_ADDRESS || '',
    officeAddressPlaceholder: '[Add Office Address]',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
    whatsappPlaceholder: '[Add WhatsApp Number]',
    whatsappDefaultMessage:
      'Assalam-o-Alaikum Mr. Muhammad Faiz Alam, I would like to inquire about your Chartered Accountancy and financial advisory services.',
    formEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
    googleMapsEmbedUrl: import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '',
  },

  social: {
    linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
    x: import.meta.env.VITE_X_URL || '',
    facebook: import.meta.env.VITE_FACEBOOK_URL || '',
  },

  assets: {
    // Easily replace the demo portrait by swapping /public/images/faiz-alam-profile.jpg
    profilePortrait: '/images/faiz-alam-profile.jpg',
    aboutHero: '/images/about-hero.jpg',
    heroSlides: [
      '/images/hero-slide-1.jpg',
      '/images/hero-slide-2.jpg',
      '/images/hero-slide-3.jpg',
    ],
  },
};

export function buildWhatsAppUrl(customMessage) {
  const digits = (siteConfig.contact.whatsappNumber || '').replace(/[^\d]/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${digits}?text=${text}`;
}
