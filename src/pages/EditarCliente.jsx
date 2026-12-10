import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarCliente() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [endereco, setEndereco] = useState('')

  useEffect(() => {
    async function buscarCliente() {
      const { data, error } = await supabase
        .from('clientes')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setNome(data.nome)
        setEmail(data.email)
        setTelefone(data.telefone || '')
        setEndereco(data.endereco || '')
      }
    }

    buscarCliente()
  }, [id])

  async function atualizarCliente(e) {
    e.preventDefault()

    if (!nome || !email) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('clientes')
      .update({
        nome: nome,
        email: email,
        telefone: telefone,
        endereco: endereco
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar cliente: ' + error.message)
    } else {
      alert('Cliente atualizado com sucesso!')
      navegar('/clientes')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Cliente</h1>
        <form onSubmit={atualizarCliente}>
          <CampoTexto
            label="Nome Completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <CampoTexto
            label="E-mail"
            tipo="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required={false}
          />
          <CampoTexto
            label="Endereço"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/clientes')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarCliente
