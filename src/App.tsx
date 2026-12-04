/*
import Header from './components/Header'
import Sobre from './components/sections/Sobre'
import Servicos from './components/sections/Servicos'
import Depoimentos from './components/sections/Depoimentos'
import Contato from './components/sections/Contato'
import Orcamento from './components/sections/Orcamento'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Sobre />
        <Orcamento />
        <Servicos />
        <Depoimentos />
        <Contato />
      </main>
    </>
  )
}
  */
// src/App.tsx
// src/App.tsx
import Footer from './components/Footer'
import Header from './components/Header'
// import Contato from './components/sections/Contato'
import Depoimentos from './components/sections/Depoimentos'
import Orcamento from './components/sections/Orcamento'
import Servicos from './components/sections/Servicos'
import Sobre from './components/sections/Sobre'
import FloatingActions from './components/ui/FloatingActions'
import Projetos from './components/sections/Projetos'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir para o conteúdo
      </a>

      <Header />

      <main id="conteudo" className="flex-1">
        <Sobre />
        <Projetos />
        <Orcamento />
        <Servicos />
        <Depoimentos />
        <Footer />
        <FloatingActions />
      </main>
    </div>
  )
}