import type { VercelRequest, VercelResponse } from '@vercel/node'

// import { notificarLead } from '../lib/email'
import { Resend } from 'resend'

const LUVIK_URL = 'https://services.luvik.com.br/api/v1/contacts'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DISTRIBUIDORAS = ['Copel', 'Outra']
const PADROES_ENTRADA = ['Monofásico', 'Bifásico', 'Trifásico']

type Dados = {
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
}

function texto(valor: unknown, limite: number): string {
    return typeof valor === 'string' ? valor.trim().slice(0, limite) : ''
}

function somenteDigitos(valor: string): string {
    return valor.replace(/\D/g, '')
}

async function registrarNoLuvik(dados: Dados, apiKey: string): Promise<boolean> {
    try {
        console.log('Enviando dados para o Luvik...')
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

//const DESTINO_NOTIFICACAO = 'acsales.pr@gmail.com'
const DESTINO_NOTIFICACAO = 'gcsolar.cia@gmail.com'
const REMETENTE = 'Site GC Solar <onboarding@resend.dev>'

function escapar(valor: string): string {
    return valor
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

async function notificarLead(dados: Dados): Promise<void> {
    const chave = process.env.API_KEY_EMAIL

    if (!chave) {
        console.error('[email] API_KEY_EMAIL ausente neste ambiente')
        return
    }

    const resend = new Resend(chave)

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

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ erro: 'Método não permitido' })
    }

    const corpo: Record<string, unknown> =
        typeof req.body === 'object' && req.body !== null ? req.body : {}

    // Campo armadilha: humanos não preenchem. Se preenchido, é robô; respondemos com sucesso sem enviar.
    if (texto(corpo.website, 100) !== '') {
        return res.status(200).json({ sucesso: true })
    }

    const dados: Dados = {
        nome: texto(corpo.nome, 120),
        email: texto(corpo.email, 120),
        telefone: somenteDigitos(texto(corpo.telefone, 20)).replace(/^55(?=\d{10,11}$)/, ''),
        consumo: somenteDigitos(texto(corpo.consumo, 10)),
        distribuidora: texto(corpo.distribuidora, 20),
        padraoEntrada: texto(corpo.padraoEntrada, 20),
        cep: somenteDigitos(texto(corpo.cep, 10)),
        estado: texto(corpo.estado, 2).toUpperCase(),
        cidade: texto(corpo.cidade, 80),
        consentimento: corpo.consentimento === true,
    }

    const camposInvalidos: string[] = []
    if (dados.nome.length < 3) camposInvalidos.push('nome')
    if (!EMAIL_REGEX.test(dados.email)) camposInvalidos.push('email')
    if (dados.telefone.length < 10 || dados.telefone.length > 11) camposInvalidos.push('telefone')
    if (!(Number(dados.consumo) > 0)) camposInvalidos.push('consumo')
    if (!DISTRIBUIDORAS.includes(dados.distribuidora)) camposInvalidos.push('distribuidora')
    if (!PADROES_ENTRADA.includes(dados.padraoEntrada)) camposInvalidos.push('padraoEntrada')
    if (dados.cep.length !== 8) camposInvalidos.push('cep')
    if (!/^[A-Z]{2}$/.test(dados.estado)) camposInvalidos.push('estado')
    if (!dados.cidade) camposInvalidos.push('cidade')
    if (!dados.consentimento) camposInvalidos.push('consentimento')

    if (camposInvalidos.length > 0) {
        return res.status(400).json({ erro: 'Dados inválidos', campos: camposInvalidos })
    }

    const apiKey = process.env.API_KEY

    if (!apiKey) {
        console.error('API_KEY não configurada')
        return res.status(500).json({ erro: 'Serviço indisponível no momento' })
    }

    const ok = await registrarNoLuvik(dados, apiKey)

    if (!ok) {
        return res.status(502).json({ erro: 'Não foi possível registrar a solicitação' })
    }

    await notificarLead(dados)

    return res.status(200).json({ sucesso: true })
}