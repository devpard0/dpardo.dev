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
      {
        question: '¿El mantenimiento es obligatorio?',
        answer: 'No. El mantenimiento mensual es opcional y cancelable cuando quieras. Lo recomendamos para mantener tu sitio seguro, actualizado y con soporte, pero tú decides.',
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
        answer: 'Mes a mes para mantenimiento. Proyecto cerrado se paga por hitos: 30 % al inicio, 40 % al diseño aprobado, 30 % al lanzamiento. Cero anualidades.',
      },
    ],
  },
  {
    category: 'TÉCNICO',
    items: [
      {
        question: '¿Puedo recibir pedidos y citas por WhatsApp?',
        answer: 'Sí. Integramos WhatsApp Business para que los clientes te escriban y el sistema tome el pedido o la cita, lo guarde y te lo mande. Si no puedes responder en el momento, un asistente responde por ti con tu información.',
      },
      {
        question: '¿Necesito saber de tecnología para administrarlo?',
        answer: 'No. Te damos una capacitación de 1 hora y un panel simple. Si sabes usar WhatsApp, sabes usar tu sitio. Para cambios mayores, está el mantenimiento mensual.',
      },
      {
        question: '¿Quién se encarga del hosting y el dominio?',
        answer: 'Nosotros. Administramos el servidor, la seguridad, los respaldos y la renovación del dominio. Tú no tocas nada del lado técnico a menos que quieras.',
      },
      {
        question: '¿Mi sitio va a verse bien en celular?',
        answer: 'Sí, siempre. Todos los planes incluyen diseño responsive: tu sitio se verá perfecto desde cualquier dispositivo, celular, tablet o computadora.',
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
