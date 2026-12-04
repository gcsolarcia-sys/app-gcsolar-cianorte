export const DISTRIBUIDORAS = ['Copel', 'Outra'] as const
export const PADROES_ENTRADA = ['Monofásico', 'Bifásico', 'Trifásico'] as const

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DISTRIBUIDORAS_VALIDAS: readonly string[] = DISTRIBUIDORAS
const PADROES_VALIDOS: readonly string[] = PADROES_ENTRADA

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

export type CampoOrcamento = Exclude<keyof DadosOrcamento, 'website'>

export type ErrosOrcamento = Partial<Record<CampoOrcamento, string>>

const MENSAGENS: Record<CampoOrcamento, string> = {
    nome: 'Informe seu nome completo.',
    email: 'Informe um e-mail válido.',
    telefone: 'Informe um telefone com DDD.',
    consumo: 'Informe o consumo médio em kWh.',
    distribuidora: 'Selecione sua distribuidora.',
    padraoEntrada: 'Selecione o padrão de entrada.',
    cep: 'Informe um CEP com 8 dígitos.',
    estado: 'Informe a sigla do estado (ex.: PR).',
    cidade: 'Informe sua cidade.',
    consentimento: 'É necessário aceitar o uso dos dados (LGPD).',
}

export function somenteDigitos(valor: string): string {
    return valor.replace(/\D/g, '')
}

/** Remove o DDI 55 quando o restante ainda é um telefone com DDD. */
export function normalizarTelefone(valor: string): string {
    return somenteDigitos(valor).replace(/^55(?=\d{10,11}$)/, '')
}

function texto(valor: unknown, limite: number): string {
    return typeof valor === 'string' ? valor.trim().slice(0, limite) : ''
}

export function prepararDados(bruto: DadosOrcamento): DadosOrcamento {
    return {
        nome: bruto.nome.trim(),
        email: bruto.email.trim(),
        telefone: normalizarTelefone(bruto.telefone),
        consumo: somenteDigitos(bruto.consumo),
        distribuidora: bruto.distribuidora.trim(),
        padraoEntrada: bruto.padraoEntrada.trim(),
        cep: somenteDigitos(bruto.cep),
        estado: bruto.estado.trim().toUpperCase(),
        cidade: bruto.cidade.trim(),
        consentimento: bruto.consentimento,
        website: bruto.website.trim(),
    }
}

export function lerDadosOrcamento(corpo: Record<string, unknown>): DadosOrcamento {
    return prepararDados({
        nome: texto(corpo.nome, 120),
        email: texto(corpo.email, 120),
        telefone: texto(corpo.telefone, 20),
        consumo: texto(corpo.consumo, 10),
        distribuidora: texto(corpo.distribuidora, 20),
        padraoEntrada: texto(corpo.padraoEntrada, 20),
        cep: texto(corpo.cep, 10),
        estado: texto(corpo.estado, 2),
        cidade: texto(corpo.cidade, 80),
        consentimento: corpo.consentimento === true,
        website: texto(corpo.website, 100),
    })
}

export function listarCamposInvalidos(bruto: DadosOrcamento): CampoOrcamento[] {
    const dados = prepararDados(bruto)
    const campos: CampoOrcamento[] = []

    if (dados.nome.length < 3) campos.push('nome')
    if (!EMAIL_REGEX.test(dados.email)) campos.push('email')
    if (dados.telefone.length < 10 || dados.telefone.length > 11) campos.push('telefone')
    if (!(Number(dados.consumo) > 0)) campos.push('consumo')
    if (!DISTRIBUIDORAS_VALIDAS.includes(dados.distribuidora)) campos.push('distribuidora')
    if (!PADROES_VALIDOS.includes(dados.padraoEntrada)) campos.push('padraoEntrada')
    if (dados.cep.length !== 8) campos.push('cep')
    if (!/^[A-Z]{2}$/.test(dados.estado)) campos.push('estado')
    if (!dados.cidade) campos.push('cidade')
    if (!dados.consentimento) campos.push('consentimento')

    return campos
}

export function validarOrcamento(bruto: DadosOrcamento): ErrosOrcamento {
    const erros: ErrosOrcamento = {}
    for (const campo of listarCamposInvalidos(bruto)) {
        erros[campo] = MENSAGENS[campo]
    }
    return erros
}
