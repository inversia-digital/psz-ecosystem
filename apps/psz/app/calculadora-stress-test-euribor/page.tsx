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
import { SelloPalacios } from '../_components/SelloPalacios'
import StressForm from './StressForm'
import { BDE_PAGE_URL } from '../euribor-actual/euribor-data'

const URL = `${SITE_URLS.psz}/calculadora-stress-test-euribor`

// ─────────────────────────────────────────────────────────────────────────
// METADATA
// ─────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Cuánto sube tu hipoteca si sube el Euríbor: calculadora',
  description:
    'Calcula cuánto subiría tu cuota si el Euríbor sube 0,5, 1, 1,5 o 2 puntos. Pon tu capital, los años y el diferencial. Gratis y sin registro.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  authors: [{ name: TONO.fullName, url: `${SITE_URLS.psz}/sobre-mi` }],
  creator: `${TONO.fullName} (${TONO.shortName})`,
  publisher: 'Inversia Global Digital, S.L.',
  keywords: [
    'stress test euribor',
    'simulador euribor hipoteca',
    'si euribor sube cuanto sube mi cuota',
    'calculadora subida euribor',
    'hipoteca variable euribor',
    'impacto euribor cuota',
    'proyeccion euribor 2026',
    'calculadora revision hipoteca',
    'cuota nueva euribor',
    'estres financiero hipoteca',
  ],
  openGraph: {
    type: 'website',
    url: URL,
    siteName: 'psz.es',
    locale: 'es_ES',
    title: 'Cuánto sube tu hipoteca si sube el Euríbor: calculadora',
    description:
      '5 escenarios paralelos: cuota proyectada si el Euríbor sube 0, 0,5, 1, 1,5 o 2 puntos. Server-side, sin registro.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cuánto sube tu hipoteca si sube el Euríbor: calculadora',
    description: '5 escenarios paralelos para anticipar cuánto subirá tu hipoteca. Por Toño Palacios broker E242.',
  },
}

// ─────────────────────────────────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────────────────────────────────

const FAQ = [
  {
    question: '¿Cuánto sube la hipoteca si el Euríbor sube un punto?',
    answer:
      'Si te quedan 150.000 € y 20 años y hoy pagas un 4 % de interés, un punto más sube la cuota 81 € al mes: de 909 € a 990 €. Son 972 € al año. Con dos puntos, la subida es de 166 € al mes. El cambio no llega cuando sube el Euríbor, sino en la siguiente revisión de tu hipoteca, según lo que diga tu escritura.',
  },
  {
    question: '¿Cuándo notaré la subida?',
    answer:
      'En la siguiente revisión. La escritura dice cada cuánto se revisa, normalmente cada 6 o 12 meses, y de qué mes es el Euríbor que se aplica.',
  },
  {
    question: '¿Cómo calculo mi interés?',
    answer:
      'Suma el Euríbor de tu última revisión y tu diferencial. Si el Euríbor es el 3,3 % y tu diferencial el 0,70, pagas un 4 %. El diferencial está en la escritura y puede cambiar si pierdes una bonificación, por ejemplo por quitar un seguro o la nómina.',
  },
  {
    question: '¿Por qué la cuota actual no coincide con la mía?',
    answer:
      'Suele ser por un dato: el capital pendiente, los años que quedan, el Euríbor de tu última revisión o el diferencial. Cópialos del último recibo o de la app de tu banco.',
  },
  {
    question: '¿Puede subir dos puntos en poco tiempo?',
    answer:
      'Ya ha pasado. Según el Banco de España, el Euríbor fue del −0,502 % en diciembre de 2021 y del 4,007 % en junio de 2023: 4,5 puntos en 18 meses. No significa que vaya a repetirse.',
  },
  {
    question: '¿Cuánto cuesta pasar de variable a fijo?',
    answer:
      'En las hipotecas firmadas con la Ley 5/2019, si pasas de variable a fijo (para el resto del préstamo o al menos tres años) y no amortizas capital, el banco no puede cobrarte comisión por amortización anticipada. Si lo amortizas, durante los tres primeros años el máximo es el 0,05 % de lo amortizado, sin superar la pérdida del banco. Después, no puede cobrarla. Suma además gastos de tasación nueva si la subrogación lo requiere.',
  },
  {
    question: 'Tengo una hipoteca mixta, ¿me afecta?',
    answer:
      'Mientras dure el tramo fijo, no. Cuando empiece el variable, sí. Apunta la fecha y haz la cuenta unos meses antes.',
  },
  {
    question: '¿Me conviene amortizar si sube el Euríbor?',
    answer:
      'Depende de lo que te rinda ese dinero en otro sitio y del ahorro que necesites tener a mano. Si tu hipoteca te cuesta un 4 % y tu dinero rinde menos después de impuestos, amortizar te ahorra más. No te quedes sin colchón.',
  },
  {
    question: 'Si pido una hipoteca variable nueva, ¿el banco tiene que enseñarme estas cuentas?',
    answer:
      'Sí. La ley le obliga a darte, al menos diez días naturales antes de la firma, un documento aparte con las cuotas que pagarías en distintos escenarios de tipos de interés.',
  },
  {
    question: '¿Esta calculadora sustituye a un broker?',
    answer:
      'No. Te dice cuánto subiría la cuota. Un broker compara contigo qué opciones tienes y cuánto cuesta cada una. La decisión sobre una hipoteca nueva es siempre del banco.',
  },
] as const

const RESPUESTA_CORTA = 'Si te quedan 150.000 € y 20 años y hoy pagas un 4 % de interés, un punto más sube la cuota 81 € al mes: de 909 € a 990 €. Son 972 € al año. Con dos puntos, la subida es de 166 € al mes. El cambio no llega cuando sube el Euríbor, sino en la siguiente revisión de tu hipoteca, según lo que diga tu escritura.'

// Cuotas con sistema francés, interés actual del 4 % (PZ-10, 30-12-2026).
const CABECERA = ['Cuota hoy', '+0,5 puntos', '+1 punto', '+1,5 puntos', '+2 puntos'] as const

const POR_CAPITAL = [
  ['100.000 €', '606 €', '+27 €', '+54 €', '+82 €', '+110 €'],
  ['150.000 €', '909 €', '+40 €', '+81 €', '+123 €', '+166 €'],
  ['200.000 €', '1.212 €', '+53 €', '+108 €', '+164 €', '+221 €'],
  ['250.000 €', '1.515 €', '+67 €', '+135 €', '+205 €', '+276 €'],
] as const

const POR_ANOS = [
  ['15 años', '1.110 €', '+38 €', '+77 €', '+116 €', '+156 €'],
  ['20 años', '909 €', '+40 €', '+81 €', '+123 €', '+166 €'],
  ['25 años', '792 €', '+42 €', '+85 €', '+129 €', '+175 €'],
] as const

function TablaCuotas({
  titulo,
  nota,
  primera,
  filas,
}: {
  titulo: string
  nota: string
  primera: string
  filas: readonly (readonly string[])[]
}) {
  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold text-navy-800 mb-2">{titulo}</h3>
      <p className="text-ink-soft mb-4">{nota}</p>
      <div className="overflow-x-auto bg-paper-card border border-navy-100 rounded-xl">
        <table className="w-full text-sm text-left text-ink-soft">
          <thead className="bg-navy-50 text-navy-800">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">{primera}</th>
              {CABECERA.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold text-right">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((row) => (
              <tr key={row[0]} className="border-t border-navy-100">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 font-semibold text-navy-800">{cell}</th>
                  ) : (
                    <td key={i} className="px-4 py-3 text-right tabular-nums">{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────
// Página
// ─────────────────────────────────────────────────────────────────────────

export default function CalculadoraStressTestEuriborPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', url: SITE_URLS.psz },
          { name: 'Herramientas', url: `${SITE_URLS.psz}/herramientas` },
          { name: 'Subida del Euríbor', url: URL },
        ])}
      />
      <JsonLd
        data={webApplicationSchema({
          url: URL,
          name: 'Stress test Euríbor',
          description:
            'Calculadora propietaria que simula cuánto subiría tu cuota hipotecaria mensual en hipoteca variable si el Euríbor 12 meses subiera 0, 0,5, 1, 1,5 o 2 puntos porcentuales en la próxima revisión. Devuelve TIN proyectado, cuota nueva, incremento mensual, coste anual extra y ratio de esfuerzo proyectado.',
          category: 'FinanceApplication',
          features: [
            '5 escenarios paralelos de Euríbor (+0 / +0,5 / +1 / +1,5 / +2 pp)',
            'Cuota mensual proyectada en cada escenario',
            'Incremento mensual y anual sobre la cuota actual',
            'TIN aplicado en cada escenario (Euríbor + diferencial)',
            'Ratio de esfuerzo financiero proyectado (opcional con ingresos)',
            'Avisos sobre criterios de mesa de riesgos',
            'Recomendaciones operativas (amortización, novación, subrogación)',
            'Cálculo server-side (lógica protegida, no scrapeable)',
          ],
        })}
      />
      <JsonLd data={faqPageSchema([...FAQ])} />
      <JsonLd
        data={speakableWebPageSchema({
          url: URL,
          name: 'Stress test Euríbor',
          description:
            'Simula la cuota proyectada de tu hipoteca variable en 5 escenarios de subida del Euríbor.',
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
            <a
              href="/herramientas"
              className="text-sm text-paper/65 hover:text-gold-300 no-underline"
            >
              Herramientas
            </a>
            <span className="text-paper/30 mx-2" aria-hidden>›</span>
            <span className="text-sm text-paper/85">Subida del Euríbor</span>
          </nav>

          <p className="text-gold-300 text-sm uppercase tracking-wider mb-3">
            Calculadora con El Sello Palacios
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-paper leading-tight mb-4">
            ¿Cuánto sube tu hipoteca si sube el Euríbor?
          </h1>
          <p className="speakable-summary text-lg text-paper/85 max-w-3xl">
            Pon lo que te queda por pagar, los años y tu diferencial. Verás tu cuota de hoy y la
            que pagarías si el Euríbor sube 0,5, 1, 1,5 o 2 puntos. Si añades tus ingresos,
            también verás qué parte se lleva la hipoteca.
          </p>
        </Container>
      </Section>

      {/* CALCULADORA */}
      <Section tone="paper" padding="md">
        <Container size="xl">
          <StressForm />
        </Container>
      </Section>

      {/* ADVERTENCIA LEGAL */}
      <Section tone="paper" padding="sm">
        <Container size="md">
          <LegalDisclaimer variant="mortgage" />
        </Container>
      </Section>

      {/* RESPUESTA CORTA Y TABLAS */}
      <Section tone="soft" padding="md">
        <Container size="md">
          <AnswerCard question="¿Cuánto sube la hipoteca si el Euríbor sube un punto?">
            {RESPUESTA_CORTA}
          </AnswerCard>
          <TablaCuotas
            titulo="Cuánto sube la cuota al mes, según lo que te queda por pagar"
            nota="Con 20 años por delante y un interés actual del 4 % (Euríbor más diferencial)."
            primera="Te quedan por pagar"
            filas={POR_CAPITAL}
          />
          <TablaCuotas
            titulo="Y según los años que te quedan"
            nota="Con 150.000 € pendientes y un interés actual del 4 %."
            primera="Te quedan"
            filas={POR_ANOS}
          />
        </Container>
      </Section>

      {/* EJEMPLO REAL */}
      <Section tone="paper" padding="md" title="Un ejemplo con el Euríbor de este año">
        <Container size="md">
          <div className="prose-psz">
            <p>
              En noviembre de 2025 el Euríbor fue del 2,217 %. En noviembre de 2026, del 3,314 %:
              1,097 puntos más. Con 150.000 € pendientes, 20 años y un diferencial de 0,70, la cuota
              pasa de 826 € a 910 €. Son unos 84 € más al mes. Es una cuenta orientativa, hecha con
              el mismo capital y los mismos años en las dos fechas.
            </p>
            <p className="text-sm">
              Fuente:{' '}
              <a href={BDE_PAGE_URL} target="_blank" rel="noopener noreferrer">
                tipos de referencia del Banco de España
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>

      {/* QUÉ PUEDES HACER */}
      <Section tone="soft" padding="md" title="Qué puedes hacer si no te llega">
        <Container size="md">
          <div className="prose-psz">
            <p>Míralo antes de la revisión, con tiempo para comparar. Tienes tres caminos:</p>
            <ul>
              <li>
                <strong>Amortizar una parte.</strong> Si baja lo que debes, baja la cuota o el plazo,
                según elijas.
              </li>
              <li>
                <strong>Pactar un tipo fijo o mixto con tu banco (novación).</strong> Tu banco puede
                aceptar o no.
              </li>
              <li>
                <strong>Llevarte la hipoteca a otro banco (subrogación).</strong> Tu banco no puede
                impedirlo, aunque sí hacerte una contraoferta.
              </li>
            </ul>
            <p>
              Para decidir, compara la cuota y los gastos del cambio, no solo el interés. Puedes hacer
              la cuenta en la{' '}
              <a href="/calculadora-subrogacion-hipoteca">calculadora de subrogación</a>.
            </p>
            <p>
              <strong>Comisión de subrogación / novación.</strong> En las hipotecas firmadas con la Ley 5/2019, si pasas de variable a fijo (para el resto del préstamo o al menos tres años) y no amortizas capital, el banco no puede cobrarte comisión por amortización anticipada. Si lo amortizas, durante los tres primeros años el máximo es el 0,05 % de lo amortizado, sin superar la pérdida del banco. Después, no puede cobrarla. Hay que sumar tasación nueva si
              la subrogación lo requiere.
            </p>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="paper" padding="md" title="Preguntas frecuentes sobre stress test Euríbor">
        <Container size="md">
          <Faq items={[...FAQ]} />
        </Container>
      </Section>

      {/* INTERNAL LINKING */}
      <Section tone="paper" padding="md" title="También te puede interesar">
        <Container size="lg">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/calculadora-hipoteca"
              className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline"
            >
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">
                Otra herramienta
              </p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">Calculadora de hipoteca</h3>
              <p className="text-sm text-ink-soft">
                Cuota, intereses, LTV y ratio de esfuerzo de una operación nueva o existente.
              </p>
            </a>

            <a
              href="/calculadora-capacidad-endeudamiento"
              className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline"
            >
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">
                Otra herramienta
              </p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">
                Capacidad de endeudamiento
              </h3>
              <p className="text-sm text-ink-soft">
                ¿Cuánto te daría el banco si pidieras una hipoteca hoy? 3 escenarios.
              </p>
            </a>

            <a
              href="/herramientas"
              className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline"
            >
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">
                Catálogo completo
              </p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">Todas las herramientas</h3>
              <p className="text-sm text-ink-soft">
                Hub de calculadoras propietarias del despacho.
              </p>
            </a>

            <a
              href="/broker-hipotecario"
              className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline"
            >
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">
                Servicio
              </p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">Broker hipotecario</h3>
              <p className="text-sm text-ink-soft">
                Si la subida te aprieta, estudiamos cambiar las condiciones o el banco.
              </p>
            </a>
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
              He programado esta calculadora yo. No se queda en la cuota: también te avisa si la
              hipoteca se llevaría una parte demasiado grande de tus ingresos.
            </p>
            <p className="text-navy-700 leading-relaxed mb-0">
              Si el resultado te dispara avisos críticos, podemos hablar de novación o
              subrogación.{' '}
              <a
                href="/broker-hipotecario"
                className="text-navy-700 hover:text-navy-900 underline font-semibold"
              >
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
            ¿Te preocupa la próxima revisión?
          </h2>
          <p className="text-paper/85 text-lg mb-8 max-w-prose mx-auto">
            Hablemos antes de que llegue. Miro tu hipoteca y te digo si te conviene amortizar,
            pactar con tu banco o cambiar. La decisión depende de tu caso.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href={`${MORTGAGE_FORM_URL}?origen=stress-test-euribor`} variant="gold" size="lg" target="_blank" rel="noopener noreferrer">
              Solicitar análisis con {TONO.shortName} →
            </Button>
            <Button href="/broker-hipotecario" variant="primary" size="lg">
              Ver servicio de broker
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  )
}
