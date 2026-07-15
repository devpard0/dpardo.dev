export interface Benefit {
  iconName: string;
  title: string;
  description: string;
}

export const benefits: Benefit[] = [
  {
    iconName: 'tag-mxn',
    title: 'Precio público en MXN',
    description: 'Sabes cuánto cuesta antes de hablar con nadie. Si no te alcanza, te lo decimos en la calculadora, no en una llamada incómoda.',
  },
  {
    iconName: 'clock-check',
    title: 'Tiempo garantizado',
    description: 'Tu tienda en 4 semanas. Si no entregamos en el plazo, te devolvemos el 20 %. Está en el contrato, no en el copy de la web.',
  },
  {
    iconName: 'cfdi-doc',
    title: 'CFDI y SAT incluidos',
    description: 'Tu web factura electrónicamente sin que tú toques el portal del SAT. El PAC y los trámites los resolvemos nosotros.',
  },
  {
    iconName: 'chat-bubble',
    title: 'WhatsApp como canal',
    description: 'Reservaciones, pedidos y soporte por WhatsApp, no por formulario. Tu cliente ya lo usa, no le pidas que aprenda otro.',
  },
  {
    iconName: 'shield-pulse',
    title: 'Mantenimiento post-launch',
    description: 'Plan Cuidado desde $1,500 MXN al mes. Hosting, 2 horas de cambios, monitoreo y soporte por WhatsApp. Opcional y cancelable.',
  },
  {
    iconName: 'card-msi',
    title: 'Facturación deducible + MSI',
    description: 'Paga a 3, 6 o 12 meses con tarjeta. Te emitimos CFDI para que deduzcas el proyecto en tu declaración anual de ISR.',
  },
];
