// src/components/ui/DepoimentoVideo.tsx
import { useEffect, useRef, useState } from 'react'
import type { DepoimentoVideo as VideoDepoimento } from '../../data/depoimentos'

type DepoimentoVideoProps = {
    video: VideoDepoimento
}

export default function DepoimentoVideo({ video }: DepoimentoVideoProps) {
    const [tocando, setTocando] = useState(false)
    const [erro, setErro] = useState(false)
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        if (!tocando) return
        // play() precisa ser chamado após o clique. O catch evita erro não tratado
        // quando o navegador bloqueia por política de autoplay.
        videoRef.current?.play().catch(() => setErro(true))
    }, [tocando])

    if (erro) {
        return (
            <div className="flex aspect-[9/16] items-center justify-center rounded-2xl border border-gray-200 bg-gray-100 p-6 text-center">
                <p className="text-sm text-gray-600">
                    Não foi possível reproduzir este vídeo. Tente novamente mais tarde.
                </p>
            </div>
        )
    }

    return (
        <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-gray-900 shadow-sm">
            <video
                ref={videoRef}
                src={video.src}
                poster={video.poster}
                preload="none"
                playsInline
                controls={tocando}
                aria-label={video.descricao}
                onError={() => setErro(true)}
                className="h-full w-full object-cover"
            />

            {!tocando && (
                <button
                    type="button"
                    onClick={() => setTocando(true)}
                    className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/25 transition-colors hover:bg-black/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-gray-900 shadow-lg motion-safe:transition motion-safe:group-hover:scale-105">
                        <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                            focusable="false"
                            className="ml-1 h-7 w-7"
                        >
                            <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
                        </svg>
                    </span>
                    <span className="text-sm font-semibold text-white drop-shadow">
                        Assistir depoimento
                    </span>
                    <span className="sr-only">com áudio</span>
                </button>
            )}
        </div>
    )
}