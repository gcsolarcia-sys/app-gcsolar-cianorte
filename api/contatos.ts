import type { VercelRequest, VercelResponse } from '@vercel/node'
import { tratarSolicitacao } from '../src/server/registrarOrcamento'

export default async function handler(req: VercelRequest, res: VercelResponse) {
    const resultado = await tratarSolicitacao(
        { method: req.method, corpo: req.body },
        {
            apiKey: process.env.API_KEY,
            emailKey: process.env.API_KEY_EMAIL,
        },
    )

    return res.status(resultado.status).json(resultado.corpo)
}
