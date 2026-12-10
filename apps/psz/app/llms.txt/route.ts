import { generateLlmsTxt, SITE_URLS } from '@psz/seo'
import { POSTS, isLive } from '../blog/_posts'

/**
 * /llms.txt — endpoint nativo Next.js (App Router) que genera el archivo
 * en server-side a partir del helper centralizado en @psz/seo.
 *
 * Ventaja sobre el .txt estático: si actualizamos datos en
 * packages/seo/src/profile.ts, el llms.txt se regenera automáticamente.
 *
 * 10-dic-2026: se añaden las herramientas que faltaban y el índice del blog,
 * que sale de app/blog/_posts.ts (solo lo ya publicado), para que cada
 * artículo nuevo aparezca aquí sin tocar nada.
 */
export const dynamic = 'force-static'
export const revalidate = 86400 // 24h

const MAS_HERRAMIENTAS = `
## Más herramientas gratis

- /calculadora-gastos-compra: gastos de comprar una vivienda en España por comunidad autónoma: ITP (segunda mano) o IVA + AJD (obra nueva), notaría, registro, gestoría y tasación. Devuelve el ahorro real necesario (entrada + gastos).
- /calculadora-subrogacion-hipoteca: compara los intereses que quedan con el TIN actual frente a un TIN nuevo, descuenta los costes del cambio y calcula el ahorro neto, el ahorro mensual y el punto de equilibrio.
- /test-viabilidad-hipotecaria: con ingresos, deudas, precio, ahorro, plazo, edad y tipo de contrato calcula cuota, ratio de esfuerzo, LTV y edad al vencimiento, y da un veredicto VIABLE / AJUSTADA / DIFÍCIL con los motivos. Orientativo: la concesión depende siempre de la entidad.
- /test-anti-humo-inmobiliario: con precio, alquiler y la rentabilidad anunciada dice si el anuncio enseña la rentabilidad bruta, si está inflada o si es coherente con la neta real.
`

function blogIndex(): string {
  const vivos = POSTS.filter((p) => isLive(p.datePublished)).sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished),
  )
  if (!vivos.length) return ''
  const lineas = vivos.map(
    (p) => `- [${p.title}](${SITE_URLS.psz}/blog/${p.slug}) (${p.datePublished}): ${p.description}`,
  )
  return `\n## Artículos del blog (${vivos.length})\n\n${lineas.join('\n')}\n`
}

export async function GET() {
  return new Response(generateLlmsTxt() + MAS_HERRAMIENTAS + blogIndex(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  })
}
