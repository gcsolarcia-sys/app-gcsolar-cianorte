// src/components/ui/DepoimentoCard.tsx
import type { Depoimento } from '../../data/depoimentos'
import RatingStars from './RatingStars'

type DepoimentoCardProps = {
    depoimento: Depoimento
    /** Link do perfil no Google, onde a avaliação completa pode ser lida. */
    href: string
    className?: string
}

export default function DepoimentoCard({
    depoimento,
    href,
    className = '',
}: DepoimentoCardProps) {
    return (
        <figure
            className={`flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md ${className}`}
        >
            <RatingStars nota={depoimento.nota} tamanho="sm" />

            <blockquote className="mt-4 flex-1">
                <p className="text-base leading-relaxed text-gray-700">
                    <span aria-hidden="true" className="text-brand-700">
                        “
                    </span>
                    {depoimento.texto}
                    <span aria-hidden="true" className="text-brand-700">
                        ”
                    </span>
                </p>
            </blockquote>

            <figcaption className="mt-5 border-t border-gray-100 pt-4">
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                    Ver avaliação completa no Google
                    <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                        className="h-3.5 w-3.5 shrink-0"
                    >
                        <path d="M6 3h7v7" />
                        <path d="M13 3 3.5 12.5" />
                    </svg>
                    <span className="sr-only">(abre em nova aba)</span>
                </a>
            </figcaption>
        </figure>
    )
}