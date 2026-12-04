// src/components/ui/ProjetoCard.tsx
import type { Projeto } from '../../data/projetos'

type ProjetoCardProps = {
    projeto: Projeto
    onAbrir: (projeto: Projeto) => void
}

export default function ProjetoCard({ projeto, onAbrir }: ProjetoCardProps) {
    return (
        <button
            type="button"
            onClick={() => onAbrir(projeto)}
            aria-label={`Assistir ao vídeo ${projeto.titulo}`}
            className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl bg-gray-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
            {projeto.poster ? (
                <img
                    src={projeto.poster}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-105"
                />
            ) : (
                <span className="absolute inset-0 bg-gradient-to-br from-brand-700 to-gray-900" />
            )}

            <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />

            <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-gray-900 shadow-lg motion-safe:transition motion-safe:group-hover:scale-110">
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        focusable="false"
                        className="ml-0.5 h-6 w-6"
                    >
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
                    </svg>
                </span>
            </span>

            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 text-left text-sm font-semibold text-white">
                {projeto.titulo}
            </span>
        </button>
    )
}