import { ImageResponse } from 'next/og'
import { brandMarkDataUri } from './_components/BrandMark'

export const runtime = 'edge'
export const alt = 'Toño Palacios, broker hipotecario nº E242 en España'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/**
 * OG image por defecto de psz.es (portada y páginas sin imagen propia).
 * Sustituye a /og-default.jpg, que el layout citaba pero no existía (404).
 * Mismo estilo que las OG de las calculadoras.
 */
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #0F1B2D 0%, #1A2D4A 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 80px',
          fontFamily: 'sans-serif',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              padding: '6px 16px',
              background: '#C8A852',
              color: '#0F1B2D',
              fontWeight: 700,
              fontSize: 18,
              borderRadius: 4,
              letterSpacing: 1,
            }}
          >
            PSZ.ES
          </div>
          <div style={{ fontSize: 18, color: '#C8A852', letterSpacing: 1 }}>
            Registrado en el Banco de España
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -1.5,
            }}
          >
            Broker hipotecario
            <br />
            nº E242 en España
          </div>
          <div
            style={{
              fontSize: 28,
              color: 'rgba(255,255,255,0.78)',
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            Estudio gratuito de tu hipoteca en toda España.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid rgba(200,168,82,0.4)',
            paddingTop: 24,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img width={52} height={52} alt="" src={brandMarkDataUri({ size: 52, bg: 'dark', registry: false })} style={{ marginBottom: 14 }} />
            <div style={{ fontSize: 24, fontWeight: 700 }}>Toño Palacios</div>
            <div style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)' }}>
              Broker hipotecario nº E242 · Presidente de ANICI
            </div>
          </div>
          <div style={{ fontSize: 22, color: '#C8A852', fontWeight: 600 }}>psz.es</div>
        </div>
      </div>
    ),
    { ...size },
  )
}
