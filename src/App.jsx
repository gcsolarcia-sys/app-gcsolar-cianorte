import { useState } from 'react'
import { supabase } from './supabaseClient'

function App() {
  // O conceito de "Estado": criamos variáveis que o React monitora
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [conhecimento, setConhecimento] = useState('')
  const [mensagem, setMensagem] = useState('')

  // Função que será disparada quando clicarmos no botão
  const handleCadastro = async (e) => {
    e.preventDefault() // Evita que a página recarregue

    // Comando para inserir dados na tabela 'usuarios' que criamos
    const { data, error } = await supabase
      .from('usuarios')
      .insert([
        { nome, email, senha, nivel_conhecimento: conhecimento }
      ])

    if (error) {
      setMensagem('Erro ao cadastrar: ' + error.message)
    } else {
      setMensagem('Usuário cadastrado com sucesso!')
      // Limpa os campos após o sucesso
      setNome(''); setEmail(''); setSenha(''); setConhecimento('')
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Cadastro de Usuário - Aprenda Programar</h2>

      <form onSubmit={handleCadastro}>
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} /><br /><br />
        <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} /><br /><br />
        <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} /><br /><br />

        <label>Conhecimento em programação?</label><br />
        <select value={conhecimento} onChange={(e) => setConhecimento(e.target.value)}>
          <option value="">Selecione...</option>
          <option value="Leigo">Leigo</option>
          <option value="Iniciante">Iniciante</option>
          <option value="Intermediário">Intermediário</option>
        </select><br /><br />

        <button type="submit">Cadastrar no Banco</button>
      </form>

      {mensagem && <p><strong>{mensagem}</strong></p>}
    </div>
  )
}

export default App