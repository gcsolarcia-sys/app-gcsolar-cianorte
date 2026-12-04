// src/components/Footer.tsx
import type { ReactNode } from 'react'
import { CONTATO, linkEmail } from '../data/contato'
import { WHATSAPP, linkWhatsapp } from '../data/whatsapp'

// --- Ícones (SVG inline, sem dependência) ---

function IconeWhatsapp() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            className="h-5 w-5 shrink-0"
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    )
}

function IconeEmail() {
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
            className="h-5 w-5 shrink-0"
        >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3.5 6.5 8.5 6 8.5-6" />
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
            className="h-5 w-5 shrink-0"
        >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
    )
}

function IconeEndereco() {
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
            className="h-5 w-5 shrink-0"
        >
            <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
        </svg>
    )
}

// --- Item reutilizável ---

const CLASSE_LINK =
    'underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded'

function ItemContato({
    icone,
    children,
}: {
    icone: ReactNode
    children: ReactNode
}) {
    return (
        <li className="flex items-start gap-3">
            <span className="mt-0.5 text-gray-400">{icone}</span>
            <span className="text-sm leading-relaxed text-gray-300">{children}</span>
        </li>
    )
}

// --- Rodapé ---

export default function Footer() {
    const ano = new Date().getFullYear()

    return (
        <footer className="bg-gray-900 px-6 pb-44 pt-14 text-gray-300 sm:pb-36">
            <div className="mx-auto max-w-5xl">
                <div className="grid gap-10 md:grid-cols-2">
                    <div>
                        <p className="text-lg font-bold text-white">GC SOLAR</p>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-400">
                            Energia solar para residências, comércios e propriedades rurais em
                            Cianorte e região. Projeto, instalação e homologação.
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-white">
                            Fale com a gente
                        </p>

                        <ul className="mt-4 space-y-4">
                            <ItemContato icone={<IconeWhatsapp />}>
                                <a
                                    href={linkWhatsapp()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={CLASSE_LINK}
                                >
                                    {WHATSAPP.numeroExibicao}
                                    <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
                                </a>
                            </ItemContato>

                            <ItemContato icone={<IconeEmail />}>
                                <a href={linkEmail()} className={CLASSE_LINK}>
                                    {CONTATO.email}
                                    <span className="sr-only"> (abre seu programa de e-mail)</span>
                                </a>
                            </ItemContato>

                            <ItemContato icone={<IconeInstagram />}>
                                <a
                                    href={CONTATO.instagram.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={CLASSE_LINK}
                                >
                                    {CONTATO.instagram.usuario}
                                    <span className="sr-only"> no Instagram (abre em nova aba)</span>
                                </a>
                            </ItemContato>

                            <ItemContato icone={<IconeEndereco />}>
                                <address className="not-italic">
                                    {CONTATO.endereco.logradouro}, {CONTATO.endereco.bairro}
                                    <br />
                                    {CONTATO.endereco.cidade}, {CONTATO.endereco.estado},{' '}
                                    {CONTATO.endereco.cep}
                                </address>
                            </ItemContato>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-white/10 pt-6">
                    <p className="text-xs text-gray-500">
                        © {ano} GC Solar Cia. Todos os direitos reservados.
                    </p>
                </div>
            </div>
        </footer>
    )
}