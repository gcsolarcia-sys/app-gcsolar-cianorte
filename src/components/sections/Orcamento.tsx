import { useState, type FormEvent } from 'react'
import { enviarOrcamento, type DadosOrcamento } from '../../services/contatos'

type Erros = Partial<Record<keyof DadosOrcamento, string>>

const estadoInicial: DadosOrcamento = {
    nome: '',
    email: '',
    telefone: '',
    consumo: '',
    distribuidora: '',
    padraoEntrada: '',
    cep: '',
    estado: '',
    cidade: '',
    consentimento: false,
    website: '',
}

const DISTRIBUIDORAS = ['Copel', 'Outra']
const PADROES_ENTRADA = ['Monofásico', 'Bifásico', 'Trifásico']
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validar(c: DadosOrcamento): Erros {
    const erros: Erros = {}
    if (c.nome.trim().length < 3) erros.nome = 'Informe seu nome completo.'
    if (!EMAIL_REGEX.test(c.email.trim())) erros.email = 'Informe um e-mail válido.'
    if (c.telefone.replace(/\D/g, '').length < 10) erros.telefone = 'Informe um telefone com DDD.'
    if (!(Number(c.consumo) > 0)) erros.consumo = 'Informe o consumo médio em kWh.'
    if (!c.distribuidora) erros.distribuidora = 'Selecione sua distribuidora.'
    if (!c.padraoEntrada) erros.padraoEntrada = 'Selecione o padrão de entrada.'
    if (c.cep.replace(/\D/g, '').length !== 8) erros.cep = 'Informe um CEP com 8 dígitos.'
    if (!/^[A-Z]{2}$/.test(c.estado.trim())) erros.estado = 'Informe a sigla do estado (ex.: PR).'
    if (!c.cidade.trim()) erros.cidade = 'Informe sua cidade.'
    if (!c.consentimento) erros.consentimento = 'É necessário aceitar o uso dos dados (LGPD).'
    return erros
}

export default function Orcamento() {
    const [campos, setCampos] = useState<DadosOrcamento>(estadoInicial)
    const [erros, setErros] = useState<Erros>({})
    const [enviando, setEnviando] = useState(false)
    const [erroEnvio, setErroEnvio] = useState('')
    const [enviado, setEnviado] = useState(false)

    function atualizar<K extends keyof DadosOrcamento>(campo: K, valor: DadosOrcamento[K]) {
        setCampos((anterior) => ({ ...anterior, [campo]: valor }))
        setErros((anterior) => ({ ...anterior, [campo]: undefined }))
    }

    async function handleSubmit(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault()
        if (enviando) return

        const novosErros = validar(campos)
        setErros(novosErros)
        setErroEnvio('')
        if (Object.keys(novosErros).length > 0) return

        setEnviando(true)
        try {
            await enviarOrcamento(campos)
            setEnviado(true)
        } catch (erro) {
            setErroEnvio(erro instanceof Error ? erro.message : 'Não foi possível enviar sua solicitação.')
        } finally {
            setEnviando(false)
        }
    }

    const classeCampo =
        'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200'
    const classeErro = 'mt-1 text-sm text-red-600'

    if (enviado) {
        return (
            <section id="orcamento" className="bg-white px-4 py-16">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-bold text-slate-900">Solicite um orçamento</h2>
                    <p className="mt-4 text-lg text-slate-600">
                        Recebemos seus dados. Nossa equipe entrará em contato em breve.
                    </p>
                </div>
            </section>
        )
    }

    return (
        <section id="orcamento" className="bg-sky-50 px-4 py-16">
            <div className="mx-auto max-w-5xl">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-slate-900">Solicite um orçamento</h2>
                    <p className="mt-3 text-slate-600">
                        Faça sua simulação de economia com a GC Solar em Cianorte e região.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-10 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
                >
                    <div className="grid gap-5 md:grid-cols-3">
                        <div>
                            <label htmlFor="nome" className="mb-1 block text-sm font-medium text-slate-700">Seu nome</label>
                            <input id="nome" type="text" autoComplete="name" placeholder="Seu nome"
                                value={campos.nome} onChange={(e) => atualizar('nome', e.target.value)}
                                className={classeCampo} />
                            {erros.nome && <p className={classeErro}>{erros.nome}</p>}
                        </div>

                        <div>
                            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">Seu e-mail</label>
                            <input id="email" type="email" autoComplete="email" placeholder="Seu e-mail"
                                value={campos.email} onChange={(e) => atualizar('email', e.target.value)}
                                className={classeCampo} />
                            {erros.email && <p className={classeErro}>{erros.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="telefone" className="mb-1 block text-sm font-medium text-slate-700">Seu telefone</label>
                            <input id="telefone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(44) 99999-9999"
                                value={campos.telefone} onChange={(e) => atualizar('telefone', e.target.value)}
                                className={classeCampo} />
                            {erros.telefone && <p className={classeErro}>{erros.telefone}</p>}
                        </div>

                        <div>
                            <label htmlFor="consumo" className="mb-1 block text-sm font-medium text-slate-700">Média mensal de consumo (kWh)</label>
                            <input id="consumo" type="number" min="1" inputMode="numeric" placeholder="Ex.: 350"
                                value={campos.consumo} onChange={(e) => atualizar('consumo', e.target.value)}
                                className={classeCampo} />
                            {erros.consumo && <p className={classeErro}>{erros.consumo}</p>}
                        </div>

                        <div>
                            <label htmlFor="distribuidora" className="mb-1 block text-sm font-medium text-slate-700">Sua distribuidora</label>
                            <select id="distribuidora" value={campos.distribuidora}
                                onChange={(e) => atualizar('distribuidora', e.target.value)}
                                className={classeCampo}>
                                <option value="">Selecione</option>
                                {DISTRIBUIDORAS.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                            {erros.distribuidora && <p className={classeErro}>{erros.distribuidora}</p>}
                        </div>

                        <div>
                            <label htmlFor="padraoEntrada" className="mb-1 block text-sm font-medium text-slate-700">Padrão de entrada</label>
                            <select id="padraoEntrada" value={campos.padraoEntrada}
                                onChange={(e) => atualizar('padraoEntrada', e.target.value)}
                                className={classeCampo}>
                                <option value="">Selecione</option>
                                {PADROES_ENTRADA.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                            {erros.padraoEntrada && <p className={classeErro}>{erros.padraoEntrada}</p>}
                        </div>

                        <div>
                            <label htmlFor="cep" className="mb-1 block text-sm font-medium text-slate-700">CEP</label>
                            <input id="cep" type="text" inputMode="numeric" autoComplete="postal-code" placeholder="CEP"
                                value={campos.cep} onChange={(e) => atualizar('cep', e.target.value)}
                                className={classeCampo} />
                            {erros.cep && <p className={classeErro}>{erros.cep}</p>}
                        </div>

                        <div>
                            <label htmlFor="estado" className="mb-1 block text-sm font-medium text-slate-700">Estado</label>
                            <input id="estado" type="text" maxLength={2} autoComplete="address-level1" placeholder="Estado (ex.: PR)"
                                value={campos.estado} onChange={(e) => atualizar('estado', e.target.value.toUpperCase())}
                                className={classeCampo} />
                            {erros.estado && <p className={classeErro}>{erros.estado}</p>}
                        </div>

                        <div>
                            <label htmlFor="cidade" className="mb-1 block text-sm font-medium text-slate-700">Cidade</label>
                            <input id="cidade" type="text" autoComplete="address-level2" placeholder="Cidade"
                                value={campos.cidade} onChange={(e) => atualizar('cidade', e.target.value)}
                                className={classeCampo} />
                            {erros.cidade && <p className={classeErro}>{erros.cidade}</p>}
                        </div>
                    </div>

                    {/* Campo armadilha: oculto para pessoas, preenchido só por robôs */}
                    <div className="hidden" aria-hidden="true">
                        <label htmlFor="website">Não preencha este campo</label>
                        <input id="website" type="text" tabIndex={-1} autoComplete="off"
                            value={campos.website} onChange={(e) => atualizar('website', e.target.value)} />
                    </div>

                    <div className="mt-6">
                        <label className="flex items-start gap-3 text-sm text-slate-700">
                            <input type="checkbox" checked={campos.consentimento}
                                onChange={(e) => atualizar('consentimento', e.target.checked)}
                                className="mt-1 h-4 w-4 accent-sky-600" />
                            <span>
                                Concordo que a GC Solar utilize meus dados para entrar em contato sobre o orçamento,
                                conforme a Lei Geral de Proteção de Dados (LGPD).
                            </span>
                        </label>
                        {erros.consentimento && <p className={classeErro}>{erros.consentimento}</p>}
                    </div>

                    <p className="mt-6 text-sm text-slate-500">Todos os campos são obrigatórios.</p>

                    {erroEnvio && <p className="mt-4 text-sm font-medium text-red-600">{erroEnvio}</p>}

                    <button type="submit" disabled={enviando}
                        className="mt-4 w-full rounded-lg bg-sky-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-sky-700 disabled:opacity-60 md:w-auto">
                        {enviando ? 'Enviando...' : 'Solicitar orçamento'}
                    </button>
                </form>
            </div>
        </section>
    )
}