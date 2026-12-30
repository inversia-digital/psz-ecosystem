import type { Metadata } from 'next'
import {
  MORTGAGE_FORM_URL,
  SITE_URLS,
  TONO,
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
  speakableWebPageSchema,
} from '@psz/seo'
import { Button, Container, CredentialBadge, Faq, JsonLd, Section } from '@psz/ui'
import { AnswerCard } from '../_components/AnswerCard'
import { LegalDisclaimer } from '../_components/LegalDisclaimer'
import { SelloPalacios } from '../_components/SelloPalacios'
import { PILLAR_AUTONOMOS, type Fuente } from './content'

const URL = `${SITE_URLS.psz}/hipoteca-autonomos`

const TITLE = 'Hipoteca para autónomos 2027: requisitos y qué piden los bancos'
const DESCRIPTION =
  'Cuántos años de actividad piden, qué ingresos cuentan y qué papeles preparar. Comparativa de cinco bancos y cambios del modelo 130 desde enero de 2027.'

function Fuentes({ items }: { items: ReadonlyArray<Fuente> }) {
  return (
    <p className="text-sm text-ink-muted mt-4">
      {items.length > 1 ? 'Fuentes: ' : 'Fuente: '}
      {items.map((f, i) => (
        <span key={f.url}>
          {i > 0 ? ' · ' : ''}
          <a href={f.url} target="_blank" rel="noopener noreferrer">
            {f.label}
          </a>
        </span>
      ))}
      .
    </p>
  )
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  authors: [{ name: TONO.fullName, url: `${SITE_URLS.psz}/sobre-mi` }],
  creator: `${TONO.fullName} (${TONO.shortName})`,
  publisher: 'Inversia Global Digital, S.L.',
  keywords: [
    'hipoteca autonomos',
    'hipoteca autonomos España',
    'autonomo hipoteca rechazo banco',
    'requisitos hipoteca autonomo',
    'documentacion hipoteca autonomo',
    'bancos hipoteca autonomo',
    'IRPF autonomo hipoteca',
    'rendimiento neto hipoteca autonomo',
    'modulos vs estimacion directa hipoteca',
    'broker hipotecario autonomo',
  ],
  openGraph: {
    type: 'article',
    url: URL,
    siteName: 'psz.es',
    locale: 'es_ES',
    title: TITLE,
    description: DESCRIPTION,
    authors: [TONO.fullName],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
}

const P = PILLAR_AUTONOMOS

export default function HipotecaAutonomosPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', url: SITE_URLS.psz },
          { name: 'Hipoteca autónomos', url: URL },
        ])}
      />
      <JsonLd
        data={articleSchema({
          headline: P.hero.h1,
          description: DESCRIPTION,
          url: URL,
          datePublished: '2026-05-14',
          dateModified: '2026-12-30',
        })}
      />
      <JsonLd data={faqPageSchema([...P.faq])} />
      <JsonLd
        data={speakableWebPageSchema({
          url: URL,
          name: P.hero.h1,
          description: DESCRIPTION,
          cssSelectors: ['h1', '.speakable-summary', 'summary'],
        })}
      />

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
            <span className="text-sm text-paper/85">Hipoteca autónomos</span>
          </nav>

          <p className="text-gold-300 text-sm uppercase tracking-wider mb-3">{P.hero.eyebrow}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-paper leading-tight mb-4">
            {P.hero.h1}
          </h1>
          <p className="speakable-summary text-lg text-paper/85 max-w-3xl mb-6">{P.hero.sub}</p>

          <div className="flex flex-wrap gap-3 mb-8">
            <CredentialBadge
              label="BdE nº"
              value={TONO.credentials.bdeId}
              href={TONO.credentials.bdeUrl}
              hint="verificable"
              className="border-navy-700 bg-navy-800 text-paper"
            />
            <CredentialBadge
              label="Presidente"
              value="ANICI"
              href={SITE_URLS.anici}
              hint="institucional"
              className="border-navy-700 bg-navy-800 text-paper"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <Button href={MORTGAGE_FORM_URL} variant="gold" size="lg" target="_blank" rel="noopener noreferrer">
              Solicitar análisis de caso →
            </Button>
            <Button href="/calculadora-capacidad-endeudamiento" variant="primary" size="lg">
              ¿Cuánto me daría?
            </Button>
          </div>
        </Container>
      </Section>

      <nav aria-label="Tabla de contenidos" className="bg-paper-soft border-b border-navy-100">
        <Container size="lg" className="py-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
            <li><a href="#why-stricter">Por qué más papeles</a></li>
            <li><a href="#requirements">Requisitos mínimos</a></li>
            <li><a href="#documentation">Documentación</a></li>
            <li><a href="#bancos">Qué piden los bancos</a></li>
            <li><a href="#novedad-2027">Modelo 130 en 2027</a></li>
            <li><a href="#anti-opt">Impuestos e hipoteca</a></li>
            <li><a href="#tips">Trucos operativos</a></li>
            <li><a href="#errores">Errores típicos</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </Container>
      </nav>

      <Section tone="paper" padding="md">
        <Container size="md">
          <AnswerCard question={P.answer.question}>{P.answer.text}</AnswerCard>
        </Container>
      </Section>

      <Section id="why-stricter" tone="paper" padding="md" title={P.whyStricter.title}>
        <Container size="md">
          <div className="prose-psz">
            {P.whyStricter.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <Fuentes items={P.whyStricter.sources} />
        </Container>
      </Section>

      <Section id="requirements" tone="soft" padding="md" title={P.requirements.title}>
        <Container size="md">
          <div className="space-y-4">
            {P.requirements.items.map((item, i) => (
              <article
                key={i}
                className="bg-paper-card border border-navy-100 border-l-4 border-l-gold-400 rounded-lg p-5 shadow-soft"
              >
                <h3 className="text-lg font-bold text-navy-800 mb-2">{item.title}</h3>
                <p className="text-ink-soft leading-relaxed">{item.body}</p>
                {item.source ? <Fuentes items={[item.source]} /> : null}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="documentation" tone="paper" padding="md" title={P.documentation.title}>
        <Container size="md">
          <p className="text-lg text-ink-soft mb-6">{P.documentation.intro}</p>
          <ul className="space-y-2 bg-paper-card border border-navy-100 rounded-xl p-6">
            {P.documentation.items.map((item, i) => (
              <li key={i} className="flex gap-3 text-ink-soft">
                <span aria-hidden className="text-gold-500 shrink-0 mt-1">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="bancos" tone="soft" padding="md" title={P.bancos.title}>
        <Container size="md">
          <p className="text-lg text-ink-soft mb-4">{P.bancos.intro}</p>
          <div className="overflow-x-auto bg-paper-card border border-navy-100 rounded-xl">
            <table className="w-full text-sm text-left text-ink-soft">
              <thead className="bg-navy-50 text-navy-800">
                <tr>
                  {P.bancos.headers.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {P.bancos.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-navy-100 align-top">
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="px-4 py-3 font-semibold text-navy-800">{cell}</th>
                      ) : (
                        <td key={i} className="px-4 py-3">{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-lg text-ink-soft mt-6">{P.bancos.outro}</p>
          <Fuentes items={P.bancos.sources} />
        </Container>
      </Section>

      <Section id="novedad-2027" tone="paper" padding="md" title={P.novedad2027.title}>
        <Container size="md">
          <div className="prose-psz">
            {P.novedad2027.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <Fuentes items={P.novedad2027.sources} />
        </Container>
      </Section>

      <Section id="anti-opt" tone="soft" padding="md" title={P.antiOptimization.title}>
        <Container size="md">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-6 text-sm text-amber-900">
            <p className="font-bold mb-1">⚠ Tema delicado — léelo entero antes de decidir</p>
            <p>
              Esto es información operativa, no recomendación fiscal ni jurídica. Las decisiones sobre
              optimización IRPF deben tomarse con tu asesor fiscal colegiado caso por caso.
            </p>
          </div>
          <div className="prose-psz">
            {P.antiOptimization.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </Container>
      </Section>

      <Section id="tips" tone="paper" padding="md" title={P.operationalTips.title}>
        <Container size="md">
          <div className="space-y-3">
            {P.operationalTips.items.map((item, i) => (
              <article
                key={i}
                className="bg-paper-card border border-navy-100 border-l-4 border-l-emerald-400 rounded-lg p-5 shadow-soft"
              >
                <h3 className="text-lg font-bold text-navy-800 mb-2">{item.title}</h3>
                <p className="text-ink-soft leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="errores" tone="soft" padding="md" title={P.mistakes.title}>
        <Container size="md">
          <div className="space-y-3">
            {P.mistakes.items.map((item, i) => (
              <article
                key={i}
                className="bg-paper-card border border-navy-100 border-l-4 border-l-red-400 rounded-lg p-5 shadow-soft"
              >
                <h3 className="text-lg font-bold text-navy-800 mb-2">
                  <span className="text-red-500 mr-2">{i + 1}.</span>
                  {item.title}
                </h3>
                <p className="text-ink-soft leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="paper" padding="sm">
        <Container size="md">
          <LegalDisclaimer variant="mortgage" />
        </Container>
      </Section>

      <Section id="faq" tone="soft" padding="md" title="Preguntas frecuentes sobre hipoteca para autónomos">
        <Container size="md">
          <Faq items={[...P.faq]} />
        </Container>
      </Section>

      <Section tone="paper" padding="md" title="Herramientas y servicios relacionados">
        <Container size="lg">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="/calculadora-capacidad-endeudamiento" className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline">
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">Herramienta</p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">Capacidad de endeudamiento</h3>
              <p className="text-sm text-ink-soft">Calcula tu cuota máxima con tu rendimiento neto mensual.</p>
            </a>
            <a href="/calculadora-hipoteca" className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline">
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">Herramienta</p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">Calculadora de hipoteca</h3>
              <p className="text-sm text-ink-soft">Cuota, intereses, LTV una vez tengas oferta.</p>
            </a>
            <a href="/broker-hipotecario" className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline">
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">Servicio</p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">Broker hipotecario</h3>
              <p className="text-sm text-ink-soft">Para autónomo el broker hace más diferencia que para asalariado.</p>
            </a>
            <a href="/glosario-hipotecario" className="block bg-paper-card border border-navy-100 rounded-xl p-6 hover:border-gold-400 hover:shadow-card transition-all no-underline">
              <p className="text-xs uppercase tracking-wider text-gold-600 font-semibold mb-2">Recurso</p>
              <h3 className="text-lg font-semibold text-navy-800 mb-2">Glosario hipotecario</h3>
              <p className="text-sm text-ink-soft">LTV, TIN, TAE, FEIN, ratio de esfuerzo y más términos.</p>
            </a>
          </div>
        </Container>
      </Section>

      <Section tone="soft" padding="md">
        <Container size="md">
          <SelloPalacios variant="badge" />
        </Container>
      </Section>

      <Section tone="navy" padding="lg">
        <Container size="md" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-paper mb-4">
            ¿Eres autónomo y quieres hipoteca?
          </h2>
          <p className="text-paper/85 text-lg mb-8 max-w-prose mx-auto">
            Miro tu caso completo: tu última renta, tus años de actividad y tus deudas. Te digo qué
            papeles faltan y si es buen momento para pedirla. Primera consulta gratis.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href={MORTGAGE_FORM_URL} variant="gold" size="lg" target="_blank" rel="noopener noreferrer">
              Solicitar análisis →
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
