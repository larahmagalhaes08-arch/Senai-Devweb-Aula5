import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Pedidos() {
  const [pedidos, setPedidos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarPedidos() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .order('codigo_pedido')

    if (error) {
      alert('Erro ao consultar pedidos: ' + error.message)
    } else {
      setPedidos(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarPedidos()
  }, [])

  async function excluirPedido(id) {
    if (!confirm('Deseja realmente excluir este pedido?')) return

    const { error } = await supabase
      .from('pedidos')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir pedido: ' + error.message)
    } else {
      buscarPedidos()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Pedidos e Lavagens</h1>
        <Botao onClick={() => navegar('/novopedido')}>Novo Pedido</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Código</th>
            <th>Cliente</th>
            <th>Tipo de Serviço</th>
            <th>Valor</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="6">Carregando pedidos...</td>
            </tr>
          ) : pedidos.length === 0 ? (
            <tr>
              <td colSpan="6">Nenhum pedido cadastrado.</td>
            </tr>
          ) : (
            pedidos.map((pedido) => (
              <tr key={pedido.id}>
                <td>{pedido.codigo_pedido}</td>
                <td>{pedido.cliente}</td>
                <td>{pedido.tipo_servico}</td>
                <td>{pedido.valor}</td>
                <td>{pedido.status || 'Em lavagem'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editarpedido/${pedido.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirPedido(pedido.id)}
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

export default Pedidos
