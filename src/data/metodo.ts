export interface PhaseDetail {
  number: string;
  name: string;
  tagline: string;
  why: string;
  what: string;
  deliverables: string[];
  clientCommitment: string;
}

export const phaseDetails: PhaseDetail[] = [
  {
    number: '01',
    name: 'Descubrir',
    tagline: 'Entendemos tu negocio antes de escribir una línea de código.',
    why: 'El 80 % de los proyectos web fallan porque no se entendió el negocio antes de diseñar. Nosotros no arrancamos con "¿de qué color quieres tu sitio?". Arrancamos con: ¿cómo consigues clientes hoy? ¿cuál es tu ticket promedio? ¿qué pregunta te hacen antes de comprar?',
    what: 'En una semana hacemos el discovery completo: entrevista contigo, análisis de tu competencia, definición de objetivos, mapa del sitio y un wireframe funcional de tu página principal. Todo esto sin costo y sin compromiso.',
    deliverables: [
      'Wireframe de la página principal aprobado por ti',
      'Mapa del sitio completo',
      'Brief de copy con el tono y los mensajes clave',
      'Propuesta técnica y económica detallada',
      'Cronograma del proyecto',
    ],
    clientCommitment: 'Disponibilidad para 2 entrevistas de 30 min y responder dudas por WhatsApp en máximo 24 h.',
  },
  {
    number: '02',
    name: 'Diseñar',
    tagline: 'Tú apruebas antes de que toquemos código. Sin sorpresas.',
    why: 'El diseño es donde la mayoría de los proyectos se descarrilan. Por eso hacemos que apruebes cada pieza antes de programarla. No hay "te sorprende cuando esté listo".',
    what: 'Tomamos el wireframe y lo convertimos en diseño visual final: tipografía, colores, imágenes, copy. Te presentamos todo en Figma para que veas exactamente cómo se verá en desktop y en celular. Una vez que das el OK, pasamos a código.',
    deliverables: [
      'Diseño visual de todas las páginas en Figma',
      'Versiones desktop y mobile',
      'Copy final de todas las secciones',
      'Guía de estilo (colores, tipografía, tono)',
      'Integración de tu logo, fotos y marca',
    ],
    clientCommitment: 'Revisar y aprobar el diseño en máximo 48 h. Los cambios de esta etapa son gratuitos; cambios después de aprobar pueden cotizarse por separado.',
  },
  {
    number: '03',
    name: 'Construir',
    tagline: 'Desarrollo en vivo. Ves avance cada viernes, no al final.',
    why: 'Las agencias tradicionales desaparecen por semanas y te entregan algo que no pediste. Nosotros trabajamos en sprints semanales con entregas tangibles cada viernes. Si algo no te gusta, lo ajustamos antes de seguir.',
    what: 'Convertimos el diseño aprobado en un sitio web real, rápido y optimizado. Configuramos hosting, dominio, SSL, integraciones (WhatsApp, formularios, mapas) y te damos acceso a un entorno de previsualización para que veas el avance en tiempo real.',
    deliverables: [
      'Sitio web completamente funcional en entorno de prueba',
      'Integración de WhatsApp Business',
      'Formularios de contacto funcionando',
      'Google Analytics configurado',
      'Optimización de velocidad (Core Web Vitals)',
      'SEO on-page básico (títulos, descripciones, schema)',
    ],
    clientCommitment: 'Probar el sitio cada viernes y reportar bugs o cambios en máximo 24 h. Tú decides qué priorizar.',
  },
  {
    number: '04',
    name: 'Escalar',
    tagline: 'Lanzamiento, capacitación y plan de crecimiento.',
    why: 'Un sitio web no es un proyecto que termina, es una herramienta que empieza. El 90 % del valor está en lo que haces después del lanzamiento: cómo lo usas, cómo lo actualizas, cómo atraes tráfico.',
    what: 'Lanzamos tu sitio en producción, te capacitamos a ti y a tu equipo para administrarlo, y te dejamos un plan de mantenimiento opcional. También activamos herramientas de monitoreo para que sepamos si algo falla antes de que tú te des cuenta.',
    deliverables: [
      'Sitio web en producción con tu dominio real',
      'Capacitación de 1 h para ti y tu equipo',
      'Documentación básica (cómo agregar contenido, cómo ver estadísticas)',
      'Monitoreo de uptime y seguridad activado',
      'Plan de contenidos sugerido para los primeros 3 meses',
      'Propuesta de mantenimiento mensual (opcional, cancelable cuando quieras)',
    ],
    clientCommitment: 'Destinar 1 h para la capacitación y designar a una persona de tu equipo como responsable del sitio.',
  },
];

export interface MetodoPrinciple {
  title: string;
  description: string;
}

export const metodoPrinciples: MetodoPrinciple[] = [
  {
    title: 'Sin costo hasta que veas valor',
    description: 'La primera semana (Descubrir) no te cuesta nada. Si no te convence cómo trabajamos, te quedas con el wireframe y la propuesta. Cero riesgo.',
  },
  {
    title: 'Aprobación en cada paso',
    description: 'No avanzamos a la siguiente fase sin tu OK explícito. Tú ves el avance cada semana, no hasta el final.',
  },
  {
    title: 'Precio fijo, plazo fijo',
    description: 'El proyecto cerrado tiene precio fijo desde el día 1. Sin sorpresas de último minuto, sin "cambios de alcance" inflados.',
  },
  {
    title: 'Código tuyo desde el día 1',
    description: 'El código fuente se entrega en un repositorio a tu nombre. No quedas atado a nosotros. Si mañana quieres irte, te llevas tu sitio.',
  },
];

export const metodoFAQ = [
  {
    question: '¿Qué pasa si no termino de dar la info en la primera semana?',
    answer: 'El sprint 1 (Descubrir) está diseñado para avanzar con 2 entrevistas de 30 min y respuestas por WhatsApp. Si necesitas más tiempo, lo ajustamos sin costo. El cronograma se corre, no se cobra.',
  },
  {
    question: '¿Y si no me gusta el diseño?',
    answer: 'Por eso lo apruebas antes de programar. Si durante el sprint de diseño ves algo que no te gusta, lo ajustamos. Si después de aprobar el diseño quieres cambios grandes, se cotiza por separado y te decimos cuánto antes de hacerlo.',
  },
  {
    question: '¿Cuánto dura cada proyecto?',
    answer: 'El ciclo completo son 4 semanas: una por fase. Proyectos más complejos (tienda en línea, sistemas a medida) pueden requerir sprints adicionales, pero siempre con precio y plazo definidos antes de empezar.',
  },
  {
    question: '¿Qué tecnología usan?',
    answer: 'Usamos Astro + Tailwind CSS para sitios rápidos, optimizados y mantenibles. No usamos WordPress, Wix ni plantillas. Cada sitio se construye desde cero para tu negocio. El resultado: sitios que cargan en menos de 2 segundos y tienen perfecto puntaje en Lighthouse.',
  },
  {
    question: '¿Puedo contratar solo una fase?',
    answer: 'Sí. Si solo quieres el diseño (fase 2) o solo el desarrollo (fase 3), podemos separarlo. Pero el método está diseñado como un sistema completo porque cada fase depende de la anterior. Si separas, pierdes garantía de resultado.',
  },
  {
    question: '¿Dan servicio post-venta?',
    answer: 'Sí. Después del lanzamiento tienes 15 días de cortesía para reportar cualquier bug o ajuste menor. Después de eso, puedes contratar el mantenimiento mensual o contratar cambios por hora. Nunca te dejamos colgado.',
  },
];
