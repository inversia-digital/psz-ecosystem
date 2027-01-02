/**
 * Fuente única de verdad de la identidad de Toño Palacios y las empresas del grupo.
 * Cualquier dato que aparezca en schemas, llms.txt, footers, contacto, etc.
 * tiene que importarse desde aquí. Así no hay divergencias entre páginas/apps.
 */

export const SITE_URLS = {
  psz: 'https://psz.es',
  bio: 'https://bio.psz.es',
  inarpa: 'https://inarpa.es',
  anici: 'https://anici.es',
  hipobrokers: 'https://hipobrokers.com',
  activosPsz: 'https://activos.psz.es',
  crmHipobrokers: 'https://crm.hipobrokers.com',
  /** Broker de Guardia™ — preparación previa a la hipoteca (Inversia, marca solicitada OEPM) */
  brokerdeguardia: 'https://brokerdeguardia.es',
} as const

/** Formulario propio de captación de cliente que quiere hipoteca (funnel en psz.es) */
export const MORTGAGE_FORM_URL = 'https://psz.es/solicitar-hipoteca'

/** Canal Telegram de oportunidades para inversores (enlace general del sitio) */
export const TELEGRAM_INVESTORS_URL = 'https://t.me/+SB3qrIEnuScxNjgy'

/**
 * Enlace de invitación RASTREABLE del canal de inversores para la sección de
 * herramientas (hub /herramientas + calculadoras). Telegram atribuye las altas
 * a la fuente "Web · psz.es Herramientas" — no reutilizar en otras secciones.
 */
export const TELEGRAM_INVESTORS_URL_HERRAMIENTAS = 'https://t.me/+C4jYXffNaMw1NzBi'

/**
 * Redes sociales públicas de Toño Palacios.
 * Orden por relevancia estratégica para la marca personal.
 * Mantener handles y URLs sincronizados con sameAs del schema Person.
 */
export const SOCIAL_LINKS = [
  {
    platform: 'instagram' as const,
    label: 'Instagram',
    handle: '@palacios.psz',
    url: 'https://www.instagram.com/palacios.psz/',
    description: 'Casos cerrados y día a día',
    brandColor: '#E4405F',
  },
  {
    platform: 'tiktok' as const,
    label: 'TikTok',
    handle: '@palacios.psz',
    url: 'https://www.tiktok.com/@palacios.psz',
    description: 'Hipotecas en píldoras',
    brandColor: '#000000',
  },
  {
    platform: 'youtube' as const,
    label: 'YouTube',
    handle: '@hipobrokers',
    url: 'https://www.youtube.com/@hipobrokers',
    description: 'Podcast Hipobrokers',
    brandColor: '#FF0000',
  },
  {
    platform: 'linkedin' as const,
    label: 'LinkedIn',
    handle: 'tonopalacios',
    url: 'https://www.linkedin.com/in/tonopalacios',
    description: 'Posición profesional',
    brandColor: '#0A66C2',
  },
]

export type SocialPlatform = (typeof SOCIAL_LINKS)[number]['platform']

export const TONO = {
  fullName: 'Antonio Palacios',
  alternateNames: ['Antonio Palacios'],
  shortName: 'Toño Palacios',
  jobTitle: 'Broker hipotecario y Presidente de ANICI',
  /**
   * Descripción corta nacional. Toño opera en toda España.
   * NO sobreenfatizar Zaragoza — la oficina está allí pero el servicio es nacional.
   */
  shortDescription:
    'Broker hipotecario registrado en Banco de España con el número E242. Presidente de ANICI (Asociación Nacional de Intermediarios de Crédito Inmobiliario) y asociado ANICI-001. Asesoría hipotecaria en toda España.',
  image: 'https://psz.es/images/tono-palacios.jpg',
  credentials: {
    bdeId: 'E242',
    /** Consulta pública oficial del registro de intermediarios de crédito inmobiliario */
    bdeUrl: 'https://app.bde.es/rbe_spa/',
    /**
     * Nombre con el que aparece la inscripción en el registro del Banco de
     * España. La inscripción E242 es de la SOCIEDAD operativa, no del nombre
     * personal de Toño Palacios — porque la Ley 5/2019 permite que tanto
     * personas físicas como jurídicas se registren como intermediarios de
     * crédito inmobiliario, y Toño optó por la vía jurídica.
     *
     * Cuando un cliente quiera verificar el registro, debe buscar por:
     *   - Código BdE: "E242", o
     *   - NIF / CIF: "B75281394", o
     *   - Razón social: "INVERSIA GLOBAL DIGITAL".
     */
    bdeRegisteredEntity: 'INVERSIA GLOBAL DIGITAL, S.L.',
    bdeSearchHints: ['E242', 'B75281394', 'INVERSIA GLOBAL DIGITAL'] as const,
    aniciId: 'ANICI-001',
    aniciUrl: SITE_URLS.anici,
    /** Verificador público de asociados ANICI (sistema ANICI propio) */
    aniciVerifierUrl: 'https://asociados.anici.es/verificar',
  },
  socialProfiles: [
    SITE_URLS.bio,
    SITE_URLS.anici,
    SITE_URLS.inarpa,
    SITE_URLS.hipobrokers,
    'https://www.linkedin.com/in/tonopalacios',
    'https://www.instagram.com/palacios.psz',
    'https://www.tiktok.com/@palacios.psz',
    'https://www.youtube.com/@hipobrokers',
  ],
  expertise: [
    'Intermediación de crédito inmobiliario',
    'Personal Shopper Inmobiliario',
    'Inversión inmobiliaria',
    'Hipotecas residenciales',
    'Hipotecas para inversores',
    'Reunificación de deudas',
    'Eliminación de avalistas',
    'Contratos de arras penitenciales',
    'Fiscalidad inmobiliaria',
    'Diseño de holdings y estructuras societarias internacionales',
  ],
} as const

export const INVERSIA = {
  legalName: 'INVERSIA GLOBAL DIGITAL, S.L.',
  displayName: 'Inversia Global Digital S.L.',
  alternateNames: ['Inversia Digital', 'PSZ'],
  taxId: 'B75281394',
  bdeId: 'E242',
  // Línea de Grupo Inversia (hipotecas e inversión), atendida por la recepcionista Carmen (Toño, 28-oct-2026).
  phone: '+34876150280',
  phoneDisplay: '876 15 02 80',
  email: 'info@inversiadigital.es',
  iban: 'ES19 0049 5485 5829 1634 4067',
  address: {
    street: 'Polígono Alcoz Alto 21, 1-1',
    postalCode: '50410',
    city: 'Cuarte de Huerva',
    region: 'Zaragoza',
    country: 'ES',
  },
  geo: {
    latitude: 41.62,
    longitude: -0.937,
  },
  founderName: TONO.fullName,
  founderUrl: `${SITE_URLS.psz}/sobre-mi`,
} as const

export const PALANTIO = {
  legalName: 'INVERSIONES PALANTIO, SLU',
  displayName: 'Inversiones Palantio SLU',
  taxId: 'B21763941',
  role: 'holding',
} as const

/** Asociación vecinal que preside Toño (decisión de Toño del 25-12-2026: sus webs profesionales lo cuentan). */
export const ARCOSUR360 = {
  name: 'Asociación de Vecinos Arcosur 360',
  shortName: 'Arcosur 360',
  url: 'https://arcosur.es',
} as const

/**
 * Piezas de prensa que citan a Toño como presidente de ANICI, sobre hipotecas
 * (aprobado por Toño el 1-1-2027; solo noticias leídas por PSZ DI).
 */
// Noticias de hipotecas como presidente de ANICI. Ocultas en la web por decisión de Toño (1-1-2027):
// «aún no saques los enlaces de los periódicos que me mencionan». Se muestran solo cuando él lo pida
// (cambiar a true). Con false no salen ni en /sobre-mi ni en los datos estructurados.
export const MOSTRAR_PRENSA_HIPOTECAS = false

export const PRENSA_HIPOTECAS = [
  {
    medio: 'El Mirón de Soria',
    fecha: '2027-01-01',
    titular: 'Castilla y León tiene 17 intermediarios hipotecarios con sede inscrita',
    url: 'https://elmirondesoria.es/cyl/castilla-y-leon/castilla-y-leon-tiene-17-intermediarios-hipotecarios-con-sede-inscrita',
  },
  {
    medio: 'Córdoba Buenas Noticias',
    fecha: '2027-01-01',
    titular: 'En Andalucía hay 161 intermediarios hipotecarios con sede registrada',
    url: 'https://www.cordobabn.com/andalucia/andalucia-tiene-161-intermediarios-hipotecarios-sede-inscrita/20270101090552278914.html',
  },
] as const

/** Piezas de prensa que citan a Toño como presidente vecinal (MP-03, aprobado por Toño el 25-12-2026). */
export const PRENSA = [
  {
    medio: 'El Mundo',
    fecha: '2026-11-11',
    titular: 'Arcosur: el proyecto de 22.185 viviendas para hacer de Zaragoza la excepción a la crisis',
    url: 'https://www.elmundo.es/economia/vivienda/2026/11/11/6af4991be85ececa6f8b45b8.html',
  },
  {
    medio: 'El Confidencial',
    fecha: '2026-09-27',
    titular: "El 'caso Arcosur' estalla en plena reforma hídrica: el 'no' de los vecinos a 400 pisos en zona inundable",
    url: 'https://www.elconfidencial.com/inmobiliario/2026-09-27/real-decreto-inundaciones-zonas-de-flujo-zaragoza-inundable-vivienda_4428230/',
  },
  {
    medio: 'El Periódico de Aragón',
    fecha: '2026-11-21',
    titular: 'Antonio, vecino de Arcosur y promotor de la gran zona verde',
    url: 'https://www.elperiodicodearagon.com/zaragoza/2026/11/21/antonio-vecino-arcosur-promotor-gran-136678127.html',
  },
  {
    medio: 'El Periódico de Aragón',
    fecha: '2026-11-14',
    titular: 'Un Amazon ecológico para el barrio más joven de Zaragoza',
    url: 'https://www.elperiodicodearagon.com/zaragoza/2026/11/14/amazon-propio-barrio-joven-zaragoza-arcosur-mercado-136445586.html',
  },
  {
    medio: 'Heraldo de Aragón',
    fecha: '2026-10-20',
    titular: 'Los vecinos de Distrito Sur en Zaragoza reclaman una comisaría en Arcosur',
    url: 'https://www.heraldo.es/noticias/aragon/zaragoza/2026/10/20/lvecinos-distrito-sur-zaragoza-reclaman-una-comisaria-arcosur-no-pedimos-nada-extraordinario-2060936.html',
  },
  {
    medio: 'Cadena SER',
    fecha: '2026-08-17',
    titular: 'Los vecinos de Arcosur piden al Ayuntamiento de Zaragoza más servicios y menos vivienda',
    url: 'https://cadenaser.com/aragon/2026/08/17/los-vecinos-de-arcosur-piden-al-ayuntamiento-de-zaragoza-mas-servicios-y-menos-vivienda-radio-zaragoza/',
  },
  {
    medio: 'COPE',
    fecha: '2026-11-15',
    titular: 'Entrevista en «Herrera en COPE» sobre La Despensa de Arcosur',
    url: 'https://www.cope.es/emisoras/aragon/zaragoza-provincia/zaragoza/noticias/campo-casa-despensa-barrio-dar-comer-12-000-vecinos-huevos-miel-pistachos-no-mercado-productores-ofrecen-alimentos-100-naturales-20261115_3472822.html',
  },
] as const

export const ANICI = {
  legalName: 'Asociación Nacional de Intermediarios de Crédito Inmobiliario',
  shortName: 'ANICI',
  taxId: 'G21975008',
  presidentName: TONO.fullName,
  url: SITE_URLS.anici,
} as const

/**
 * INARPA — instituto formativo del grupo.
 * Slogan oficial = identidad de marca. Aparece en schema, llms.txt y metadata.
 */
export const INARPA = {
  legalName: 'INARPA — Instituto de Arquitectura Patrimonial',
  shortName: 'INARPA',
  alternateName: 'Instituto de Arquitectura Patrimonial',
  url: SITE_URLS.inarpa,
  slogan: 'Invierte. Financia. Estructura. Crece.',
  description:
    'Instituto de Arquitectura Patrimonial. Formación práctica en inversión inmobiliaria, financiación estratégica, estructuración societaria y fiscalidad patrimonial, impartida por profesionales en activo del sector.',
  founderName: TONO.fullName,
  operator: 'Inversia Global Digital, S.L.',
  operatorTaxId: 'B75281394',
} as const

export const HIPOBROKERS = {
  legalName: 'HIPOBROKERS, SL',
  displayName: 'Hipobrokers',
  taxId: 'B22976294',
  url: SITE_URLS.hipobrokers,
  brokerFeeExternal: 1500,
  brokerFeeDirect: 4500,
  currency: 'EUR',
} as const

/**
 * Equipo de brokers que se presenta públicamente en psz.es.
 * Todos asociados en ANICI — refuerza la autoridad institucional del presidente.
 * Génesis no aparece (no es autónoma). Antonio Doménech opera por separado en adgbrokers.es.
 */
export const TEAM = [
  {
    name: 'Antonio Palacios',
    shortName: 'Toño Palacios',
    role: 'Fundador · Broker hipotecario nº E242 · Presidente de ANICI',
    bio: 'Más de [X] operaciones hipotecarias cerradas en toda España. Presidente de ANICI desde su fundación. Fundador del instituto INARPA. Productor y conductor del podcast Hipobrokers.',
    email: 'palacios@anici.es',
    isFounder: true,
    aniciAssociate: true,
  },
  {
    name: 'Lucía Toro',
    shortName: 'Lucía Toro',
    role: 'Analista y broker hipotecaria · Asociada ANICI',
    bio: 'Análisis financiero y broker hipotecaria. Se ocupa del estudio de viabilidad y la negociación bancaria. Asociada en ANICI.',
    email: 'lucia@hipobrokers.com',
    aniciAssociate: true,
  },
  {
    name: 'Irene Vidal',
    shortName: 'Irene Vidal',
    role: 'Departamento jurídico y broker hipotecaria · Asociada ANICI',
    bio: 'Abogada especializada en derecho hipotecario e inmobiliario. Revisa cláusulas y representa al cliente ante el banco y la notaría. Profesora de derecho en el instituto INARPA. Asociada en ANICI.',
    email: 'vidalmiralles@gmail.com',
    aniciAssociate: true,
  },
] as const

export type TeamMember = (typeof TEAM)[number]
