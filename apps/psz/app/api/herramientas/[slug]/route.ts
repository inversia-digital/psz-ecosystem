/**
 * Entrada de cálculo de las herramientas para la app de PSZ (encargo #648).
 *
 * POST /api/herramientas/<slug>   cuerpo JSON con los mismos campos que el
 * formulario de la web. Devuelve exactamente lo que devuelve la server action
 * de esa herramienta ({ ok: true, result, _psz_sig?, _psz_ts? } o
 * { ok: false, error }).
 *
 * No hay fórmulas aquí: se llama a la MISMA función que usa la web, así que
 * las cuentas, la lectura de broker y la firma forense son las mismas y no
 * salen del servidor.
 *
 * Los números del JSON se pasan a texto sin separador de miles y con coma
 * decimal («1234,5»), que es lo que entienden todas las herramientas.
 *
 * Propiedad de Inversia Global Digital, S.L.
 */
import { NextRequest, NextResponse } from 'next/server'

import { testAntiHumo } from '../../../test-anti-humo-inmobiliario/actions'
import { calculateRoi } from '../../../calculadora-rentabilidad-inmobiliaria/actions'
import { calculateGastosCompra } from '../../../calculadora-gastos-compra/actions'
import { calculateCapacidad } from '../../../calculadora-capacidad-endeudamiento/actions'
import { calculateMortgage } from '../../../calculadora-hipoteca/actions'
import { calculateComparador } from '../../../comparador-hipoteca-fija-variable-mixta/actions'
import { calculateStressTest } from '../../../calculadora-stress-test-euribor/actions'
import { calculateSubrogacion } from '../../../calculadora-subrogacion-hipoteca/actions'
import { calculateSeguroVida } from '../../../calculadora-seguro-vida-hipoteca/actions'
import { calculateViabilidad } from '../../../test-viabilidad-hipotecaria/actions'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Accion = (prev: null, form: FormData) => Promise<unknown>

const HERRAMIENTAS: Record<string, Accion> = {
  'test-anti-humo-inmobiliario': testAntiHumo as Accion,
  'calculadora-rentabilidad-inmobiliaria': calculateRoi as Accion,
  'calculadora-gastos-compra': calculateGastosCompra as Accion,
  'calculadora-capacidad-endeudamiento': calculateCapacidad as Accion,
  'calculadora-hipoteca': calculateMortgage as Accion,
  'comparador-hipoteca-fija-variable-mixta': calculateComparador as Accion,
  'calculadora-stress-test-euribor': calculateStressTest as Accion,
  'calculadora-subrogacion-hipoteca': calculateSubrogacion as Accion,
  'calculadora-seguro-vida-hipoteca': calculateSeguroVida as Accion,
  'test-viabilidad-hipotecaria': calculateViabilidad as Accion,
}

// Orígenes de la app nativa (Capacitor): Android sirve en https://localhost,
// iOS en capacitor://localhost. Peticiones sin Origin (nativas) también valen.
const ORIGENES_APP = new Set(['capacitor://localhost', 'https://localhost', 'http://localhost'])

// Límite de uso por IP: 60 cálculos cada 10 minutos. Vive en la memoria de
// cada instancia, así que es un freno contra abusos, no un contador exacto.
const VENTANA_MS = 10 * 60 * 1000
const MAX_POR_VENTANA = 60
const usos = new Map<string, number[]>()

function dentroDelLimite(ip: string): boolean {
  const ahora = Date.now()
  const lista = (usos.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS)
  if (lista.length >= MAX_POR_VENTANA) {
    usos.set(ip, lista)
    return false
  }
  lista.push(ahora)
  usos.set(ip, lista)
  if (usos.size > 5000) {
    for (const [k, v] of usos) if (!v.some((t) => ahora - t < VENTANA_MS)) usos.delete(k)
  }
  return true
}

function cabecerasCors(req: NextRequest): Record<string, string> {
  const origen = req.headers.get('origin')
  if (!origen || !ORIGENES_APP.has(origen)) return {}
  return {
    'Access-Control-Allow-Origin': origen,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function responder(req: NextRequest, cuerpo: unknown, status = 200, extra: Record<string, string> = {}) {
  return NextResponse.json(cuerpo, {
    status,
    headers: { 'Cache-Control': 'no-store', ...cabecerasCors(req), ...extra },
  })
}

/** Valor del JSON → texto que entienden los formularios de la web. */
function aTexto(v: unknown): string | null {
  if (v === null || v === undefined) return null
  if (typeof v === 'number') return Number.isFinite(v) ? String(v).replace('.', ',') : null
  if (typeof v === 'boolean') return v ? 'si' : 'no'
  if (typeof v === 'string') return v.slice(0, 200)
  return null
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: cabecerasCors(req) })
}

export async function POST(req: NextRequest, ctx: { params: { slug: string } }) {
  const { slug } = ctx.params
  const accion = HERRAMIENTAS[slug]
  if (!accion) return responder(req, { ok: false, error: 'Herramienta desconocida.' }, 404)

  const origen = req.headers.get('origin')
  if (origen && !ORIGENES_APP.has(origen)) {
    return responder(req, { ok: false, error: 'Origen no permitido.' }, 403)
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'desconocida'
  if (!dentroDelLimite(ip)) {
    return responder(req, { ok: false, error: 'Demasiados cálculos seguidos. Prueba en unos minutos.' }, 429, {
      'Retry-After': '600',
    })
  }

  let datos: unknown
  try {
    datos = await req.json()
  } catch {
    return responder(req, { ok: false, error: 'Cuerpo no válido: se espera JSON.' }, 400)
  }
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    return responder(req, { ok: false, error: 'Cuerpo no válido: se espera un objeto JSON.' }, 400)
  }
  const entradas = Object.entries(datos as Record<string, unknown>)
  if (entradas.length > 40) return responder(req, { ok: false, error: 'Demasiados campos.' }, 400)

  const form = new FormData()
  for (const [clave, valor] of entradas) {
    const t = aTexto(valor)
    if (t !== null && clave.length <= 60) form.append(clave, t)
  }

  try {
    const salida = await accion(null, form)
    return responder(req, salida ?? { ok: false, error: 'Sin resultado.' })
  } catch {
    return responder(req, { ok: false, error: 'No se ha podido calcular.' }, 500)
  }
}
