// src/data/projetos.ts

export type Projeto = {
    id: string
    /** Nome de exibição derivado do arquivo: projeto-03 -> "Projeto 03". */
    titulo: string
    /** Caminho absoluto dentro de public/. */
    video: string
    /** null enquanto não houver capa: o card usa fundo com botão de play. */
    poster: string | null
}

// Arquivos em public/ não são processados pelo Vite, então a lista é explícita.
// Para adicionar um vídeo: suba o arquivo e acrescente o nome base aqui.
const ARQUIVOS = [
    'projeto-01',
    'projeto-02',
    'projeto-03',
    'projeto-04',
    //'projeto-05',
] as const

export const projetos: Projeto[] = ARQUIVOS.map((base) => ({
    id: base,
    titulo: base.replace(/[-_]/g, ' ').replace(/\b\w/g, (letra) => letra.toUpperCase()),
    video: `/videos/${base}.mp4`,
    //poster: null,
    poster: `/videos/${base}.jpg`,
}))