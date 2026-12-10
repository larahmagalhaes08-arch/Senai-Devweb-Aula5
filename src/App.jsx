import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Clientes from './pages/Clientes'
import NovoCliente from './pages/NovoCliente'
import EditarCliente from './pages/EditarCliente'
import Pedidos from './pages/Pedidos'
import NovoPedido from './pages/NovoPedido'
import EditarPedido from './pages/EditarPedido'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((_evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p style={{ padding: '20px' }}>Carregando sistema...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/clientes"
          element={
            <RotaProtegida sessao={sessao}>
              <Clientes />
            </RotaProtegida>
          }
        />

        <Route
          path="/novocliente"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoCliente />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarcliente/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarCliente />
            </RotaProtegida>
          }
        />

        <Route
          path="/pedidos"
          element={
            <RotaProtegida sessao={sessao}>
              <Pedidos />
            </RotaProtegida>
          }
        />

        <Route
          path="/novopedido"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoPedido />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarpedido/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarPedido />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
