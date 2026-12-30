import type { FaqEntry } from '@psz/ui'

/**
 * Contenido del pillar `/hipoteca-autonomos`.
 *
 * Textos de PZ-09 (PSZ DI, 29-12-2026), aprobados por Toño el 30-12-2026.
 * Cada dato lleva su fuente pública (BOE, Banco de España o la web del banco).
 *
 * Audiencia: autónomo español, con o sin sociedad propia, que quiere
 * hipoteca para vivienda o para invertir.
 */

export type Fuente = { readonly label: string; readonly url: string }

export const PILLAR_AUTONOMOS = {
  hero: {
    eyebrow: 'Guía pillar · Hipoteca para autónomo',
    h1: 'Hipoteca para autónomos: qué piden los bancos en 2027',
    sub:
      'Qué ingresos te cuentan, cuántos años de actividad conviene tener, qué papeles preparar y qué cambia en 2027 con el modelo 130 y el IVA. Con lo que publican cinco bancos en sus propias webs. Por Toño Palacios, broker hipotecario n.º E242 del Banco de España.',
  },

  // 3.1 Respuesta corta
  answer: {
    question: '¿Puede un autónomo conseguir una hipoteca en España?',
    text:
      'Sí. El banco no te pide una nómina, sino pruebas de que tus ingresos son suficientes y estables. Prepara las dos últimas declaraciones de la renta, la vida laboral y los impuestos del año en curso. Cuenta tu rendimiento neto, no lo que facturas. Y, como a cualquier cliente, lo normal es que no te presten más del 80 % del valor de tasación.',
  },

  // 3.4 Por qué te piden más papeles
  whyStricter: {
    title: 'Por qué te piden más papeles que a un asalariado',
    paragraphs: [
      'La ley obliga al banco a comprobar que podrás pagar: tus ingresos de hoy, los previsibles, tus ahorros, tus gastos fijos y tus deudas. Un asalariado lo demuestra sobre todo con la nómina y el contrato. Tus ingresos cambian de un mes a otro, así que el banco necesita ver varios años.',
      'Si te deniega la hipoteca, tiene que decírtelo por escrito, sin demora y explicando el motivo. Si la decisión se basa en un fichero o base de datos, debe darte el resultado de esa consulta. Pídelo siempre: te dice qué corregir antes de ir a otro banco.',
    ],
    sources: [
      { label: 'Artículo 11 de la Ley 5/2019, en el BOE', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814' },
    ] as ReadonlyArray<Fuente>,
  },

  // 3.5 Requisitos
  requirements: {
    title: 'Requisitos mínimos del autónomo para hipoteca',
    items: [
      {
        title: 'Dos años de actividad, como referencia',
        body:
          'No hay un mínimo legal. Openbank pide dos declaraciones de la renta y Sabadell habla de varios años de actividad. Con menos de dos años es más difícil, porque el banco tiene poco historial que mirar.',
      },
      {
        title: 'Rendimiento neto suficiente',
        body:
          'El banco parte de tu rendimiento neto, no de tu facturación. Si facturas 60.000 € y declaras 25.000 € netos, son unos 2.083 € al mes. Con la referencia del 35 %, todas tus cuotas juntas no deberían pasar de unos 729 €. El Banco de España explica que, en general, las entidades sitúan ese límite entre el 30 % y el 35 % de los ingresos.',
        source: {
          label: 'Banco de España, consejos para firmar tu primera hipoteca',
          url: 'https://clientebancario.bde.es/pcb/es/blog/consejos-para-firmar-tu-primera-hipoteca.html',
        } as Fuente,
      },
      {
        title: 'Al corriente de pagos',
        body:
          'Ten al día la cuota de autónomos y los impuestos. Una deuda con Hacienda o con la Seguridad Social puede frenar la operación.',
      },
      {
        title: 'Tus deudas, también las del negocio',
        body:
          'El banco está obligado a consultar la CIRBE, la central de riesgos del Banco de España, y al menos un fichero privado de solvencia. Ahí suelen aparecer los préstamos, los leasing y las líneas de crédito que estén a tu nombre.',
        source: {
          label: 'Artículo 12 de la Ley 5/2019, en el BOE',
          url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814',
        } as Fuente,
      },
    ] as ReadonlyArray<{ title: string; body: string; source?: Fuente }>,
  },

  // 3.6 Documentación
  documentation: {
    title: 'Documentación específica para autónomo',
    intro:
      'La documentación es más extensa que para asalariado porque el banco necesita reconstruir tu solvencia desde múltiples fuentes en lugar de simplemente verificar nóminas. Conviene tenerla preparada desde el primer día.',
    items: [
      'Las dos últimas declaraciones de la renta (modelo 100).',
      'Pagos trimestrales del IRPF: modelo 130 en estimación directa o 131 en módulos, si te toca presentarlos.',
      'IVA: modelo 303 y resumen anual 390, si tu actividad los lleva.',
      'Informe de vida laboral.',
      'Recibos de la cuota de autónomos.',
      'Certificados de estar al corriente con Hacienda y con la Seguridad Social, si te los piden.',
      'Movimientos de tus cuentas, personal y profesional.',
      'Últimos recibos de todos tus préstamos.',
      'Si tienes una sociedad: sus cuentas anuales y lo que cobras de ella.',
      'Facturas o contratos con clientes fijos, si ayudan a demostrar que la actividad sigue.',
    ],
  },

  // 3.2 Qué pide cada banco
  bancos: {
    title: 'Qué piden cinco bancos a un autónomo',
    intro:
      'Esto es lo que publican en sus webs, consultado el 29 de diciembre de 2026. Son guías generales: cada banco puede pedir más papeles según el caso.',
    headers: ['Banco', 'Renta', 'Impuestos del año', 'Qué más mira'],
    rows: [
      ['Openbank', 'Las dos últimas', 'Uno de estos: modelo 130, 303 o 390. Si no los presentas, facturas y justificantes de cobro', 'Vida laboral e ingresos de los últimos 24 meses'],
      ['Banco Sabadell', 'Las de los últimos ejercicios', 'IVA trimestral y resumen anual, cuando correspondan', 'Varios años de actividad, recibos de la cuota de autónomos, extractos y ahorro'],
      ['BBVA', 'La última presentada', 'IVA e IRPF trimestrales y resumen anual; recomendable, no imprescindible', 'Vida laboral, cuentas personal y profesional, recibos de préstamos y un dossier del negocio'],
      ['Ibercaja', 'La declaración del IRPF', 'Modelos recientes de IVA e IRPF', 'Vida laboral, antigüedad y resumen contable del negocio'],
      ['ING', 'La última', 'No lo detalla', 'Previsiones favorables de la actividad'],
    ] as ReadonlyArray<ReadonlyArray<string>>,
    outro:
      'No hay un banco que sea siempre el mejor para un autónomo. Depende de tus años de actividad, de tu renta y de tus deudas, y los criterios cambian.',
    sources: [
      { label: 'Openbank: hipotecas para autónomos (2024)', url: 'https://www.openbank.es/open-to-learn/hipotecas-autonomos/' },
      { label: 'Openbank: documentación para la hipoteca (2024)', url: 'https://www.openbank.es/open-to-learn/documentacion-hipoteca' },
      { label: 'Banco Sabadell (agosto de 2026)', url: 'https://www.bancsabadell.com/bsnacional/es/blog/hipoteca-para-autonomos-con-ingresos-variables-como-prepararte-en-2026/' },
      { label: 'BBVA', url: 'https://www.bbva.com/es/salud-financiera/soy-autonomo-que-debo-presentar-pedir-hipoteca/' },
      { label: 'Ibercaja (febrero de 2022)', url: 'https://www.ibercaja.es/particulares/blog/vivienda/hipoteca-autonomos/' },
      { label: 'ING', url: 'https://www.ing.es/ennaranja/comprar-casa/mas-sobre-hipotecas/requisitos-documentacion' },
    ] as ReadonlyArray<Fuente>,
  },

  // 3.3 Novedad de 2027
  novedad2027: {
    title: 'Si en 2027 dejas de presentar el modelo 130, prepara otros papeles',
    paragraphs: [
      'Desde el 1 de enero de 2027 algunos autónomos en estimación directa ya no tienen que presentar el modelo 130 (la medida no incluye las actividades agrarias). Son los que facturaron menos de 85.000 € al año y, en su última renta, recuperaron todos los pagos adelantados. Ya estaban exentos los profesionales con retención en al menos el 70 % de sus ingresos.',
      'También desde 2027, quien no supere los 85.000 € de operaciones puede elegir declarar el IVA una vez al año.',
      'Pagarás los impuestos con menos trámites, pero tendrás menos papeles recientes para enseñar al banco. Si vas a pedir una hipoteca, guarda las facturas emitidas, los justificantes de cobro y un resumen de ingresos y gastos mes a mes.',
    ],
    sources: [
      { label: 'Real Decreto-ley 43/2026, en el BOE', url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24701' },
    ] as ReadonlyArray<Fuente>,
  },

  // 3.7 Impuestos e hipoteca
  antiOptimization: {
    title: 'Pagar menos impuestos puede dejarte con menos hipoteca',
    paragraphs: [
      'Cada gasto que deduces baja tu rendimiento neto, y ese es el dato que mira el banco. Si piensas comprar en los próximos dos años, háblalo ya con tu asesor fiscal: el banco mirará las declaraciones de estos años, y las ya presentadas no se cambian a conveniencia.',
      'No se trata de declarar de más ni de menos. Se trata de saber, antes de comprar, qué cifra verá el banco.',
    ],
  },

  // 3.8 Trucos operativos
  operationalTips: {
    title: 'Trucos operativos para autónomo',
    items: [
      {
        title: 'Domicilia los pagos profesionales en una sola cuenta',
        body:
          'Los bancos valoran ver claridad en los movimientos. Si tu actividad está repartida en 3 cuentas, tener todo en una sola cuenta los últimos 6 meses simplifica el análisis y mejora la primera impresión.',
      },
      {
        title: 'Reduce deudas profesionales antes de pedir hipoteca',
        body:
          'Cada cuota mensual de leasing del coche, línea de circulante o préstamo profesional reduce tu capacidad. Si puedes amortizar parcialmente antes de la solicitud, mejor.',
      },
      {
        title: 'Si tienes pareja asalariada',
        body:
          'Pedirla entre los dos suma ingresos y añade una nómina estable. A cambio, los dos respondéis de toda la deuda.',
      },
      {
        title: 'Cuenta toda tu situación',
        body:
          'Da al banco información completa y verdadera. Si falta algo que necesita para estudiar tu caso, la ley no le deja concederte el préstamo.',
      },
      {
        title: 'Elige bien el momento',
        body:
          'La campaña de la renta suele empezar en abril. Si tu último año fue mejor que el anterior, puede interesarte presentar la declaración y pedir después la hipoteca. Si la pides antes, acompáñala con los impuestos trimestrales y el resumen de ingresos del año.',
      },
    ],
  },

  // 3.9 Errores típicos
  mistakes: {
    title: 'Errores típicos del autónomo al pedir hipoteca',
    items: [
      {
        title: 'No haber preparado el IRPF de los últimos 2 años para hipoteca',
        body:
          'Llegas con un rendimiento neto declarado bajísimo (por optimización fiscal) y descubres que el banco te ve insolvente. Es muy tarde para reescribir el IRPF.',
      },
      {
        title: 'Contar solo con la entrada',
        body:
          'El banco no suele prestar más del 80 % del valor de tasación. Necesitas ahorrado el resto y, aparte, los impuestos y gastos de la compra.',
      },
      {
        title: 'Ir a un solo banco',
        body:
          'Un no de un banco no es un no de todos. Compara varios y pide siempre el motivo de la denegación.',
      },
      {
        title: 'Mezclar la economía profesional con la personal sin orden',
        body:
          'Si tu cuenta personal recibe ingresos profesionales sin separación clara, el banco no puede reconstruir tu situación. Conviene separar cuentas al menos 6 meses antes de solicitar.',
      },
    ],
  },

  // 3.10 FAQ (visibles y FAQPage, iguales)
  faq: [
    {
      question: '¿Puede un autónomo conseguir una hipoteca en España?',
      answer:
        'Sí. El banco no te pide una nómina, sino pruebas de que tus ingresos son suficientes y estables. Prepara las dos últimas declaraciones de la renta, la vida laboral y los impuestos del año en curso. Cuenta tu rendimiento neto, no lo que facturas. Y, como a cualquier cliente, lo normal es que no te presten más del 80 % del valor de tasación.',
    },
    {
      question: '¿Cuántos años de autónomo necesito?',
      answer:
        'No hay un mínimo legal. Dos años es una buena referencia, porque hay bancos que piden las dos últimas declaraciones de la renta. Cuantos más años con ingresos estables puedas enseñar, mejor.',
    },
    {
      question: '¿Y si llevo menos de dos años?',
      answer:
        'Es más difícil, pero no imposible. Ayuda pedir menos dinero, tener más ahorro, sumar un titular con nómina o demostrar que antes trabajabas en lo mismo por cuenta ajena. Si no corre prisa, esperar a tener dos declaraciones te abre más puertas.',
    },
    {
      question: '¿Qué ingresos mira el banco?',
      answer:
        'El rendimiento neto de tu declaración de la renta, no la facturación. Si declaras 25.000 € al año, son unos 2.083 € al mes.',
    },
    {
      question: '¿Me conviene deducir menos gastos antes de pedir la hipoteca?',
      answer:
        'Cada gasto deducido baja el rendimiento que verá el banco. Háblalo con tu asesor fiscal con tiempo, mejor dos años antes de comprar.',
    },
    {
      question: '¿Qué porcentaje financia el banco a un autónomo?',
      answer:
        'La referencia es la misma que para un asalariado: hasta el 80 % del valor de tasación en vivienda habitual. Cuanto menos pidas, más fácil será. Para invertir, lo habitual es entre el 60 % y el 70 %.',
    },
    {
      question: '¿Qué banco es mejor para un autónomo?',
      answer:
        'No hay uno que lo sea siempre. Openbank, Sabadell, BBVA, Ibercaja e ING explican en sus webs qué piden a un autónomo, y no piden lo mismo. Compara varios con los mismos papeles.',
    },
    {
      question: '¿Qué pasa si tributo por módulos?',
      answer:
        'Puedes pedir la hipoteca, pero tu declaración refleja un rendimiento calculado, no lo que ganas de verdad. Acompáñala con movimientos de cuenta, facturas y un resumen de ingresos y gastos.',
    },
    {
      question: '¿Qué enseño al banco si ya no presento el modelo 130?',
      answer:
        'Las dos últimas rentas, la vida laboral, las facturas del año con sus justificantes de cobro y un resumen de ingresos y gastos. Desde 2027 algunos autónomos que facturan menos de 85.000 € dejan de estar obligados a ese modelo.',
    },
    {
      question: '¿Puede pedir la hipoteca mi sociedad?',
      answer:
        'Sí, pero es otra operación. El banco estudia las cuentas de la sociedad y suele pedir el aval personal del administrador. Cambian las condiciones y los impuestos: compáralo antes con tu asesor fiscal.',
    },
    {
      question: '¿Tiene que explicarme el banco por qué me deniega la hipoteca?',
      answer: 'Sí. La ley le obliga a comunicarlo por escrito, sin demora y con el motivo.',
    },
    {
      question: '¿Qué aporta un broker hipotecario a un autónomo?',
      answer:
        'Prepara el expediente, explica al banco cómo se leen tus ingresos y compara varias entidades a la vez. No garantiza la aprobación: la decisión es siempre del banco.',
    },
    {
      question: '¿Cuánto tarda una hipoteca para autónomo?',
      answer:
        'Entre 6 y 10 semanas (vs 4-8 del asalariado): 2-3 semanas de preparación documental, 2-4 semanas de análisis bancario (más profundo por el perfil autónomo), 1-2 semanas de tasación, al menos 10 días naturales entre la entrega de la FEIN y la firma. Si la operación implica también constitución o cambio societario, suma 4-6 semanas más.',
    },
  ] as ReadonlyArray<FaqEntry>,
} as const
