export interface ComparisonRow {
  typical: string;
  us: string;
}

export const comparisonRows: ComparisonRow[] = [
  { typical: 'No te entrega el código', us: 'Te entregamos el código al final' },
  { typical: 'Te amarra a retainer anual', us: 'Contrato mes a mes' },
  { typical: 'No sabe qué es un CFDI', us: 'Facturación 4.0 lista y deducible' },
  { typical: 'Cobran por "descubrir" tu proyecto', us: 'Primera semana sin costo' },
  { typical: 'No responde tras el pago', us: 'WhatsApp con respuesta en menos de 15 min' },
  { typical: 'Junior disfrazado de senior', us: 'Equipo senior, sin bait-and-switch' },
  { typical: 'Esconde los precios', us: 'Precios públicos en MXN' },
  { typical: 'Sitio que parece de 2010', us: 'Diseño moderno, sin plantilla' },
];

export interface ProcessPhase {
  number: string;
  name: string;
  description: string;
}

export const processPhases: ProcessPhase[] = [
  { number: '01', name: 'Descubrir', description: 'Entendemos tu negocio, tus clientes y tus números. No tu "transformación digital". Tu cobranza, tu ticket promedio, tu margen.' },
  { number: '02', name: 'Diseñar', description: 'Wireframes, copy y diseño visual. Tú apruebas antes de que toquemos código.' },
  { number: '03', name: 'Construir', description: 'Desarrollo, integraciones, CFDI y WhatsApp. Tú ves el avance cada semana, no al final.' },
  { number: '04', name: 'Escalar', description: 'Lanzamiento, capacitación de tu equipo y plan de mantenimiento. Tu sitio no se queda huérfano.' },
];

export interface TimelineNode {
  label: string;
  title: string;
  description: string;
}

export const timelineNodes: TimelineNode[] = [
  { label: 'S0', title: 'Sin costo', description: 'Discovery + wireframe + propuesta técnica. Cero MXN. Si firmas, esto se descuenta del sprint 1. Si no firmas, te quedas con el wireframe.' },
  { label: 'S1', title: 'Kickoff', description: 'Diseño visual final + setup de CFDI + WhatsApp Business. Empiezas a ver tu proyecto real.' },
  { label: 'S2–3', title: 'Build', description: 'Desarrollo, integraciones y pruebas contigo. No te entregamos todo al final: ves avance cada viernes.' },
  { label: 'S4', title: 'Launch', description: 'Despliegue, capacitación de 1 hora y CFDI del primer mes. Ese día tu PyME está en internet.' },
  { label: '+', title: 'Plan Cuidado', description: 'Mantenimiento mensual: hosting, 2 horas de cambios, monitoreo y soporte por WhatsApp. Opcional, cancelas cuando quieras.' },
];

export const riskReversals: string[] = [
  'Primera semana sin costo. Si no avanzamos al sprint 2, no pagas nada.',
  'Contrato mes a mes para mantenimiento. Sin anualidades.',
  'Te entregamos el código al final. Sin amarrarte a nosotros.',
  'Si no entregamos en el plazo pactado, te devolvemos el 20 % del proyecto.',
];

export interface EngagementModel {
  name: string;
  description: string;
  bestFor: string;
}

export const engagementModels: EngagementModel[] = [
  { name: 'Proyecto cerrado', description: 'Para tienda, sitio o app con scope definido. Precio fijo, plazo fijo.', bestFor: 'Mejor cuando sabes exactamente qué quieres.' },
  { name: 'Sprint mensual', description: 'Para evolucionar tu sitio cada mes. Un sprint, una entrega.', bestFor: 'Mejor cuando tu negocio cambia rápido.' },
  { name: 'Equipo dedicado', description: 'Para PyMEs en crecimiento. Un diseñador y un dev asignados a ti.', bestFor: 'Mejor cuando ya tienes un sitio y quieres iterar rápido.' },
  { name: 'Pago por resultado', description: 'Para casos especiales. Cobramos cuando medimos X juntos.', bestFor: 'Mejor cuando el objetivo es claro y medible.' },
];
