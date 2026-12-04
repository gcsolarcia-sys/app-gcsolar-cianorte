/*
export default function Depoimentos() {
    return (
        <section id="depoimentos" className="scroll-mt-24 bg-white px-6 py-20">
            <div className="mx-auto max-w-5xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Depoimentos</p>
                <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">O que dizem nossos clientes</h2>

                <div className="mt-10 rounded-2xl border-2 border-dashed border-brand-200 p-10 text-center">
                    <p className="text-gray-600">
                        Os depoimentos de clientes serão incluídos quando forem fornecidos pela GC Solar.
                    </p>
                </div>
            </div>
        </section>
    )
}

*/

// src/components/sections/Depoimentos.tsx
import { depoimentos, resumoAvaliacoes, videosDepoimentos } from '../../data/depoimentos'
import DepoimentoCard from '../ui/DepoimentoCard'
import RatingStars from '../ui/RatingStars'

import DepoimentoVideo from '../ui/DepoimentoVideo'
//import { depoimentos, resumoAvaliacoes, videosDepoimentos } from '../../data/depoimentos'

const MESES = [
    'janeiro',
    'fevereiro',
    'março',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro',
]

/** Converte "2026-12" em "dezembro de 2026". Cai no valor bruto se o formato mudar. */
function formatarReferencia(iso: string) {
    const [ano, mes] = iso.split('-')
    const nomeMes = MESES[Number(mes) - 1]
    return nomeMes && ano ? `${nomeMes} de ${ano}` : iso
}

export default function Depoimentos() {
    const { nota, total, perfilUrl, atualizadoEm } = resumoAvaliacoes
    const notaFormatada = nota.toFixed(1).replace('.', ',')

    return (
        <section
            id="depoimentos"
            aria-labelledby="depoimentos-titulo"
            className="scroll-mt-24 bg-white px-6 py-20"
        >
            <div className="mx-auto max-w-5xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
                    Depoimentos
                </p>
                <h2
                    id="depoimentos-titulo"
                    className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl"
                >
                    O que dizem nossos clientes
                </h2>

                <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <span className="text-4xl font-bold leading-none text-gray-900">
                            {notaFormatada}
                        </span>
                        <div>
                            <RatingStars nota={nota} tamanho="md" />
                            <p className="mt-1.5 text-sm text-gray-600">
                                {total} avaliações no Google
                            </p>
                        </div>
                    </div>

                    <a
                        href={perfilUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-1.5 rounded-lg text-sm font-semibold text-sky-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                    >
                        Ver todas as avaliações no Google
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
                </div>

                {depoimentos.length > 0 && (
                    <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {depoimentos.map((depoimento) => (
                            <DepoimentoCard
                                key={depoimento.id}
                                depoimento={depoimento}
                                href={perfilUrl}
                            />
                        ))}
                    </div>
                )}

                {videosDepoimentos.length > 0 && (
                    <div className="mt-14">
                        <h3
                            id="depoimentos-video-titulo"
                            className="text-center text-xl font-bold text-sky-700"
                        >
                            Depoimentos em vídeo
                        </h3>

                        <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-4 sm:gap-6">
                            {videosDepoimentos.map((video) => (
                                <DepoimentoVideo key={video.id} video={video} />
                            ))}
                        </div>
                    </div>
                )}

                <p className="mt-6 text-xs leading-relaxed text-gray-500">
                    Trechos de avaliações públicas do perfil da GC Solar no Google. Nota e total de
                    avaliações conferidos em {formatarReferencia(atualizadoEm)}. Consulte o perfil
                    para ler os textos integrais.
                </p>
            </div>
        </section>
    )
}