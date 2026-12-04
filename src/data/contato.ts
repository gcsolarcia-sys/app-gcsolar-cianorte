// src/data/contato.ts

export const CONTATO = {
    email: 'gcsolar.cia@gmail.com',
    endereco: {
        logradouro: 'Avenida Espírito Santo, 88',
        bairro: 'Zona 01',
        cidade: 'Cianorte',
        estado: 'PR',
        cep: '87200-099',
    },
    instagram: {
        usuario: '@gcsolar.cia',
        url: 'https://www.instagram.com/gcsolar.cia/',
    },
} as const

/** Endereço em uma linha, para exibição corrida. */
export const enderecoCompleto = `${CONTATO.endereco.logradouro}, ${CONTATO.endereco.bairro} - ${CONTATO.endereco.cidade}, ${CONTATO.endereco.estado}, ${CONTATO.endereco.cep}`

/** Abre o cliente de e-mail padrão com assunto já preenchido. */
export function linkEmail(assunto = 'Orçamento de energia solar') {
    return `mailto:${CONTATO.email}?subject=${encodeURIComponent(assunto)}`
}