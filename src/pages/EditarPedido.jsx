import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarPedido() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [codigoPedido, setCodigoPedido] = useState('')
  const [cliente, setCliente] = useState('')
  const [tipoServico, setTipoServico] = useState('')
  const [valor, setValor] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    async function buscarPedido() {
      const { data, error } = await supabase
        .from('pedidos')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setCodigoPedido(data.codigo_pedido)
        setCliente(data.cliente)
        setTipoServico(data.tipo_servico)
        setValor(data.valor)
        setStatus(data.status || 'Em lavagem')
      }
    }

    buscarPedido()
  }, [id])

  async function atualizarPedido(e) {
    e.preventDefault()

    if (!codigoPedido || !cliente || !tipoServico || !valor) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('pedidos')
      .update({
        codigo_pedido: codigoPedido,
        cliente: cliente,
        tipo_servico: tipoServico,
        valor: valor,
        status: status
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar pedido: ' + error.message)
    } else {
      alert('Pedido atualizado com sucesso!')
      navegar('/pedidos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Pedido de Lavanderia</h1>
        <form onSubmit={atualizarPedido}>
          <CampoTexto
            label="Código do Pedido"
            value={codigoPedido}
            onChange={(e) => setCodigoPedido(e.target.value)}
          />
          <CampoTexto
            label="Cliente"
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
          />
          <CampoTexto
            label="Tipo de Serviço"
            value={tipoServico}
            onChange={(e) => setTipoServico(e.target.value)}
          />
          <CampoTexto
            label="Valor"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />
          <CampoTexto
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/pedidos')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarPedido
