/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Permitir importar packages locales del monorepo sin pre-compilarlos
  transpilePackages: ['@psz/ui', '@psz/seo', '@psz/design-system'],
  experimental: {
    // optimizePackageImports mejora tree-shaking en imports masivos
    optimizePackageImports: ['@psz/ui'],
  },
  // Headers de seguridad reforzados (anti-clickjacking, anti-XSS, anti-MITM,
  // anti-scraping moderado y compatible con AI Overviews / SEO normal)
  async headers() {
    // CSP que permite los proveedores que usamos: Vercel Analytics + Speed Insights,
    // Google Tag Manager + GA4, PostHog Cloud EU, fuentes Google (Inter).
    // Si más adelante añadimos Stripe.js, Resend o cualquier dominio externo,
    // hay que añadirlo aquí.
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.vercel-scripts.com https://*.googletagmanager.com https://*.google-analytics.com https://eu.i.posthog.com https://*.posthog.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https: ",
      "connect-src 'self' https://jarvis.psz.es https://*.vercel-insights.com https://vitals.vercel-insights.com https://*.google-analytics.com https://eu.i.posthog.com https://*.posthog.com https://*.ingest.sentry.io",
      "frame-src 'self' https://www.googletagmanager.com",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      // Solo el propio dominio: el funnel envía a /api/solicitar y este reenvía en
      // servidor al CRM (crm.psz.es/capta/ingest). crm.hipobrokers.com ya no recibe nada.
      "form-action 'self'",
      'upgrade-insecure-requests',
    ].join('; ')

    const cspEmbebible = csp.replace(
      "frame-ancestors 'none'",
      "frame-ancestors 'self' https://campus.inarpa.es https://activos.psz.es https://beta.activos.psz.es",
    )

    return [
      {
        // Las cuatro calculadoras del kit de viabilidad del campus de INARPA.
        source: '/:path(calculadora-(?:rentabilidad-inmobiliaria|capacidad-endeudamiento|stress-test-euribor|gastos-compra))',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'Content-Security-Policy', value: cspEmbebible },
        ],
      },
      {
        // Todo menos la calculadora de rentabilidad, que se embebe en el campus de
        // INARPA y en activos.psz.es (una sola calculadora para el grupo, 4-sep-2026).
        source: '/:path((?!calculadora-(?:rentabilidad-inmobiliaria|capacidad-endeudamiento|stress-test-euribor|gastos-compra)).*)',
        headers: [
          // Seguridad básica (ya existían)
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },

          // Anti-clickjacking — denegamos embed en iframes incluso desde otros sitios
          { key: 'X-Frame-Options', value: 'DENY' },

          // HSTS — forzar HTTPS durante 1 año, incluyendo subdominios. Preload-ready
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },

          // Aislamiento de cross-origin
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Cross-Origin-Resource-Policy', value: 'same-site' },

          // CSP definida arriba
          { key: 'Content-Security-Policy', value: csp },

          // Bloquear FLoC / Topics API (privacidad y cumplimiento RGPD)
          { key: 'Permissions-Policy', value: 'interest-cohort=(), browsing-topics=()' },

          // Anti-MIME-sniffing reforzado
          { key: 'X-Download-Options', value: 'noopen' },

          // Aviso copyright (no técnico, pero queda en headers)
          { key: 'X-Copyright', value: '© Inversia Global Digital S.L. - Todos los derechos reservados' },
        ],
      },
      {
        // Archivos legales: que no se embeban en iframe + sin caché agresiva
        source: '/(aviso-legal|politica-privacidad|cookies|terminos|tarifas-y-comisiones|reclamaciones|informacion-pre-contractual|codigo-de-conducta|disclaimer-estructuras-internacionales)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, must-revalidate' },
          { key: 'X-Robots-Tag', value: 'index, follow, noarchive' },
        ],
      },
      {
        source: '/llms.txt',
        headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }],
      },
    ]
  },

  // psz.es/cita: página para reservar cita con Toño (8-dic-2026). La sirve JARVIS
  // (jarvis.psz.es/cita/), que mira huecos libres en su Google Calendar y crea la cita.
  async rewrites() {
    return [{ source: '/cita', destination: 'https://jarvis.psz.es/cita/' }]
  },

  // 301 redirects desde URLs antiguas del WordPress al nuevo Next.js.
  // Importantes para preservar SEO al hacer el cutover DNS.
  async redirects() {
    return [
      // Servicio de Atención a la Clientela (Ley 10/2025): la página es /reclamaciones;
      // estos alias evitan 404 a quien busque la ruta habitual.
      { source: '/atencion-al-cliente', destination: '/reclamaciones', permanent: true },
      { source: '/atencion-a-la-clientela', destination: '/reclamaciones', permanent: true },
      { source: '/atencion-clientela', destination: '/reclamaciones', permanent: true },
      { source: '/sac', destination: '/reclamaciones', permanent: true },

      // Servicios — redirigen al pillar nacional o a su sección
      // La página del servicio no existe todavía: lleva al artículo. Quitar cuando se cree.
      { source: '/personal-shopper-inmobiliario-zaragoza', destination: '/blog/personal-shopper-inmobiliario-para-inversores', permanent: false },
      { source: '/psi', destination: '/sobre-mi#equipo', permanent: true },
      { source: '/reunificar-deudas', destination: '/broker-hipotecario#tipos', permanent: true },
      { source: '/eliminar-aval', destination: '/broker-hipotecario#tipos', permanent: true },

      // Oportunidades — redirigen al canal Telegram (intención del usuario)
      {
        source: '/oportunidades',
        destination: 'https://t.me/+SB3qrIEnuScxNjgy',
        permanent: true,
        basePath: false,
      },
      {
        source: '/oportunidades-de-inversion-inmobiliaria',
        destination: 'https://t.me/+SB3qrIEnuScxNjgy',
        permanent: true,
        basePath: false,
      },
      {
        source: '/oportunidad-flip-alicante',
        destination: 'https://t.me/+SB3qrIEnuScxNjgy',
        permanent: true,
        basePath: false,
      },

      // Página obsoleta de gestión logística — redirige al aviso legal
      { source: '/gestion-logistica', destination: '/aviso-legal', permanent: true },

      // Confirmaciones de alta — al home
      { source: '/alta-confirmada', destination: '/', permanent: false },
    ]
  },
}

export default nextConfig
