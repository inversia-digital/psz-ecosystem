import type { Metadata } from 'next'
import { SITE_URLS } from '@psz/seo'
import { Container, Section } from '@psz/ui'

export const metadata: Metadata = {
  title: 'Borrar tu cuenta de la app PSZ',
  description:
    'Cómo pedir que borremos tu cuenta de la app PSZ y tus datos: desde la app o por correo. Lo hacemos en un plazo máximo de 30 días y te lo confirmamos por correo.',
  alternates: { canonical: `${SITE_URLS.psz}/borrar-cuenta` },
  robots: { index: true, follow: true },
}

export default function BorrarCuentaPage() {
  return (
    <main>
      <Section tone="paper" padding="md" title="Borrar tu cuenta de la app PSZ">
        <Container size="md">
          <div className="prose-psz">
            <p>
              La app PSZ es de INVERSIA GLOBAL DIGITAL, S.L. Si tienes una cuenta en la app, puedes
              pedirnos en cualquier momento que la borremos junto con tus datos personales. No tiene
              ningún coste.
            </p>

            <h2>1. Cómo pedirlo</h2>
            <ul>
              <li>
                <strong>Desde la app:</strong> entra en <strong>Tú</strong> y pulsa{' '}
                <strong>Borrar mi cuenta</strong>. Al confirmarlo se cierra la sesión en tus
                móviles.
              </li>
              <li>
                <strong>Por correo, si ya no tienes la app:</strong> escríbenos a{' '}
                <a href="mailto:info@inversiadigital.es?subject=Borrar%20mi%20cuenta%20de%20la%20app%20PSZ">
                  info@inversiadigital.es
                </a>{' '}
                desde el correo con el que te registraste, con el asunto «Borrar mi cuenta de la
                app PSZ».
              </li>
            </ul>

            <h2>2. Qué borramos</h2>
            <ul>
              <li>Tu cuenta: nombre, apellidos, correo y teléfono.</li>
              <li>Los datos que nos hayas dado después, como tu dirección o tu documento de identidad.</li>
              <li>Los mensajes que nos hayas enviado al pedir información sobre un piso.</li>
              <li>Los móviles en los que tenías abierta la sesión y los avisos de la app.</li>
            </ul>
            <p>
              Los cálculos que guardas en <strong>Mis cálculos</strong> no salen de tu teléfono:
              se borran al desinstalar la app.
            </p>

            <h2>3. Qué conservamos y durante cuánto tiempo</h2>
            <p>
              Si has firmado con nosotros un contrato, por ejemplo la compra de un inmueble, la ley
              nos obliga a conservar esa documentación. La guardamos solo durante el plazo legal y
              después la eliminamos.
            </p>

            <h2>4. Plazo y confirmación</h2>
            <p>
              Borramos tu cuenta y tus datos en un plazo máximo de <strong>30 días</strong> desde
              que lo pides, y te lo confirmamos por correo cuando está hecho.
            </p>

            <p>
              Para saber más sobre cómo tratamos tus datos, consulta nuestra{' '}
              <a href="/politica-privacidad">política de privacidad</a>.
            </p>
          </div>
        </Container>
      </Section>
    </main>
  )
}
