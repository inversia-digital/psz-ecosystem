import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URLS, TONO, articleSchema, breadcrumbSchema, faqPageSchema } from '@psz/seo'
import { Button, Container, JsonLd, Section, TelegramCta } from '@psz/ui'
import { ArticleFaq } from '../../_components/ArticleFaq'
import { BarChart } from '../../_components/BarChart'
import { getPostBySlug, isLive } from '../_posts'

export const revalidate = 21600

const SLUG = 'cuanta-hipoteca-puedes-pedir-un-punto-de-tipo'
const URL = `${SITE_URLS.psz}/blog/${SLUG}`
const post = getPostBySlug(SLUG)!

/** CTA con prefill y origen para atribuir el lead a este artículo en el CRM. */
const CTA_HREF = '/solicitar-hipoteca?origen=blog-cuanta-hipoteca-un-punto'

const EL_ESPANOL =
  'https://www.elespanol.com/invertia/observatorios/vivienda/20261205/precio-vivienda-empieza-moderarse-espanoles-vez-margen-comprar-casa/1003744484140_0.html'
const RTVE =
  'https://www.rtve.es/noticias/20261204/precio-vivienda-sube-119-tercer-trimestre-encadena-11-anos-medio-alza/17344289.shtml'
const ECONOMIA_FINANZAS =
  'https://www.economiafinanzas.com/el-banco-de-espana-descarta-una-burbuja-inmobiliaria-pese-a-que-los-precios-suben-un-122-nominal/'

export const metadata: Metadata = {
  title: 'Cuánta hipoteca puedes pedir si el tipo sube un punto',
  description:
    'Con una cuota de 800 € a 30 años, un punto más de tipo te quita unos 22.000 € de préstamo. Ejemplo, tres decisiones y preguntas frecuentes.',
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: post.title,
    description: post.description,
    type: 'article',
    locale: 'es_ES',
    publishedTime: post.datePublished,
    authors: [TONO.fullName],
  },
}

/** Cuota constante de 800 € al mes, 30 años (360 cuotas). Sistema francés. 3 % → 189.750 €; 4 % → 167.566 €. */
const PRESTAMO = [
  { label: 'Tipo del 3 %', value: 189800, highlight: true },
  { label: 'Tipo del 4 %', value: 167600 },
]

const FAQ_ITEMS = [
  {
    question: '¿Cuánta hipoteca me puedo permitir con una cuota de 800 €?',
    answer:
      'A 30 años, unos 190.000 € con un 3 % y unos 168.000 € con un 4 %. Son cifras orientativas: el banco también mira tus ingresos totales, tus deudas y tu estabilidad laboral.',
  },
  {
    question: '¿Cuánta entrada necesito?',
    answer:
      'Lo habitual en el mercado es financiar hasta el 80 % del valor de tasación o compra, el menor, y aportar el resto más impuestos y gastos. Hay vías con mayor financiación, con aval público, según tu perfil y comunidad. Es mejor estudiarlo caso a caso.',
  },
  {
    question: '¿Me conviene un tipo fijo, variable o mixto?',
    answer:
      'Depende de tu horizonte y de tu holgura si la cuota sube. Si no puedes asumir una subida, el fijo o el mixto reducen el riesgo. Si prevés cancelar pronto, el variable puede salir a cuenta.',
  },
  {
    question: '¿Qué pasa con la hipoteca si el euríbor sube?',
    answer:
      'En una hipoteca variable, la cuota se recalcula en cada revisión con el euríbor del periodo. Una subida de un punto es el escenario que debes haber probado antes de firmar.',
  },
  {
    question: '¿Es seguro avalar a un hijo?',
    answer:
      'Es una responsabilidad con todo tu patrimonio. Si puedes, una ayuda directa (regalo o donación) limita tu riesgo. Consúltalo con un abogado antes de firmar.',
  },
]

export default function ArticlePage() {
  if (!isLive(post.datePublished)) notFound()
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', url: SITE_URLS.psz },
          { name: 'Blog', url: `${SITE_URLS.psz}/blog` },
          { name: post.title, url: URL },
        ])}
      />
      <JsonLd
        data={articleSchema({
          headline: post.title,
          description: post.description,
          url: URL,
          datePublished: post.datePublished,
        })}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      <Section tone="navy" padding="lg">
        <Container size="md">
          <p className="text-gold-300 text-sm uppercase tracking-wider mb-3">
            {post.category} · {post.readingTime}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-paper leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-paper/80 mb-4">{post.description}</p>
          <p className="text-sm text-paper/60">
            Por{' '}
            <a href="/sobre-mi" className="text-gold-300 hover:text-gold-200">
              {TONO.shortName}
            </a>
            {' · '}
            <time dateTime={post.datePublished}>
              {new Date(post.datePublished).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
          </p>
        </Container>
      </Section>

      <Section tone="paper" padding="md">
        <Container size="md">
          <article className="prose-psz">
            <p className="text-lg">
              Cuando se habla de tipos de interés, casi siempre se habla de porcentajes. Pero nadie
              compra un porcentaje. Compras un piso con una cuota que pagarás durante treinta años.
            </p>
            <p>
              Así que traduzcamos los tipos a lo que importa:{' '}
              <strong>cuánta casa puedes permitirte con lo que ganas</strong>.
            </p>

            <h2 id="el-ejemplo">El ejemplo: 800 € al mes, 30 años</h2>
            <p>
              Fotocasa plantea el caso de una familia que puede destinar 800 € al mes a la hipoteca, a
              30 años (
              <a href={EL_ESPANOL} rel="noopener" target="_blank">
                El Español
              </a>
              ):
            </p>
            <ul>
              <li>
                Con un tipo del 3 %, el préstamo máximo ronda los <strong>190.000 €</strong>.
              </li>
              <li>
                Con un tipo del 4 %, baja a unos <strong>168.000 €</strong>.
              </li>
            </ul>
            <p>
              He recalculado ambas cifras con la fórmula estándar de la cuota constante (cuota
              francesa) y salen igual, redondeando: unos 189.800 € y 167.600 €.
            </p>
            <blockquote>
              <p>
                <strong>Un solo punto de interés son unos 22.000 € menos de préstamo.</strong> El
                sueldo es el mismo y el banco es el mismo. La casa que puedes comprar, no.
              </p>
            </blockquote>

            <BarChart
              title="Préstamo máximo con una cuota de 800 € al mes, a 30 años"
              unit="€"
              data={PRESTAMO}
              note="Cálculo propio, cuota constante (sistema francés), sin seguros ni comisiones. Cifras redondeadas."
            />

            <p>
              Y la cuota no es lo único que cambia. A 30 años, con un 4 % pagas bastante más en
              intereses totales que con un 3 %. El punto no se nota solo al comprar: se nota todos los
              meses durante décadas.
            </p>
            <p>
              Si quieres probarlo con tus números, tienes las{' '}
              <a href="/herramientas">calculadoras de hipoteca de psz.es</a>.
            </p>

            <h2 id="por-que-ahora">Por qué importa justo ahora</h2>
            <p>Tres datos de esta semana dibujan el contexto:</p>
            <ol>
              <li>
                <strong>Los precios siguen subiendo.</strong> El INE sitúa la subida de la vivienda en
                el 11,9 % interanual en el tercer trimestre de 2026, la menor en casi dos años (
                <a href={RTVE} rel="noopener" target="_blank">
                  RTVE
                </a>
                ).
              </li>
              <li>
                <strong>El Banco de España no ve burbuja, pero sí un problema de acceso.</strong> En
                su Informe de Estabilidad Financiera de otoño, Daniel Pérez Cid, director general de
                Estabilidad Financiera del Banco de España, afirma: «no se detecta a día de hoy una
                burbuja inmobiliaria». Los precios subían un 12,2 % nominal en el segundo trimestre de
                2026 (
                <a href={ECONOMIA_FINANZAS} rel="noopener" target="_blank">
                  Economía Finanzas
                </a>
                ). Además, el organismo prepara para la primera mitad de 2027 un libro blanco sobre
                límites hipotecarios. Conviene seguirlo: puede condicionar cuánto financian los bancos.
              </li>
              <li>
                <strong>Se concederán menos hipotecas.</strong> Fotocasa estima que pasarán de unas
                490.000 en 2026 a unas 440.000 en 2027, un 10 % menos. María Matos, directora de
                Estudios de Fotocasa, lo resume así: muchos hogares ya habían ajustado al máximo su
                presupuesto.
              </li>
            </ol>
            <p>
              Traducido: precios altos, tipos que no ayudan y presupuestos que ya no dan más de sí.
              Quien compre en 2027 tendrá que decidir mejor, no más deprisa.
            </p>

            <h2 id="tres-decisiones">Tres decisiones que sí controlas</h2>
            <h3>1. Calcula con el tipo peor, no con el mejor</h3>
            <p>
              Si tu cuota máxima soportable es 800 €, calcula el préstamo con un punto más de lo que te
              ofrecen hoy.
            </p>
            <ul>
              <li>Si sigues llegando, el margen es real.</li>
              <li>Si no, estás comprando con el mejor escenario y confiando en la suerte.</li>
            </ul>

            <h3>2. Compara fijo, variable y mixto con tu horizonte, no con el titular</h3>
            <ul>
              <li>
                <strong>Variable:</strong> referenciado al euríbor, se revisa y arrastra los
                movimientos del índice.
              </li>
              <li>
                <strong>Fijo:</strong> te da tranquilidad, pero suele salir con un diferencial más alto
                al principio.
              </li>
              <li>
                <strong>Mixto:</strong> reparte el riesgo.
              </li>
            </ul>
            <p>
              Ninguno es el correcto en abstracto. Depende de cuántos años vas a mantener la hipoteca y
              de cuánto margen tiene tu economía si la cuota sube.
            </p>

            <h3>3. Cuidado con resolver la entrada con un aval familiar</h3>
            <p>
              Un aval de un familiar particular no es una ayuda gratuita. Quien avala puede responder
              con todo su patrimonio.
            </p>
            <p>
              Antes de pedir o dar un aval, ponlo por escrito y calcula el peor caso. Si buscas la vía
              pública, repasa los{' '}
              <a href="/blog/aval-ico-2026-requisitos-precio-maximo">requisitos del aval ICO 2026</a>.
            </p>

            <h2 id="para-inversores">Para inversores</h2>
            <p>
              Si compras para alquilar, el mismo punto de tipo tiene otra lectura: cada 22.000 € menos
              de financiación son 22.000 € más de capital propio que inmovilizas.
            </p>
            <p>
              Calcula la rentabilidad neta con la cuota al tipo más alto razonable, no al de la oferta.
              Si no sale con ese tipo, el margen de seguridad es cero.
            </p>

            <ArticleFaq items={FAQ_ITEMS} title="Preguntas frecuentes" />

            <h2 id="que-hacer-ahora">Qué hacer ahora</h2>
            <p>
              Si piensas comprar en 2027, empieza por este ejercicio: fija tu cuota máxima, calcúlala
              con un punto más de tipo y mira el préstamo resultante.
            </p>
            <p>
              ¿Quieres que lo revisemos con tu caso real?{' '}
              <a href={CTA_HREF}>Solicita tu estudio de hipoteca</a>.
            </p>

            <p>
              <em>
                Este artículo es informativo y no sustituye el asesoramiento personalizado. Las cifras
                de tipos son ilustrativas. La concesión de cualquier hipoteca depende de la entidad.
              </em>
            </p>
            <p>
              <strong>{TONO.shortName}</strong>, broker hipotecario nº {TONO.credentials.bdeId} (Banco
              de España) y presidente de ANICI.
            </p>
          </article>

          <TelegramCta className="mt-10" />
        </Container>
      </Section>

      <Section tone="navy" padding="lg">
        <Container size="md" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-paper mb-4">
            ¿Cuánta hipoteca puedes pedir tú? Lo calculamos con tus números
          </h2>
          <p className="text-paper/80 text-lg mb-8 max-w-prose mx-auto">
            Te calculo el préstamo con tu cuota máxima y un punto más de tipo, y si compensa fijo,
            variable o mixto en tu caso. Primera evaluación gratuita y sin compromiso.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href={CTA_HREF} variant="gold" size="lg">
              Solicitar mi estudio de hipoteca →
            </Button>
            <Button href="/herramientas" variant="primary" size="lg">
              Abrir las calculadoras
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  )
}
