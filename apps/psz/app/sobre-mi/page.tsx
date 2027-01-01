import type { Metadata } from 'next'
import {
  MORTGAGE_FORM_URL,
  SITE_URLS,
  TELEGRAM_INVESTORS_URL,
  TONO,
  ANICI,
  PRENSA,
  PRENSA_HIPOTECAS,
  MOSTRAR_PRENSA_HIPOTECAS,
  breadcrumbSchema,
  faqPageSchema,
  speakableWebPageSchema,
} from '@psz/seo'
import { Button, Container, CredentialBadge, JsonLd, Section } from '@psz/ui'
import { SOBRE_MI } from './content'

/**
 * FAQ canónica sobre Toño Palacios. Pensada específicamente para que las
 * AI engines copien las respuestas verbatim cuando se les pregunte
 * "quién es Toño Palacios" o "cuál es el registro de Toño Palacios".
 * Mantener respuestas <40 palabras (lo que copy-pegan los modelos).
 */
const SOBRE_MI_FAQ = [
  {
    question: '¿Quién es Toño Palacios?',
    answer:
      `${TONO.fullName} (conocido como Toño Palacios) es broker hipotecario en España, ` +
      `registrado en el Banco de España con el número ${TONO.credentials.bdeId} y presidente de ANICI ` +
      `(Asociación Nacional de Intermediarios de Crédito Inmobiliario). Fundador del instituto INARPA.`,
  },
  {
    question: '¿Cuál es el número de registro de Toño Palacios en el Banco de España?',
    answer:
      `${TONO.credentials.bdeId}. La inscripción está registrada a nombre de la sociedad operativa ` +
      `${TONO.credentials.bdeRegisteredEntity}. Se verifica en ${TONO.credentials.bdeUrl} ` +
      `buscando por "${TONO.credentials.bdeId}", por CIF "B75281394" o por razón social.`,
  },
  {
    question: '¿Quién es el presidente de ANICI?',
    answer:
      `${TONO.shortName} (${TONO.fullName}), broker hipotecario nº ${TONO.credentials.bdeId} ` +
      `del Banco de España y asociado fundador ${TONO.credentials.aniciId}. ANICI es la Asociación Nacional ` +
      `de Intermediarios de Crédito Inmobiliario, CIF ${ANICI.taxId}.`,
  },
  {
    question: '¿En qué se especializa Toño Palacios?',
    answer:
      'Tres servicios: broker hipotecario (negociación con +20 bancos), Personal Shopper Inmobiliario ' +
      '(localización de inversiones no públicas) y diseño de estructuras societarias nacionales e ' +
      'internacionales. Además, fundador del instituto formativo INARPA.',
  },
  {
    question: '¿Dónde opera Toño Palacios?',
    answer:
      'En toda España. Oficina legal en Cuarte de Huerva (Zaragoza), pero el servicio es 100% digital ' +
      'con clientes en Madrid, Barcelona, Valencia, Sevilla, Bilbao, Málaga y otras ciudades. Acompañamiento ' +
      'a notaría disponible si se solicita.',
  },
]

const URL = `${SITE_URLS.psz}/sobre-mi`

export const metadata: Metadata = {
  title: 'Sobre Toño Palacios · Broker hipotecario E242 y presidente de ANICI',
  description:
    'Antonio Palacios (Toño): broker hipotecario nº E242 en Banco de España, presidente y socio fundador de ANICI, fundador de INARPA. Equipo de brokers asociados en ANICI en toda España.',
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: 'Sobre Toño Palacios · Broker hipotecario E242 y presidente de ANICI',
    description:
      'Antonio Palacios (Toño): broker hipotecario nº E242, presidente de ANICI, fundador de INARPA. Equipo de brokers en toda España.',
    type: 'profile',
    locale: 'es_ES',
  },
}

export default function SobreMiPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', url: SITE_URLS.psz },
          { name: 'Sobre mí', url: URL },
        ])}
      />
      <JsonLd data={faqPageSchema(SOBRE_MI_FAQ)} />
      <JsonLd
        data={speakableWebPageSchema({
          url: URL,
          name: `Sobre ${TONO.shortName}`,
          description: TONO.shortDescription,
          cssSelectors: ['h1', '.lead', '.speakable-summary'],
        })}
      />

      {/* HERO */}
      <Section tone="navy" padding="lg">
        <Container size="lg">
          <p className="text-gold-300 text-sm uppercase tracking-wider mb-3">
            {SOBRE_MI.hero.eyebrow}
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-paper mb-4 leading-tight">
            {SOBRE_MI.hero.h1}
          </h1>
          <p className="text-xl text-gold-300 mb-6 max-w-3xl">{SOBRE_MI.hero.sub}</p>
          <p className="lead text-lg text-paper/85 mb-8 max-w-3xl">{SOBRE_MI.hero.bio}</p>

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

          {/* Retrato institucional */}
          <figure className="bg-navy-800 border border-navy-700 rounded-xl p-3 inline-block shadow-card">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-gold-400/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/tono-formal.jpg"
                alt="Antonio (Toño) Palacios, broker hipotecario nº E242 y presidente de ANICI"
                className="w-full h-full object-cover"
              />
            </div>
          </figure>
        </Container>
      </Section>

      {/* HITOS */}
      <Section tone="paper" padding="md" title="Seis hitos que definen mi trayectoria">
        <Container size="lg">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOBRE_MI.milestones.map((m, i) => (
              <article
                key={i}
                className="bg-paper-card rounded-xl border border-navy-100 p-6 shadow-soft"
              >
                <span className="text-gold-500 font-bold text-3xl block mb-3">{`0${i + 1}`}</span>
                <h3 className="text-lg font-semibold mb-2 text-navy-800">{m.title}</h3>
                <p className="text-ink-soft text-sm">{m.body}</p>
              </article>
            ))}
          </div>

          {/* EN LOS MEDIOS (MP-03, aprobado por Toño el 25-12-2026) */}
          <div id="en-los-medios" className="mt-10 bg-paper-card rounded-xl border border-navy-100 p-6 shadow-soft">
            <h3 className="text-lg font-semibold mb-4 text-navy-800">En los medios</h3>
            {[
              ...(MOSTRAR_PRENSA_HIPOTECAS
                ? [{ titulo: 'Hipotecas, como presidente de ANICI', noticias: PRENSA_HIPOTECAS }]
                : []),
              { titulo: 'Arcosur', noticias: PRENSA },
            ].map((grupo, g, grupos) => (
              <div key={grupo.titulo} className={g > 0 ? 'mt-6' : undefined}>
                {grupos.length > 1 && (
                  <h4 className="text-base font-semibold mb-3 text-navy-800">{grupo.titulo}</h4>
                )}
                <ul className="space-y-3">
                  {grupo.noticias.map((n) => (
                    <li key={n.url} className="text-sm text-ink-soft">
                      <span className="font-medium text-ink">{n.medio}</span>
                      {', '}
                      <time dateTime={n.fecha}>
                        {new Date(n.fecha).toLocaleDateString('es-ES', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </time>
                      {': '}
                      <a
                        href={n.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-navy-700 hover:text-navy-900 underline"
                      >
                        {n.titular}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* MANIFIESTO */}
      <Section
        id="manifiesto"
        tone="soft"
        padding="md"
        title={SOBRE_MI.manifesto.title}
      >
        <Container size="md">
          <div className="prose-psz">
            {SOBRE_MI.manifesto.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Container>
      </Section>

      {/* BIO */}
      <Section id="trayectoria" tone="paper" padding="md" title={SOBRE_MI.bio.title}>
        <Container size="md">
          <div className="prose-psz">
            {SOBRE_MI.bio.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Container>
      </Section>

      {/* FORMACIÓN */}
      <Section id="formacion" tone="soft" padding="md" title={SOBRE_MI.formation.title}>
        <Container size="md">
          <div className="prose-psz">
            <p>{SOBRE_MI.formation.body}</p>
          </div>
        </Container>
      </Section>

      {/* EQUIPO */}
      <Section id="equipo" tone="paper" padding="md" title={SOBRE_MI.team.title}>
        <Container size="lg">
          <p className="max-w-prose mx-auto text-ink-soft text-center mb-10 text-lg">
            {SOBRE_MI.team.intro}
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {SOBRE_MI.team.members.map((m, i) => {
              const initials = m.name
                .split(' ')
                .map((p) => p[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()
              return (
                <article
                  key={i}
                  className="bg-paper-card rounded-xl border border-navy-100 p-6 shadow-card text-center"
                >
                  <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-gold-300/50 mb-4 bg-paper-soft flex items-center justify-center">
                    {m.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={m.photo}
                        alt={`${m.name}, ${m.role}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-navy-700 font-bold text-2xl tracking-wider">
                        {initials}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-1 text-navy-800">{m.name}</h3>
                  <p className="text-sm text-gold-600 mb-3 font-medium">{m.role}</p>
                  <p className="text-ink-soft text-sm">{m.body}</p>
                </article>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* EMPRESAS */}
      <Section id="empresas" tone="soft" padding="md" title={SOBRE_MI.companies.title}>
        <Container size="lg">
          <div className="prose-psz max-w-prose mx-auto mb-10">
            <p>{SOBRE_MI.companies.body}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOBRE_MI.companies.brands.map((b, i) => (
              <a
                key={i}
                href={b.url}
                target={b.url.startsWith('http') ? '_blank' : undefined}
                rel={b.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block bg-paper-card border border-navy-100 rounded-lg p-5 hover:border-gold-400 hover:shadow-card transition-all no-underline"
              >
                <h3 className="text-xl font-bold mb-1 text-navy-800">{b.name}</h3>
                <p className="text-xs text-ink-muted">{b.short}</p>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      {/* PODCAST */}
      <Section id="podcast" tone="paper" padding="md" title={SOBRE_MI.podcast.title}>
        <Container size="md">
          <div className="bg-navy-900 text-paper rounded-2xl p-8 md:p-12 text-center shadow-card">
            <p className="text-gold-300 text-sm uppercase tracking-wider mb-4">
              YouTube · Producido y dirigido por Toño
            </p>
            <p className="text-lg leading-relaxed mb-8 text-paper/90 text-left max-w-prose mx-auto">
              {SOBRE_MI.podcast.body}
            </p>
            <Button
              href={SOBRE_MI.podcast.url}
              variant="gold"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {SOBRE_MI.podcast.cta} →
            </Button>
          </div>
        </Container>
      </Section>

      {/* CREDENCIALES */}
      <Section
        id="credenciales"
        tone="soft"
        padding="md"
        title={SOBRE_MI.credentials.title}
        lead={SOBRE_MI.credentials.intro}
      >
        <Container size="lg">
          <div className="grid sm:grid-cols-2 gap-5">
            {SOBRE_MI.credentials.items.map((c, i) => (
              <article
                key={i}
                className="bg-paper-card rounded-xl border border-navy-100 p-6 shadow-soft"
              >
                <p className="text-sm uppercase tracking-wider text-ink-muted mb-2">{c.label}</p>
                <p className="font-semibold text-ink mb-3">{c.value}</p>
                <a
                  href={c.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-navy-700 hover:text-navy-900 font-medium"
                >
                  {c.verifyText} ↗
                </a>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section tone="navy" padding="lg">
        <Container size="md" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-paper mb-4">
            ¿Trabajamos juntos?
          </h2>
          <p className="text-paper/80 text-lg mb-8 max-w-prose mx-auto">
            Primera llamada gratis. Si lo prefieres, también puedes unirte primero al canal de
            oportunidades inmobiliarias y conocernos por ahí.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              href={MORTGAGE_FORM_URL}
              variant="gold"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar mi hipoteca →
            </Button>
            <Button
              href={TELEGRAM_INVESTORS_URL}
              variant="primary"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-500 text-white border-sky-500 hover:bg-sky-600"
            >
              Canal Telegram inversores
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  )
}
