import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoCliente() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [endereco, setEndereco] = useState('')
  const navegar = useNavigate()

  async function cadastrarCliente(e) {
    e.preventDefault()

    if (!nome || !email) {
      alert('Preencha nome e e-mail!')
      return
    }

    const { error } = await supabase
      .from('clientes')
      .insert({
        nome: nome,
        email: email,
        telefone: telefone,
        endereco: endereco
      })

    if (error) {
      alert('Erro ao cadastrar cliente: ' + error.message)
    } else {
      alert('Cliente cadastrado com sucesso!')
      navegar('/clientes')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Novo Cliente</h1>
        <form onSubmit={cadastrarCliente}>
          <CampoTexto
            label="Nome Completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Mariana Costa"
          />
          <CampoTexto
            label="E-mail"
            tipo="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="mariana@email.com"
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(24) 99999-9999"
            required={false}
          />
          <CampoTexto
            label="Endereço"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
            placeholder="Rua das Flores, 45 - Centro"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/clientes')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoCliente
