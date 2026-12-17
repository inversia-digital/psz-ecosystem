import type { Metadata } from 'next'
import { SITE_URLS, breadcrumbSchema, faqPageSchema } from '@psz/seo'
import { Button, Container, Faq, JsonLd, Section } from '@psz/ui'
import { LegalDisclaimer } from '../_components/LegalDisclaimer'
import { PSI_INVERSORES as C } from './content'

const URL = `${SITE_URLS.psz}/personal-shopper-inmobiliario-inversores`

export const metadata: Metadata = {
  title: C.meta.title,
  description: C.meta.description,
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: C.meta.title,
    description: C.meta.description,
    type: 'website',
    locale: 'es_ES',
  },
}

const LINK = 'text-navy-700 hover:text-navy-900 underline'

/** Pinta en negrita los fragmentos entre ** del texto aprobado. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  )
}

const NOT_FOR_LINK = 'guía de hipoteca para primera vivienda'

export default function PersonalShopperInversoresPage() {
  const [notForBefore, notForAfter] = C.audience.notFor.split(NOT_FOR_LINK)

  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', url: SITE_URLS.psz },
          { name: C.hero.h1, url: URL },
        ])}
      />
      <JsonLd data={faqPageSchema(C.faq)} />

      <Section tone="navy" padding="lg">
        <Container size="lg">
          <h1 className="max-w-4xl text-4xl md:text-6xl font-bold text-paper mb-6 leading-tight">
            {C.hero.h1}
          </h1>
          <p className="max-w-2xl text-xl text-paper/80 mb-8 leading-relaxed">{C.hero.sub}</p>
          <Button href="/contacto" variant="gold" size="lg">
            {C.hero.cta}
          </Button>
        </Container>
      </Section>

      <Section id="que-hago" tone="paper" title={C.steps.title}>
        <Container size="lg">
          <ol className="grid md:grid-cols-2 gap-4">
            {C.steps.items.map((s, i) => (
              <li key={s.title} className="flex gap-5 bg-paper-soft p-5 rounded-lg border border-navy-100">
                <span aria-hidden className="text-3xl font-bold text-gold-500 shrink-0 w-8">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{s.title}</h3>
                  <p className="text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section id="problemas" tone="soft" title={C.problems.title} lead={C.problems.intro}>
        <Container size="lg">
          <div className="grid md:grid-cols-2 gap-6">
            {C.problems.items.map((p) => (
              <article
                key={p.title}
                className="bg-paper-card rounded-xl border border-navy-100 p-6 shadow-soft md:last:odd:col-span-2"
              >
                <h3 className="text-xl font-semibold mb-3 text-navy-800">{p.title}</h3>
                <p className="text-ink-soft">{p.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="reforma-financiada" tone="paper" title={C.renovation.title}>
        <Container size="md">
          <div className="space-y-4 text-lg text-ink-soft leading-relaxed mb-8">
            {C.renovation.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {C.renovation.items.map((r) => (
              <div key={r.title} className="bg-paper-soft rounded-lg p-5 border border-navy-100">
                <p className="text-ink-soft">
                  <strong className="text-navy-800">{r.title}</strong> {r.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="arras" tone="navy" title={C.deposit.title} lead={C.deposit.intro}>
        <Container size="md">
          <ul className="space-y-4 mb-8">
            {C.deposit.items.map((d) => (
              <li key={d} className="flex gap-3 text-lg text-paper/90">
                <span aria-hidden className="text-gold-300 font-bold">
                  ✓
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <p className="text-paper/80 leading-relaxed">{C.deposit.closing}</p>
        </Container>
      </Section>

      <Section id="interlocutor" tone="paper" title={C.contact.title}>
        <Container size="md">
          <p className="text-lg text-ink-soft leading-relaxed">{C.contact.body}</p>
        </Container>
      </Section>

      <Section id="financiacion" tone="soft" title={C.financing.title}>
        <Container size="md">
          <p className="text-lg text-ink-soft leading-relaxed">{C.financing.body}</p>
        </Container>
      </Section>

      <Section id="despues" tone="paper" title={C.after.title}>
        <Container size="lg">
          <div className="grid md:grid-cols-3 gap-6">
            {C.after.items.map((a) => (
              <article key={a.title} className="bg-paper-soft rounded-xl border border-navy-100 p-6">
                <p className="text-ink-soft">
                  <strong className="text-navy-800">{a.title}</strong> {a.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="para-quien" tone="soft" title={C.audience.title}>
        <Container size="md">
          <ul className="space-y-3 mb-8">
            {C.audience.items.map((a) => (
              <li key={a} className="flex gap-3 text-lg text-ink-soft">
                <span aria-hidden className="text-gold-600 font-bold">
                  ✓
                </span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
          <p className="bg-paper-card border border-navy-100 rounded-lg p-5 text-ink-soft">
            <Rich text={notForBefore ?? ''} />
            <a href="/hipoteca-primera-vivienda" className={LINK}>
              {NOT_FOR_LINK}
            </a>
            {notForAfter}
          </p>
        </Container>
      </Section>

      <Section id="cuanto-cuesta" tone="paper" title={C.fees.title}>
        <Container size="md">
          <div className="space-y-4 text-lg text-ink-soft leading-relaxed">
            {C.fees.paragraphs.map((p) => (
              <p key={p}>
                <Rich text={p} />
              </p>
            ))}
            <p>
              <a href="/tarifas-y-comisiones" className={LINK}>
                {C.fees.link}
              </a>
            </p>
          </div>
        </Container>
      </Section>

      <Section id="faq" tone="soft" title={C.faqTitle}>
        <Container size="md">
          <Faq items={C.faq} />
        </Container>
      </Section>

      <Section tone="paper" padding="sm">
        <Container size="md" className="space-y-4">
          <LegalDisclaimer variant="investment" />
          <LegalDisclaimer variant="mortgage" />
        </Container>
      </Section>

      <Section tone="navy" padding="lg">
        <Container size="md" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-paper mb-4">{C.closing.title}</h2>
          <p className="text-paper/80 text-lg mb-8 max-w-prose mx-auto">{C.closing.body}</p>
          <Button href="/contacto" variant="gold" size="lg">
            {C.closing.cta}
          </Button>
        </Container>
      </Section>
    </main>
  )
}
