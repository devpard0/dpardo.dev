export interface PyMECase {
  slug: string;
  owner: string;
  ownerInitials: string;
  business: string;
  location: string;
  metric: string;
  vertical: 'retail' | 'despacho' | 'restaurante' | 'taller' | 'servicios';
  service: string;
}

export const cases: PyMECase[] = [
  {
    slug: 'aroma-cafe',
    owner: 'Mariana Ortega',
    ownerInitials: 'MO',
    business: 'Aroma Café',
    location: 'Roma Norte, CDMX',
    metric: '+42 % PEDIDOS POR WHATSAPP EN 3 MESES',
    vertical: 'restaurante',
    service: 'Tienda online + WhatsApp Business',
  },
  {
    slug: 'refaccionaria-el-rayo',
    owner: 'Rafael Mendoza',
    ownerInitials: 'RM',
    business: 'Refaccionaria El Rayo',
    location: 'Del Valle, CDMX',
    metric: 'INVENTARIO EN LÍNEA, VENTAS X2 EN 6 MESES',
    vertical: 'taller',
    service: 'Tienda online + sincronización de inventario',
  },
  {
    slug: 'lara-asociados',
    owner: 'Patricia Lara',
    ownerInitials: 'PL',
    business: 'Lara & Asociados Contadores',
    location: 'San Pedro, Monterrey',
    metric: 'CITAS AGENDADAS SIN LLAMADAS, 18 NUEVOS CLIENTES',
    vertical: 'despacho',
    service: 'Sitio corporativo + app de reservaciones',
  },
  {
    slug: 'optica-mirador',
    owner: 'Jorge Vázquez',
    ownerInitials: 'JV',
    business: 'Óptica Mirador',
    location: 'Centro, Puebla',
    metric: 'RFC CONFIGURADO, FACTURA SOLO DESDE EL DÍA 1',
    vertical: 'retail',
    service: 'Tienda online + CFDI 4.0',
  },
  {
    slug: 'yoga-prana',
    owner: 'Claudia Ramírez',
    ownerInitials: 'CR',
    business: 'Estudio de Yoga Prana',
    location: 'Coyoacán, CDMX',
    metric: 'CLASES LLENAS, LISTA DE ESPERA DESDE LA SEMANA 3',
    vertical: 'servicios',
    service: 'App de reservaciones + WhatsApp Business',
  },
  {
    slug: 'taller-torres',
    owner: 'Eduardo Torres',
    ownerInitials: 'ET',
    business: 'Taller Mecánico Torres',
    location: 'Zapopan, Guadalajara',
    metric: 'COTIZACIONES AUTOMÁTICAS, AHORRO DE 6H A LA SEMANA',
    vertical: 'taller',
    service: 'Sitio corporativo + asistente de WhatsApp',
  },
];

export const verticalFilters = [
  { label: 'TODOS', value: 'todos' },
  { label: 'RETAIL', value: 'retail' },
  { label: 'DESPACHO', value: 'despacho' },
  { label: 'RESTAURANTE', value: 'restaurante' },
  { label: 'TALLER', value: 'taller' },
  { label: 'SERVICIOS', value: 'servicios' },
];
