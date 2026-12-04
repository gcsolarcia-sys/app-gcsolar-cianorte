// src/components/sections/Projetos.tsx
import { useCallback, useState } from 'react'
import { projetos } from '../../data/projetos'
import type { Projeto } from '../../data/projetos'
import ProjetoCard from '../ui/ProjetoCard'
import VideoModal from '../ui/VideoModal'

export default function Projetos() {
    const [aberto, setAberto] = useState<Projeto | null>(null)

    const abrir = useCallback((projeto: Projeto) => setAberto(projeto), [])
    const fechar = useCallback(() => setAberto(null), [])

    if (projetos.length === 0) return null

    return (
        <section
            id="projetos"
            aria-labelledby="projetos-titulo"
            className="scroll-mt-24 bg-gray-50 px-6 py-20"
        >
            <div className="mx-auto max-w-5xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">
                    Projetos
                </p>
                <h2
                    id="projetos-titulo"
                    className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl"
                >
                    Obras que já saíram do papel
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600">
                    Instalações realizadas pela GC Solar em Cianorte e região. Toque em um
                    vídeo para assistir.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
                    {projetos.map((projeto) => (
                        <ProjetoCard key={projeto.id} projeto={projeto} onAbrir={abrir} />
                    ))}
                </div>
            </div>

            {aberto && <VideoModal projeto={aberto} onClose={fechar} />}
        </section>
    )
}