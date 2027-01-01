import type { ReactNode } from 'react'
import { cn } from './cn'

export interface FaqEntry {
  question: string
  answer: string
  /** Nodo opcional que se renderiza al final del último párrafo de la respuesta (inline). */
  extra?: ReactNode
  /**
   * Versión visible de la respuesta (por ejemplo, con enlaces). Si existe, se pinta en lugar
   * de `answer`; `answer` sigue siendo el texto de los datos FAQPage y debe decir lo mismo.
   */
  answerNode?: ReactNode
}

interface FaqProps {
  items: FaqEntry[]
  className?: string
}

/**
 * Bloque FAQ con elementos <details>/<summary> nativos.
 * Accesible, sin JS, accordion automático.
 * Acompañar con FAQPage schema (ver `faqPageSchema` en @psz/seo).
 *
 * Si un item tiene `extra`, se renderiza inline al final del último párrafo
 * de la respuesta (separado por un espacio). Útil para añadir un trigger
 * de modal sin reescribir el contenido.
 */
export function Faq({ items, className }: FaqProps) {
  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item, i) => {
        const paragraphs = item.answer.split('\n\n')
        return (
          <details
            key={i}
            className="group rounded-lg border border-navy-100 bg-paper-card p-5 shadow-soft transition-shadow hover:shadow-card open:shadow-card"
          >
            <summary className="cursor-pointer list-none font-semibold text-ink flex items-start justify-between gap-4">
              <span>{item.question}</span>
              <span
                aria-hidden
                className="text-gold-500 text-2xl leading-none transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <div className="mt-4 text-ink-soft leading-relaxed prose-psz">
              {item.answerNode ? (
                <p className="mb-3 last:mb-0">{item.answerNode}</p>
              ) : paragraphs.map((para, j) => {
                const isLast = j === paragraphs.length - 1
                return (
                  <p key={j} className="mb-3 last:mb-0">
                    {para}
                    {isLast && item.extra && (
                      <>
                        {' '}
                        {item.extra}
                      </>
                    )}
                  </p>
                )
              })}
            </div>
          </details>
        )
      })}
    </div>
  )
}
