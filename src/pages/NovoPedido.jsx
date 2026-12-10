import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoPedido() {
  const [codigoPedido, setCodigoPedido] = useState('')
  const [cliente, setCliente] = useState('')
  const [tipoServico, setTipoServico] = useState('')
  const [valor, setValor] = useState('')
  const [status, setStatus] = useState('Em lavagem')
  const navegar = useNavigate()

  async function cadastrarPedido(e) {
    e.preventDefault()

    if (!codigoPedido || !cliente || !tipoServico || !valor) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('pedidos')
      .insert({
        codigo_pedido: codigoPedido,
        cliente: cliente,
        tipo_servico: tipoServico,
        valor: valor,
        status: status
      })

    if (error) {
      alert('Erro ao cadastrar pedido: ' + error.message)
    } else {
      alert('Pedido cadastrado com sucesso!')
      navegar('/pedidos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Novo Pedido de Lavanderia</h1>
        <form onSubmit={cadastrarPedido}>
          <CampoTexto
            label="Código do Pedido"
            value={codigoPedido}
            onChange={(e) => setCodigoPedido(e.target.value)}
            placeholder="Ex: LAV-001"
          />
          <CampoTexto
            label="Cliente"
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            placeholder="Ex: Mariana Costa"
          />
          <CampoTexto
            label="Tipo de Serviço"
            value={tipoServico}
            onChange={(e) => setTipoServico(e.target.value)}
            placeholder="Ex: Lavagem a seco, Passadoria, Edredom"
          />
          <CampoTexto
            label="Valor"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="Ex: R$ 65,00"
          />
          <CampoTexto
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            placeholder="Ex: Em lavagem, Pronto para retirada, Entregue"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/pedidos')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoPedido
