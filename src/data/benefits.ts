export interface Benefit {
  iconName: string;
  title: string;
  description: string;
}

export const benefits: Benefit[] = [
  {
    iconName: 'star',
    title: 'Inspiras confianza',
    description: 'Un sitio profesional hace que tus clientes confíen en ti desde el primer clic y se decidan a contactarte.',
  },
  {
    iconName: 'search',
    title: 'Apareces en Google',
    description: 'Dejamos tu sitio listo para que Google pueda encontrarlo. Que tus clientes te busquen y te hallen.',
  },
  {
    iconName: 'monitor',
    title: 'Te ven desde cualquier dispositivo',
    description: 'Tu sitio se verá perfecto en celular, tablet y computadora. Donde esté tu cliente, ahí estás tú.',
  },
  {
    iconName: 'zap',
    title: 'Cargas en segundos',
    description: 'Sitios rápidos que no hacen esperar a tus clientes. Nadie se queda en una página que no carga.',
  },
  {
    iconName: 'chat-bubble',
    title: 'Más clientes te contactan',
    description: 'Formulario y WhatsApp para que te escriban fácil. Conviertes visitas en contactos sin fricción.',
  },
  {
    iconName: 'rocket',
    title: 'Tu sitio crece contigo',
    description: 'Empezamos con lo que necesitas hoy y escalamos cuando tu negocio lo pida. De tu primera página a un sistema a medida.',
  },
];

export interface WhyMePoint {
  iconName: string;
  title: string;
  description: string;
}

export const whyMePoints: WhyMePoint[] = [
  {
    iconName: 'users',
    title: 'Atención directa',
    description: 'Hablas con la persona que diseña y desarrolla tu sitio, no con un vendedor ni un bot.',
  },
  {
    iconName: 'palette',
    title: 'Nada de plantillas recicladas',
    description: 'Tu sitio se diseña a medida para tu negocio. No se parece al de otros cien.',
  },
  {
    iconName: 'zap',
    title: 'Sitios rápidos',
    description: 'Páginas que cargan en segundos. Tus clientes no se van antes de verlas.',
  },
  {
    iconName: 'server',
    title: 'Yo administro hosting, dominio y seguridad',
    description: 'Tú no te preocupas por el lado técnico. Yo me encargo del servidor, los respaldos y la seguridad.',
  },
  {
    iconName: 'heart',
    title: 'Soporte cercano',
    description: 'Respuesta por WhatsApp, no formularios ni "te contactamos en 24 horas".',
  },
  {
    iconName: 'rocket',
    title: 'Soluciones pensadas para hacer crecer tu negocio',
    description: 'Cada plan es un paso en el crecimiento de tu negocio. Avanzas cuando estás listo, no cuando te lo imponen.',
  },
];
