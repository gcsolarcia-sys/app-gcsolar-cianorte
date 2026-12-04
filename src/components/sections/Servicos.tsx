const servicos = [
    {
        titulo: 'Instalação de sistemas fotovoltaicos residenciais',
        descricao: 'Projeto e instalação de sistemas de energia solar para residências, proporcionando economia na conta de luz, independência energética e valorização do imóvel.',
    },
    {
        titulo: 'Instalação de sistemas fotovoltaicos comerciais',
        descricao: 'Soluções em energia solar para empresas, lojas, mercados, escritórios e estabelecimentos comerciais, reduzindo custos operacionais e aumentando a competitividade do negócio.',
    },
    {
        titulo: 'Instalação de sistemas fotovoltaicos industriais',
        descricao: 'Projetos personalizados para indústrias e grandes consumidores de energia, com soluções dimensionadas de acordo com a necessidade de cada operação.',
    },
    {
        titulo: 'Usinas solares para investimento',
        descricao: 'Desenvolvimento e implantação de usinas fotovoltaicas destinadas à geração de energia e créditos, proporcionando oportunidades de investimento no setor de energia solar.',
    },
    {
        titulo: 'Limpeza de painéis solares',
        descricao: 'Serviço especializado de limpeza dos módulos fotovoltaicos, removendo sujeiras e resíduos que podem comprometer a eficiência e o desempenho do sistema.',
    },
    {
        titulo: 'Manutenção preventiva e corretiva',
        descricao: 'Inspeção, diagnóstico e manutenção de sistemas fotovoltaicos, identificando possíveis falhas e garantindo o funcionamento adequado dos equipamentos.',
    },
    {
        titulo: 'Projetos e homologação junto à concessionária',
        descricao: 'Elaboração de projetos técnicos, dimensionamento de sistemas, documentação e acompanhamento do processo de homologação junto à concessionária de energia.',
    },
    {
        titulo: 'Ampliação e remanejamento de sistemas solares',
        descricao: 'Expansão de sistemas fotovoltaicos existentes, com instalação de novos módulos para atender ao aumento do consumo de energia. Também realizamos a retirada de sistemas solares de um endereço e sua reinstalação em outro local, com as adequações técnicas necessárias.',
    },
    {
        titulo: 'Monitoramento e acompanhamento da geração',
        descricao: 'Acompanhamento do desempenho dos sistemas fotovoltaicos por meio de plataformas de monitoramento, permitindo acompanhar a produção de energia e identificar possíveis irregularidades.',
    },
    {
        titulo: 'Consultoria em energia solar',
        descricao: 'Orientação especializada para quem deseja investir em energia solar, desde a análise do consumo até a escolha da melhor solução para cada necessidade.',
    },
]

export default function Servicos() {
    return (
        <section id="servicos" className="scroll-mt-24 bg-brand-50 px-6 py-20">
            <div className="mx-auto max-w-5xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-700"></p>
                <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">Nossos serviços – GC Solar</h2>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    {servicos.map((servico) => (
                        <article key={servico.titulo} className="rounded-2xl bg-white p-8 shadow-sm">
                            <h3 className="text-xl font-semibold text-sky-700">{servico.titulo}</h3>
                            <p className="mt-3 text-gray-600">{servico.descricao}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}