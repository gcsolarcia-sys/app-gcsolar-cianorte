export type DadosOrcamento = {
    nome: string
    email: string
    telefone: string
    consumo: string
    distribuidora: string
    padraoEntrada: string
    cep: string
    estado: string
    cidade: string
    consentimento: boolean
    website: string
}

export async function enviarOrcamento(dados: DadosOrcamento): Promise<void> {
    const resposta = await fetch('/api/contatos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
    })

    if (!resposta.ok) {
        const corpo = await resposta.json().catch(() => ({}))
        throw new Error(corpo.erro ?? 'Não foi possível enviar sua solicitação. Tente novamente.')
    }
}