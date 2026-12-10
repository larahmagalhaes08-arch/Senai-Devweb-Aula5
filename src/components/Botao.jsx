import './Botao.css'

function Botao({ children, type = 'button', onClick }) {
  return (
    <button type={type} className="botao" onClick={onClick}>
      {children}
    </button>
  )
}

export default Botao
