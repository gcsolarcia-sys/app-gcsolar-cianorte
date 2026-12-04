// src/components/ui/RatingStars.tsx

type RatingStarsProps = {
    /** Nota de 0 a 5. Aceita decimal (ex.: 4.7) para médias futuras. */
    nota: number
    tamanho?: 'sm' | 'md'
    className?: string
}

const TAMANHOS = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
} as const

function IconeEstrela({ className }: { className: string }) {
    return (
        <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            className={className}
        >
            <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.2l-4.94 2.62.94-5.51-4-3.9 5.53-.8L10 1.6z" />
        </svg>
    )
}

export default function RatingStars({
    nota,
    tamanho = 'md',
    className = '',
}: RatingStarsProps) {
    const tamanhoClasse = TAMANHOS[tamanho]
    const notaSegura = Math.min(5, Math.max(0, nota))
    const percentualPreenchido = (notaSegura / 5) * 100

    const estrelas = Array.from({ length: 5 }, (_, indice) => (
        <IconeEstrela key={indice} className={`${tamanhoClasse} shrink-0`} />
    ))

    return (
        <div
            role="img"
            aria-label={`${notaSegura.toFixed(1).replace('.', ',')} de 5 estrelas`}
            className={`inline-flex items-center ${className}`}
        >
            <div className="relative inline-flex text-gray-200">
                {estrelas}
                <div
                    className="absolute inset-y-0 left-0 overflow-hidden text-amber-400"
                    style={{ width: `${percentualPreenchido}%` }}
                >
                    <div className="flex w-max">{estrelas}</div>
                </div>
            </div>
        </div>
    )
}