import { Resend } from 'resend'
import {
    lerDadosOrcamento,
    listarCamposInvalidos,
    prepararDados,
    type DadosOrcamento,
} from '../domain/orcamento'

const LUVIK_URL = 'https://services.luvik.com.br/api/v1/contacts'
const DESTINO_NOTIFICACAO = 'gcsolar.cia@gmail.com'
const REMETENTE = 'Site GC Solar <onboarding@resend.dev>'

type Ambiente = {
    apiKey?: string
    emailKey?: string
}

type Resultado = {
    status: number
    corpo: {
        sucesso?: boolean
        erro?: string
        campos?: string[]
    }
}

function escapar(valor: string): string {
    return valor
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

async function registrarNoLuvik(dados: DadosOrcamento, apiKey: string): Promise<boolean> {
    try {
        const resposta = await fetch(LUVIK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apiKey,
            },
            body: JSON.stringify({
                type: 'PF',
                name: dados.nome,
                document: '',
                email: dados.email,
                phone: dados.telefone,
                whatsapp: dados.telefone,
                state: dados.estado,
                city: dados.cidade,
                street: '',
                number: '',
                neighborhood: '',
                zipcode: dados.cep,
                details: `Solicitação de orçamento pelo site. Consumo médio: ${dados.consumo} kWh. Distribuidora: ${dados.distribuidora}. Padrão de entrada: ${dados.padraoEntrada}.`,
                observations: `Consentimento LGPD registrado em ${new Date().toISOString()}.`,
                originLabel: 'Site GC Solar',
            }),
        })

        if (!resposta.ok) {
            console.error('Luvik respondeu com status', resposta.status, await resposta.text())
            return false
        }
        return true
    } catch (erro) {
        console.error('Falha de conexão com o Luvik', erro)
        return false
    }
}

async function notificarLead(dados: DadosOrcamento, emailKey: string | undefined): Promise<void> {
    if (!emailKey) {
        console.error('[email] API_KEY_EMAIL ausente neste ambiente')
        return
    }

    const resend = new Resend(emailKey)
    const linhas: Array<[string, string]> = [
        ['Nome', dados.nome],
        ['E-mail', dados.email],
        ['Telefone', dados.telefone],
        ['Consumo médio', `${dados.consumo} kWh`],
        ['Distribuidora', dados.distribuidora],
        ['Padrão de entrada', dados.padraoEntrada],
        ['Cidade/UF', `${dados.cidade}/${dados.estado}`],
        ['CEP', dados.cep],
    ]

    const html = `
        <h2>Nova solicitação de orçamento</h2>
        <table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
            ${linhas
                .map(
                    ([rotulo, valor]) =>
                        `<tr><td style="border-bottom:1px solid #eee;color:#666">${escapar(rotulo)}</td>` +
                        `<td style="border-bottom:1px solid #eee"><strong>${escapar(valor)}</strong></td></tr>`,
                )
                .join('')}
        </table>
        <p style="font-family:sans-serif;font-size:12px;color:#888">
            Consentimento LGPD registrado em ${new Date().toISOString()}.
        </p>
    `

    try {
        console.log('[email] enviando para', DESTINO_NOTIFICACAO)

        const { data, error } = await resend.emails.send({
            from: REMETENTE,
            to: [DESTINO_NOTIFICACAO],
            replyTo: dados.email,
            subject: `Novo orçamento — ${dados.nome} (${dados.cidade}/${dados.estado})`,
            html,
        })

        if (error) {
            console.error('[email] Resend recusou:', JSON.stringify(error))
            return
        }

        console.log('[email] enviado, id =', data?.id)
    } catch (erro) {
        console.error('[email] exceção no envio:', erro)
    }
}

export async function tratarSolicitacao(
    entrada: { method: string | undefined; corpo: unknown },
    ambiente: Ambiente,
): Promise<Resultado> {
    if (entrada.method !== 'POST') {
        return { status: 405, corpo: { erro: 'Método não permitido' } }
    }

    const bruto =
        typeof entrada.corpo === 'object' && entrada.corpo !== null
            ? (entrada.corpo as Record<string, unknown>)
            : {}
    const dados = lerDadosOrcamento(bruto)

    if (dados.website !== '') {
        return { status: 200, corpo: { sucesso: true } }
    }

    const campos = listarCamposInvalidos(dados)
    if (campos.length > 0) {
        return { status: 400, corpo: { erro: 'Dados inválidos', campos } }
    }

    if (!ambiente.apiKey) {
        console.error('API_KEY não configurada')
        return { status: 500, corpo: { erro: 'Serviço indisponível no momento' } }
    }

    const normalizados = prepararDados(dados)
    const ok = await registrarNoLuvik(normalizados, ambiente.apiKey)
    if (!ok) {
        return { status: 502, corpo: { erro: 'Não foi possível registrar a solicitação' } }
    }

    await notificarLead(normalizados, ambiente.emailKey)
    return { status: 200, corpo: { sucesso: true } }
}
