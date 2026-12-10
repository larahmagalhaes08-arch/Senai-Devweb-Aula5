import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Clientes() {
  const [clientes, setClientes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarClientes() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .order('nome')

    if (error) {
      alert('Erro ao consultar clientes: ' + error.message)
    } else {
      setClientes(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarClientes()
  }, [])

  async function excluirCliente(id) {
    if (!confirm('Deseja realmente excluir este cliente?')) return

    const { error } = await supabase
      .from('clientes')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir cliente: ' + error.message)
    } else {
      buscarClientes()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Clientes da Lavanderia</h1>
        <Botao onClick={() => navegar('/novocliente')}>Novo Cliente</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Telefone</th>
            <th>Endereço de Coleta / Entrega</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="5">Carregando clientes...</td>
            </tr>
          ) : clientes.length === 0 ? (
            <tr>
              <td colSpan="5">Nenhum cliente cadastrado.</td>
            </tr>
          ) : (
            clientes.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nome}</td>
                <td>{cliente.email}</td>
                <td>{cliente.telefone || '-'}</td>
                <td>{cliente.endereco || '-'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editarcliente/${cliente.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirCliente(cliente.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </PaginaLayout>
  )
}

export default Clientes
