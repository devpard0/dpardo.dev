export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQBlock {
  category: string;
  items: FAQItem[];
}

export const faqBlocks: FAQBlock[] = [
  {
    category: 'DINERO',
    items: [
      {
        question: '¿Puedo deducir el sitio en mi ISR?',
        answer: 'Sí. Emitimos CFDI 4.0 a nombre de tu negocio o persona física con actividad empresarial. Lo presentas en tu declaración anual como gasto deducible. Si tu contador tiene dudas, lo platicamos con él.',
      },
      {
        question: '¿Puedo pagar a meses sin intereses?',
        answer: 'Sí, con tarjeta de crédito a 3, 6 o 12 MSI. También aceptamos transferencia SPEI y depósito en banca. El precio es el mismo en todos los casos: no te cobramos extra por MSI.',
      },
      {
        question: '¿El precio incluye IVA?',
        answer: 'Sí. Todos los precios publicados son finales con IVA incluido. Lo que ves es lo que pagas.',
      },
      {
        question: '¿Qué pasa si no entregan en el plazo?',
        answer: 'Te devolvemos el 20 % del valor del proyecto. Está en el contrato, no es una promesa de marketing. El plazo se cuenta desde el kickoff, no desde el primer contacto.',
      },
      {
        question: '¿Por qué publican precios si otras agencias no?',
        answer: 'Porque tu tiempo vale. Saber si puedes pagar antes de hablar con un vendedor es respeto. Las agencias que esconden precios lo hacen para subirte el ticket en la llamada. Nosotros no.',
      },
    ],
  },
  {
    category: 'CONFIANZA',
    items: [
      {
        question: '¿Y si me roban el código?',
        answer: 'No puede pasar. Te entregamos el código fuente al final del proyecto, en un repositorio a tu nombre. Si mañana dejamos de existir, tu sitio sigue funcionando y otro equipo puede tomarlo.',
      },
      {
        question: '¿Cómo sé que no van a desaparecer tras el pago?',
        answer: 'Contrato mes a mes para mantenimiento, sin anualidad. Si no respondemos, cancelas. No tenemos incentivo a desaparecer: nuestro negocio depende de que sigas con nosotros por gusto, no por obligación.',
      },
      {
        question: '¿Me entregan el código fuente?',
        answer: 'Sí, siempre. En un repo de GitHub o GitLab a tu nombre, con documentación y un README que explica cómo levantar el proyecto. No es un favor, es parte del entrega.',
      },
      {
        question: '¿Hay contrato mes a mes o anualidad?',
        answer: 'Mes a mes para mantenimiento (Plan Cuidado y Plan Crecer). Proyecto cerrado se paga por hitos: 30 % al inicio, 40 % al diseño aprobado, 30 % al lanzamiento. Cero anualidades.',
      },
    ],
  },
  {
    category: 'TÉCNICO',
    items: [
      {
        question: '¿Mi web va a facturar CFDI automáticamente?',
        answer: 'Sí, si contratas ese módulo. Tu tienda emite CFDI por cada venta al cliente final y lo manda al SAT sin que tú toques el portal. Tú solo descargas tu reporte mensual para tu contador.',
      },
      {
        question: '¿Puedo recibir pedidos por WhatsApp?',
        answer: 'Sí. Integramos WhatsApp Business para que los clientes te escriban y el sistema tome el pedido, lo guarde y te lo mande. Si no puedes responder en el momento, un asistente con IA responde por ti con tu tarifa y tus tiempos.',
      },
      {
        question: '¿Necesito saber de tecnología para administrarla?',
        answer: 'No. Te damos una capacitación de 1 hora y un panel simple. Si sabes usar WhatsApp, sabes usar tu sitio. Para cambios mayores, está el Plan Cuidado.',
      },
    ],
  },
];

export const faqJsonLd = faqBlocks.flatMap(block =>
  block.items.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  }))
);
