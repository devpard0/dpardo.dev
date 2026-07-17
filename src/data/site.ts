export const site = {
  name: 'dpardo.dev',
  url: 'https://dpardo.dev',
  phone: '33 2892 7847',
  phoneTel: '+525512345678',
  whatsappNumber: '5213328927847',
  email: 'hola@dpardo.dev',
  city: 'Guadalajara, Jal',
  googleRating: '4.9',
  googleReviews: '87',
  ogImage: 'https://dpardo.dev/og-image.png',
};

export function waLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'FAQ', href: '#faq' },
];
