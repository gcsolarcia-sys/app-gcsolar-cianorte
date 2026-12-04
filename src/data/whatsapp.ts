// src/data/whatsapp.ts

export const WHATSAPP = {
    /** Como o número aparece na tela e em leitores de tela. */
    numeroExibicao: '44 99827 - 5394',
    /** Formato exigido pelo wa.me: só dígitos, com DDI e DDD, sem +, espaço ou hífen. */
    numeroE164: '5544998275394',
    mensagemPadrao:
        'Olá! Vim pelo site da GC Solar e gostaria de um orçamento de energia solar.',
} as const

/** Monta a URL do WhatsApp Web / app com a mensagem já preenchida. */
export function linkWhatsapp(mensagem: string = WHATSAPP.mensagemPadrao) {
    return `https://wa.me/${WHATSAPP.numeroE164}?text=${encodeURIComponent(mensagem)}`
}