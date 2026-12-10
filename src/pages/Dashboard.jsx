import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
  const [totalClientes, setTotalClientes] = useState(0)
  const [totalPedidos, setTotalPedidos] = useState(0)

  useEffect(() => {
    async function carregarIndicadores() {
      const { count: qtdClientes } = await supabase
        .from('clientes')
        .select('*', { count: 'exact', head: true })

      const { count: qtdPedidos } = await supabase
        .from('pedidos')
        .select('*', { count: 'exact', head: true })

      setTotalClientes(qtdClientes || 0)
      setTotalPedidos(qtdPedidos || 0)
    }

    carregarIndicadores()
  }, [])

  return (
    <PaginaLayout>
      <h2>Painel Geral da Lavanderia</h2>
      <p>Bem-vindo ao sistema de gerenciamento de clientes, lavagens e entregas.</p>

      <div className="indicadores">
        <CartaoIndicador titulo="Clientes Cadastrados" valor={totalClientes} />
        <CartaoIndicador titulo="Pedidos Registrados" valor={totalPedidos} />
        <CartaoIndicador titulo="Entregas Hoje" valor="18" />
      </div>
    </PaginaLayout>
  )
}

export default Dashboard
