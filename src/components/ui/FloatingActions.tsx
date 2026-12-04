// src/components/ui/FloatingActions.tsx
import type { ReactNode } from 'react'
import { CONTATO } from '../../data/contato'
import { WHATSAPP, linkWhatsapp } from '../../data/whatsapp'

type BotaoFlutuanteProps = {
    href: string
    rotulo: string
    cor: string
    children: ReactNode
}

const BASE =
    'flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg shadow-black/25 motion-safe:transition motion-safe:duration-200 motion-safe:hover:scale-105 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

function BotaoFlutuante({ href, rotulo, cor, children }: BotaoFlutuanteProps) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={rotulo}
            className={`${BASE} ${cor}`}
        >
            {children}
        </a>
    )
}

function IconeWhatsapp() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            className="h-7 w-7"
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    )
}

function IconeInstagram() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            className="h-7 w-7"
        >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
    )
}

export default function FloatingActions() {
    return (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
            <BotaoFlutuante
                href={CONTATO.instagram.url}
                rotulo={`Instagram da GC Solar: ${CONTATO.instagram.usuario} (abre em nova aba)`}
                cor="bg-gradient-to-br from-[#FEDA75] via-[#D62976] to-[#4F5BD5] hover:brightness-110 focus-visible:ring-[#D62976]"
            >
                <IconeInstagram />
            </BotaoFlutuante>

            <BotaoFlutuante
                href={linkWhatsapp()}
                rotulo={`Falar com a GC Solar no WhatsApp: ${WHATSAPP.numeroExibicao} (abre em nova aba)`}
                cor="bg-[#25D366] hover:bg-[#1EBE5B] focus-visible:ring-[#25D366]"
            >
                <IconeWhatsapp />
            </BotaoFlutuante>
        </div>
    )
}