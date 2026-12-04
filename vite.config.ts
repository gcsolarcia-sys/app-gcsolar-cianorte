import type { IncomingMessage, ServerResponse } from 'node:http'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from 'vite'

type TratarSolicitacao = (
    entrada: { method: string | undefined; corpo: unknown },
    ambiente: { apiKey?: string; emailKey?: string },
) => Promise<{ status: number; corpo: unknown }>

function lerCorpo(req: IncomingMessage): Promise<unknown> {
    return new Promise((resolve, reject) => {
        const pedacos: Buffer[] = []
        req.on('data', (pedaco: Buffer) => {
            pedacos.push(pedaco)
        })
        req.on('end', () => {
            const texto = Buffer.concat(pedacos).toString('utf8')
            if (!texto) {
                resolve({})
                return
            }
            try {
                resolve(JSON.parse(texto) as unknown)
            } catch {
                resolve({})
            }
        })
        req.on('error', reject)
    })
}

function apiContatosDev(): Plugin {
    return {
        name: 'api-contatos-dev',
        configureServer(server: ViteDevServer) {
            const ambiente = loadEnv(server.config.mode, process.cwd(), '')

            server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: (erro?: unknown) => void) => {
                const caminho = req.url?.split('?')[0]
                if (caminho !== '/api/contatos') {
                    next()
                    return
                }

                void (async () => {
                    try {
                        const modulo = (await server.ssrLoadModule(
                            '/src/server/registrarOrcamento.ts',
                        )) as { tratarSolicitacao: TratarSolicitacao }
                        const corpo = req.method === 'POST' ? await lerCorpo(req) : {}
                        const resultado = await modulo.tratarSolicitacao(
                            { method: req.method, corpo },
                            {
                                apiKey: ambiente.API_KEY,
                                emailKey: ambiente.API_KEY_EMAIL,
                            },
                        )

                        res.statusCode = resultado.status
                        res.setHeader('Content-Type', 'application/json; charset=utf-8')
                        res.end(JSON.stringify(resultado.corpo))
                    } catch (erro) {
                        next(erro)
                    }
                })()
            })
        },
    }
}

export default defineConfig({
    plugins: [react(), tailwindcss(), apiContatosDev()],
})
