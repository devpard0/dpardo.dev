export const site = {
  name: 'dpardo.dev',
  url: 'https://dpardo.dev',
  phone: '55 1234 5678',
  phoneTel: '+525512345678',
  whatsappNumber: '5215512345678',
  email: 'hola@dpardo.dev',
  city: 'Ciudad de México',
  rfc: 'XXX010101XXX',
  satRegistro: 'XXXXX',
  pacPartner: 'Folio',
  googleRating: '4.9',
  googleReviews: '87',
  ogImage: 'https://dpardo.dev/og-image.png',
};

export function waLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Precios', href: '#servicios' },
  { label: 'FAQ', href: '#faq' },
];
