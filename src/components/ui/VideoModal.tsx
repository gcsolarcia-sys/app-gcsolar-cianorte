// src/components/ui/VideoModal.tsx
import { useEffect, useRef } from 'react'
import type { Projeto } from '../../data/projetos'

type VideoModalProps = {
    projeto: Projeto
    onClose: () => void
}

export default function VideoModal({ projeto, onClose }: VideoModalProps) {
    const caixaRef = useRef<HTMLDivElement>(null)
    const fecharRef = useRef<HTMLButtonElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const origemRef = useRef<HTMLElement | null>(null)

    // Efeito de montagem: foco inicial, bloqueio de scroll e devolução do foco.
    useEffect(() => {
        origemRef.current = document.activeElement as HTMLElement | null
        fecharRef.current?.focus()

        const overflowAnterior = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        // O modal nasce de um clique, então o navegador libera o áudio.
        // O catch cobre o caso de política restritiva: o usuário usa os controles.
        videoRef.current?.play().catch(() => { })

        return () => {
            document.body.style.overflow = overflowAnterior
            origemRef.current?.focus()
        }
    }, [])

    useEffect(() => {
        function aoTeclar(evento: KeyboardEvent) {
            if (evento.key === 'Escape') {
                onClose()
                return
            }

            if (evento.key !== 'Tab' || !caixaRef.current) return

            const focaveis = caixaRef.current.querySelectorAll<HTMLElement>(
                'button, video, [href], [tabindex]:not([tabindex="-1"])',
            )
            if (focaveis.length === 0) return

            const primeiro = focaveis[0]
            const ultimo = focaveis[focaveis.length - 1]

            if (evento.shiftKey && document.activeElement === primeiro) {
                evento.preventDefault()
                ultimo.focus()
            } else if (!evento.shiftKey && document.activeElement === ultimo) {
                evento.preventDefault()
                primeiro.focus()
            }
        }

        document.addEventListener('keydown', aoTeclar)
        return () => document.removeEventListener('keydown', aoTeclar)
    }, [onClose])

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`Vídeo ${projeto.titulo}`}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
            <div
                ref={caixaRef}
                onClick={(evento) => evento.stopPropagation()}
                className="relative flex w-full max-w-sm flex-col"
            >
                <button
                    ref={fecharRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Fechar vídeo"
                    className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                        focusable="false"
                        className="h-5 w-5"
                    >
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>

                <video
                    ref={videoRef}
                    src={projeto.video}
                    poster={projeto.poster ?? undefined}
                    controls
                    playsInline
                    preload="auto"
                    className="max-h-[80vh] w-full rounded-xl bg-black"
                />
            </div>
        </div>
    )
}