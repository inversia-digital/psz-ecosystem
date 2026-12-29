import type { Metadata } from 'next'
import {
  MORTGAGE_FORM_URL,
  SITE_URLS,
  TONO,
  breadcrumbSchema,
  faqPageSchema,
  speakableWebPageSchema,
  webApplicationSchema,
} from '@psz/seo'
import { Button, Container, Faq, JsonLd, Section } from '@psz/ui'
import { AnswerCard } from '../_components/AnswerCard'
import { LegalDisclaimer } from '../_components/LegalDisclaimer'
import { BdGPuenteBanner } from '../_components/BdGPuenteCTA'
import { SelloPalacios } from '../_components/SelloPalacios'
import CapacidadForm from './CapacidadForm'

const URL = `${SITE_URLS.psz}/calculadora-capacidad-endeudamiento`

// ─────────────────────────────────────────────────────────────────────────
// METADATA SEO
// ─────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Capacidad de endeudamiento: calcula tu hipoteca según tu sueldo',
  description:
    'Calcula cuánta hipoteca podrías pedir según tu sueldo, tu edad y tus deudas. Con una tabla por sueldos, de 1.200 a 5.000 euros al mes.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  authors: [{ name: TONO.fullName, url: `${SITE_URLS.psz}/sobre-mi` }],
  creator: `${TONO.fullName} (${TONO.shortName})`,
  publisher: 'Inversia Global Digital, S.L.',
  keywords: [
    'calculadora capacidad endeudamiento',
    'cuanto banco me presta hipoteca',
    'cuanta hipoteca me dan',
    'calculadora cuánto me presta el banco',
    'capacidad de endeudamiento hipoteca',
    'cuanta hipoteca puedo pedir',
    'simulador capacidad endeudamiento',
    'ratio esfuerzo hipoteca calculadora',
    'cuánto me da el banco para comprar piso',
    'capacidad de pago hipoteca',
  ],
  openGraph: {
    type: 'website',
    url: URL,
    siteName: 'psz.es',
    locale: 'es_ES',
    title: 'Capacidad de endeudamiento: calcula tu hipoteca según tu sueldo',
    description:
      'Calcula cuánta hipoteca podrías pedir según tu sueldo, tu edad y tus deudas. Con una tabla por sueldos, de 1.200 a 5.000 euros al mes.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Capacidad de endeudamiento: calcula tu hipoteca según tu sueldo',
    description: 'Calcula cuánta hipoteca podrías pedir según tu sueldo, tu edad y tus deudas. Con una tabla por sueldos, de 1.200 a 5.000 euros al mes.',
  },
}

// ─────────────────────────────────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────────────────────────────────

const FAQ = [
  {
    question: '¿Qué es la capacidad de endeudamiento hipotecaria?',
    answer:
      'La capacidad de endeudamiento es el importe máximo de hipoteca que un banco te concedería sin superar su umbral interno de riesgo. La banca minorista española suele aceptar que la cuota mensual (incluyendo otras deudas) no supere el 35-40% de los ingresos netos del titular o titulares.',
  },
  {
    question: '¿Cuál es la fórmula real que usa el banco?',
    answer:
      'No hay una fórmula única: cada banco aplica sus criterios. Lo habitual es que mire tres cosas a la vez: (1) que todas tus cuotas, incluidas otras deudas, no pasen del 35-40 % de tus ingresos netos; (2) que la hipoteca termine antes de los 75 años del titular de más edad; (3) que el préstamo no pase del 80 % del valor en primera vivienda, o del 60-70 % en inversión. Manda la más restrictiva de las tres.',
  },
  {
    question: '¿Por qué la calculadora muestra 3 escenarios y no uno?',
    answer:
      'Porque el banco no tiene un único umbral. Trabaja con un rango. Con el 30 % queda más margen para imprevistos; el 35 % es una referencia muy extendida; el agresivo (40%) sólo entra con perfiles muy sólidos y sin otras deudas. Ver los 3 te da el rango realista de tu operación.',
  },
  {
    question: '¿Influye mi edad en la capacidad de endeudamiento?',
    answer:
      'Sí. La mayoría de bancos españoles exige que la hipoteca termine antes de los 75 años del titular más mayor (algunos amplían a 80 con vida laboral demostrable). Si tienes 50 años, el plazo máximo será de 25 años en vez de 30 — la cuota mensual sube y el importe financiable baja.',
  },
  {
    question: '¿Cuánto sube mi capacidad si añado un co-titular?',
    answer:
      'Se suman los ingresos y también las deudas de los dos. Si ganáis lo mismo y ninguno tiene deudas, el importe se duplica. Si el cotitular es mayor que tú, el plazo puede ser más corto, porque cuenta la edad del mayor.',
  },
  {
    question: '¿Qué pasa si tengo otras deudas?',
    answer:
      'Cada euro de cuota mensual que ya pagas (préstamo personal, financiera del coche, leasing, otra hipoteca) es un euro menos disponible para la cuota hipotecaria nueva. La banca aplica el ratio del 35% sobre el TOTAL de cuotas, no solo la hipoteca. Reducir deudas antes de pedir la hipoteca es la palanca más rápida para aumentar capacidad.',
  },
  {
    question: '¿Qué TIN debo usar en el simulador?',
    answer:
      'Las hipotecas fijas nuevas se firmaron al 3,07 % de media en octubre de 2026, según el INE. Es una media: a ti pueden ofrecerte más o menos. Prueba con el 3 % y con el 4 %: a 30 años, ese punto cambia el importe alrededor de un 12 %.',
  },
  {
    question: '¿Es lo mismo capacidad de endeudamiento y precio máximo del inmueble?',
    answer:
      'No. Del ahorro salen la entrada y también los impuestos y gastos. Para comprar una vivienda de 250.000 € con una hipoteca de 200.000 €, necesitas 50.000 € de entrada y unos 25.000 € de gastos, según la comunidad: 75.000 € en total.',
  },
  {
    question: '¿Por qué algunos perfiles cobran lo mismo y reciben hipotecas muy distintas?',
    answer:
      'Porque ingresos no es el único filtro. Estabilidad laboral (autónomo vs nómina indefinida vs funcionario), vinculación a productos del banco, edad, historial crediticio (CIRBE) y composición del aporte propio cambian dramáticamente la respuesta del banco. Dos personas con 3.000€/mes pueden recibir ofertas de 200.000€ y 280.000€ por el mismo precio.',
  },
  {
    question: '¿Esta calculadora sustituye al estudio de un broker?',
    answer:
      'No. Es una primera aproximación realista, pero el estudio profesional incluye análisis del expediente completo, identificación de qué bancos son receptivos a tu perfil concreto y negociación de condiciones. La calculadora te dice si tu caso es viable; el broker maximiza la oferta.',
  },
] as const

// ─────────────────────────────────────────────────────────────────────────
// Tablas de hipoteca según sueldo (PZ-07). Cuota constante, 360 meses.
// ─────────────────────────────────────────────────────────────────────────

const TABLA_SUELDO = [
  ['1.200 €', '420 €', '99.600 €', '88.000 €'],
  ['1.500 €', '525 €', '124.500 €', '110.000 €'],
  ['1.800 €', '630 €', '149.400 €', '132.000 €'],
  ['2.000 €', '700 €', '166.000 €', '146.600 €'],
  ['2.500 €', '875 €', '207.500 €', '183.300 €'],
  ['3.000 €', '1.050 €', '249.000 €', '219.900 €'],
  ['3.500 €', '1.225 €', '290.600 €', '256.600 €'],
  ['4.000 €', '1.400 €', '332.100 €', '293.200 €'],
  ['5.000 €', '1.750 €', '415.100 €', '366.600 €'],
] as const

const TABLA_HIPOTECA = [
  ['100.000 €', '422 €', '1.205 €'],
  ['150.000 €', '632 €', '1.807 €'],
  ['200.000 €', '843 €', '2.409 €'],
  ['250.000 €', '1.054 €', '3.011 €'],
  ['300.000 €', '1.265 €', '3.614 €'],
] as const

// ─────────────────────────────────────────────────────────────────────────
// Página
// ─────────────────────────────────────────────────────────────────────────

export default function CalculadoraCapacidadPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', url: SITE_URLS.psz },
          { name: 'Calculadora de capacidad de endeudamiento', url: URL },
        ])}
      />
      <JsonLd
        data={webApplicationSchema({
          url: URL,
          name: 'Calculadora de capacidad de endeudamiento',
          description:
            'Calculadora propietaria que estima cuánta hipoteca te concedería la banca minorista española según ingresos, edad, otras deudas y aporte propio. Aplica los criterios reales de scoring bancario (ratio de esfuerzo, plazo por edad, LTV implícito).',
          category: 'FinanceApplication',
          features: [
            'Cálculo de cuota mensual máxima admisible por el banco',
            'Cálculo del importe máximo financiable según ratio de esfuerzo',
            'Cálculo del precio máximo del inmueble: el que cubren el préstamo y el ahorro después de restar los gastos',
            'Cálculo del LTV implícito',
            'Plazo máximo recortado por edad del titular',
            'Soporte para co-titular (pareja)',
            'Descuento de otras deudas mensuales existentes',
            '3 escenarios paralelos: conservador (30%), estándar (35%), agresivo (40%)',
            'Avisos automáticos sobre rangos críticos del scoring bancario',
            'Cálculo server-side (lógica protegida, no scrapeable)',
          ],
        })}
      />
      <JsonLd data={faqPageSchema([...FAQ])} />
      <JsonLd
        data={speakableWebPageSchema({
          url: URL,
          name: 'Calculadora de capacidad de endeudamiento',
          description:
            'Calcula cuánta hipoteca te concedería el banco según tus ingresos, edad, otras deudas y aporte propio. 3 escenarios paralelos según ratio de esfuerzo.',
          cssSelectors: ['h1', '.speakable-summary', 'summary'],
        })}
      />

      {/* HERO */}
      <Section tone="navy" padding="lg">
        <Container size="lg">
          <nav aria-label="Migas de pan" className="mb-6">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-paper/65 hover:text-gold-300 no-underline transition-colors"
            >
              <span aria-hidden>←</span> Inicio
            </a>
            <span className="text-paper/30 mx-2" aria-hidden>›</span>
            <span className="text-sm text-paper/85">Calculadora capacidad de endeudamiento</span>
          </nav>

          <p className="text-gold-300 text-sm uppercase tracking-wider mb-3">
            Herramienta propietaria con El Sello Palacios · 3 escenarios · Cálculo server-side
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-paper leading-tight mb-4">
            Calculadora de capacidad de endeudamiento
          </h1>
          <p className="speakable-summary text-lg text-paper/80 max-w-3xl">
            Calcula cuánta hipoteca podrías pedir según tus ingresos, tu edad, tus deudas y tu
            ahorro. Verás tres resultados, según dediques a las cuotas el 30 %, el 35 % o el 40 %
            de lo que ganas.
          </p>
        </Container>
      </Section>

      {/* CALCULADORA */}
      <Section tone="paper" padding="md">
        <Container size="xl">
          <CapacidadForm />
        </Container>
      </Section>

      {/* HIPOTECA SEGÚN SUELDO (PZ-07) */}
      <Section tone="soft" padding="md" title="¿Cuánta hipoteca puedo pedir con mi sueldo?">
        <Container size="md">
          <div className="prose-psz">
            <p>
              <strong>Respuesta corta.</strong> Si ganas 2.000 € netos al mes y no tienes deudas,
              una cuota de 700 € permite pedir unos 166.000 € a 30 años al 3 %, o unos 147.000 € al
              4 %. Se calcula con el 35 % del sueldo, una referencia muy extendida que no fija
              ninguna ley. Cada banco aplica la suya.
            </p>
          </div>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-navy-200">
                  <th className="py-3 pr-4">Sueldo neto al mes</th>
                  <th className="py-3 pr-4">Cuota (35 %)</th>
                  <th className="py-3 pr-4">Hipoteca al 3 %</th>
                  <th className="py-3">Hipoteca al 4 %</th>
                </tr>
              </thead>
              <tbody>
                {TABLA_SUELDO.map((r) => (
                  <tr key={r[0]} className="border-b border-navy-100">
                    <td className="py-2 pr-4 font-semibold text-navy-800">{r[0]}</td>
                    <td className="py-2 pr-4">{r[1]}</td>
                    <td className="py-2 pr-4">{r[2]}</td>
                    <td className="py-2">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-ink-muted italic mb-8">
            Hipoteca a 30 años, sin otras deudas. Importes redondeados. Si sois dos, suma los dos
            sueldos. Si cobras 14 pagas, suma lo que ganas en el año y divide entre 12.
          </p>

          <h3 className="text-xl font-bold text-navy-800 mb-3">
            ¿Qué sueldo necesito para la hipoteca que quiero?
          </h3>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-navy-200">
                  <th className="py-3 pr-4">Hipoteca</th>
                  <th className="py-3 pr-4">Cuota al 3 %</th>
                  <th className="py-3">Sueldo neto al mes</th>
                </tr>
              </thead>
              <tbody>
                {TABLA_HIPOTECA.map((r) => (
                  <tr key={r[0]} className="border-b border-navy-100">
                    <td className="py-2 pr-4 font-semibold text-navy-800">{r[0]}</td>
                    <td className="py-2 pr-4">{r[1]}</td>
                    <td className="py-2">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-ink-muted italic mb-8">
            A 30 años, sin otras deudas y con la cuota en el 35 % del sueldo.
          </p>

          <h3 className="text-xl font-bold text-navy-800 mb-3">¿Qué puede bajar esa cantidad?</h3>
          <div className="prose-psz">
            <ul>
              <li>
                <strong>Otras deudas.</strong> Con 2.000 € de sueldo, una letra del coche de 200 €
                baja la hipoteca de 166.000 € a unos 118.600 €.
              </li>
              <li>
                <strong>La edad.</strong> Muchos bancos piden terminar de pagar antes de los 75
                años. Con 55 años quedarían 20 de plazo, y los 166.000 € bajan a unos 126.200 €.
              </li>
              <li>
                <strong>El ahorro.</strong> Con una hipoteca del 80 % del precio, hace falta ahorrar
                el otro 20 % más los impuestos y gastos.
              </li>
            </ul>
            <p>
              Sigue leyendo:{' '}
              <a href="/blog/ratio-de-endeudamiento-hipoteca-como-lo-calcula-el-banco">
                cómo calcula el banco el ratio de endeudamiento
              </a>
              ,{' '}
              <a href="/calculadora-gastos-compra">calculadora de gastos de compra</a> y{' '}
              <a href="/blog/cuanto-ahorro-necesito-comprar-primera-vivienda">
                cuánto ahorro necesitas para comprar tu primera vivienda
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>

      {/* ADVERTENCIA LEGAL — concesión depende del banco */}
      <Section tone="paper" padding="sm">
        <Container size="md">
          <BdGPuenteBanner />
          <LegalDisclaimer variant="mortgage" />
        </Container>
      </Section>

      {/* AVISO LEGAL */}
      <Section tone="paper" padding="md">
        <Container size="md">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-sm leading-relaxed text-amber-900">
            <p className="font-bold text-amber-950 mb-2">Aviso legal — léelo antes de tomar decisiones</p>
            <p className="mb-2">
              Esta herramienta es una calculadora orientativa. <strong>No constituye oferta vinculante
              de hipoteca</strong> ni asesoramiento financiero personalizado en los términos del
              artículo 19 de la Ley 5/2019 de Contratos de Crédito Inmobiliario.
            </p>
            <p className="mb-2">
              La capacidad calculada se basa en los criterios habituales de la banca minorista
              española (ratio de esfuerzo 30-40%, plazo máximo recortado por edad, LTV típico 80%),
              pero cada entidad tiene sus propios umbrales que pueden variar caso a caso. El
              importe que finalmente apruebe el banco depende también del scoring crediticio
              completo (CIRBE, antigüedad laboral, vinculaciones, productos cruzados, garantías
              adicionales) que no se simula aquí.
            </p>
            <p>
              El único documento <strong>vinculante</strong> es la Ficha Europea de Información
              Normalizada (FEIN) que el banco entrega antes de la firma, conforme al artículo 14
              de la Ley 5/2019, con un periodo de reflexión obligatorio de diez (10) días naturales.
            </p>
          </div>
        </Container>
      </Section>

      {/* COMO LEE UN BROKER */}
      <Section tone="soft" padding="md" title="Cómo lee un broker estos números">
        <Container size="md">
          <AnswerCard question="¿Cuánta hipoteca me daría el banco?">
            Tu capacidad de endeudamiento depende de cuatro variables: ingresos netos mensuales,
            edad del titular más mayor (que recorta el plazo máximo), otras deudas existentes y
            aporte propio disponible. Muchos bancos toman como referencia que las cuotas no
            pasen del 35 % de tus ingresos y que la hipoteca termine antes de los 75 años, pero
            cada uno aplica sus criterios. Toño Palacios,
            broker hipotecario nº E242, opera con +20 entidades y conoce qué bancos amplían
            esos umbrales en perfiles concretos.
          </AnswerCard>
          <div className="prose-psz">
            <p>
              El número que devuelve la calculadora es el techo aproximado de la banca minorista.
              Pero la oferta real depende de tres capas adicionales que solo se valoran caso por caso:
            </p>
            <ul>
              <li>
                <strong>Tipo de contrato laboral.</strong> Funcionario y nómina indefinida desde
                hace ≥2 años son los perfiles cómodos. Autónomos necesitan dos ejercicios IRPF
                cerrados — sin eso, la mitad de bancos rechaza directamente.
              </li>
              <li>
                <strong>CIRBE y scoring crediticio.</strong> Si tienes impagos o apareces en un
                fichero de morosos como ASNEF, es difícil que el banco siga adelante. La CIRBE no es
                una lista de morosos: recoge los préstamos y avales que tienes, y el banco la
                consulta para saber cuánto debes.
                La calculadora no simula esto porque no es público.
              </li>
              <li>
                <strong>Vinculaciones que estás dispuesto a aceptar.</strong> Domiciliar nómina,
                contratar seguro de hogar y vida con el banco, plan de pensiones — cada
                vinculación bonifica el TIN entre 0,1 y 0,4 puntos. Con bonificaciones, tu
                capacidad sube porque la cuota baja.
              </li>
            </ul>
            <p>
              Si la calculadora te dispara un aviso o te encajas en el escenario agresivo, el broker
              entra precisamente ahí: a maximizar la oferta moviendo las palancas que no se
              calculan en un simulador.
            </p>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section
        tone="paper"
        padding="md"
        title="Preguntas frecuentes sobre capacidad de endeudamiento"
      >
        <Container size="md">
          <Faq items={[...FAQ]} />
        </Container>
      </Section>

      {/* INTERNAL LINKING */}
      <Section tone="paper" padding="md" title="También te puede interesar">
        <Container size="lg">
          <div className="grid md:grid-cols-3 gap-4">
            <a
              href="/calculadora-hipoteca"
              className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline"
            >
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">
                Otra herramienta
              </p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">Calculadora de hipoteca</h3>
              <p className="text-sm text-ink-soft">
                Una vez sabes cuánto te darían, calcula la cuota exacta, intereses totales, LTV y
                ratio de esfuerzo de tu operación.
              </p>
            </a>

            <a
              href="/calculadora-rentabilidad-inmobiliaria"
              className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline"
            >
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">
                Otra herramienta
              </p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">
                Calculadora de rentabilidad inmobiliaria
              </h3>
              <p className="text-sm text-ink-soft">
                Si vas a invertir, calcula rentabilidad de adquisición, real, flujo neto mensual y
                amortización del ITP en 3 escenarios.
              </p>
            </a>

            <a
              href="/broker-hipotecario"
              className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline"
            >
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">
                Servicio
              </p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">
                Servicio de broker hipotecario
              </h3>
              <p className="text-sm text-ink-soft">
                Si la calculadora te dispara un aviso, llámame antes de presentar la operación.
                +20 bancos, criterios reales de scoring.
              </p>
            </a>
          </div>
          <div className="mt-4 bg-gold-50 border border-gold-300 rounded-lg p-4 text-center">
            <p className="text-sm text-navy-800">
              ¿Es tu primera vivienda? Lee la{' '}
              <a
                href="/hipoteca-primera-vivienda"
                className="text-navy-700 hover:text-navy-900 underline font-semibold"
              >
                guía completa del comprador primerizo
              </a>{' '}
              para entender cuánto cash necesitas, qué ayudas aplican y cómo te valora el banco.
            </p>
          </div>
        </Container>
      </Section>

      {/* AUTORÍA */}
      <Section tone="soft" padding="md">
        <Container size="md">
          <div className="bg-paper-card border border-navy-100 rounded-xl p-6 md:p-8">
            <div className="mb-4">
              <SelloPalacios variant="inline" />
            </div>
            <h2 className="text-2xl font-bold text-navy-800 mb-3">
              Diseñada por Antonio Palacios (Toño Palacios)
            </h2>
            <p className="text-navy-700 leading-relaxed mb-3">
              Esta calculadora la he diseñado yo, no un comparador genérico. La diferencia está en
              los umbrales: el ratio del 35%, la edad de cierre a 75, el corte de viabilidad en
              30% de deudas previas — son los números reales con los que la banca minorista
              española aprueba o rechaza operaciones, no fórmulas matemáticas de manual.
            </p>
            <p className="text-navy-700 leading-relaxed mb-0">
              Si la calculadora te encaja en el escenario conservador, tu caso está cómodo. Si te
              encaja en el agresivo o te dispara avisos, hay margen pero hace falta un broker que
              elija el banco correcto y prepare el dossier.{' '}
              <a href="/broker-hipotecario" className="text-navy-700 hover:text-navy-900 underline font-semibold">
                Trabajemos juntos como broker hipotecario
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section tone="navy" padding="md">
        <Container size="md" className="text-center">
          <h2 className="text-3xl font-bold text-paper mb-4">
            ¿Tu capacidad te encaja con el precio que buscas?
          </h2>
          <p className="text-paper/80 text-lg mb-8 max-w-prose mx-auto">
            Si la calculadora te encaja en escenario conservador o estándar, tu caso es viable. Si
            te encaja agresivo o te dispara avisos, llámame antes de presentar la operación a un
            banco — la diferencia entre un "no" y un "sí" se decide en el dossier.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href={`${MORTGAGE_FORM_URL}?origen=capacidad-endeudamiento`} variant="gold" size="lg" target="_blank" rel="noopener noreferrer">
              Solicitar mi hipoteca con {TONO.shortName} →
            </Button>
            <Button href="/broker-hipotecario" variant="primary" size="lg">
              Ver mi servicio de broker
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  )
}
