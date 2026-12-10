import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const navegar = useNavigate()

  async function entrar(evento) {
    evento.preventDefault()

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: senha
    })

    if (error) {
      alert('E-mail ou senha incorretos!')
      return
    }

    navegar('/dashboard')
  }

  return (
    <div className="pagina-login">
      <form className="formulario-login" onSubmit={entrar}>
        <h1>Lavanderia Express</h1>
        <h2>Acesso ao Sistema de Pedidos</h2>

        <CampoTexto
          label="E-mail"
          tipo="email"
          placeholder="admin@lavanderia.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <CampoTexto
          label="Senha"
          tipo="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <Botao type="submit">Entrar</Botao>
      </form>
    </div>
  )
}

export default Login
