export const socialLinks = {
  instagram:
    'https://www.instagram.com/bloop_sofware?igsh=MTh4MzJ2ZWQzMHQ4dw%3D%3D&utm_source=qr',
  facebook: 'https://www.facebook.com/share/1PaVb83VxF/?mibextid=wwXIfr',
  linkedin: '',
};

export const contact = {
  email: '',
};

export const tendoo = {
  url: '',
  opensInNewTab: true,
  actionLabel: 'Conocer Tendoo',
};

export const leadStorage = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  tableName: import.meta.env.VITE_SUPABASE_LEADS_TABLE || 'leads',
};

export const navigation = [
  { label: 'Inicio', target: '#inicio', type: 'scroll' },
  { label: 'Producto', target: '#producto', type: 'scroll' },
  { label: 'Servicios', target: '#servicios', type: 'scroll' },
  { label: 'Contacto', target: '#contacto', type: 'scroll' },
];

export const services = [
  {
    id: 'software',
    title: 'Software a medida',
    text: 'Desarrollo de soluciones digitales ajustadas al flujo real de cada negocio.',
    actionLabel: 'Solicitar servicio',
    actionType: 'scroll',
    target: '#contacto',
  },
  {
    id: 'automatizacion',
    title: 'Automatizacion',
    text: 'Procesos conectados para reducir tareas repetitivas y mejorar tiempos de respuesta.',
    actionLabel: 'Cotizar automatizacion',
    actionType: 'scroll',
    target: '#contacto',
  },
  {
    id: 'consultoria',
    title: 'Consultoria digital',
    text: 'Acompanamiento para ordenar tecnologia, integraciones y decisiones de producto.',
    actionLabel: 'Agendar consulta',
    actionType: 'scroll',
    target: '#contacto',
  },
];

export const products = [
  {
    id: 'tendoo',
    name: 'Tendoo',
    description: 'Producto conectado al ecosistema Bloop.',
    actionLabel: tendoo.actionLabel,
    url: tendoo.url,
    opensInNewTab: tendoo.opensInNewTab,
  },
];
