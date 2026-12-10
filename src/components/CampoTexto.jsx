import './CampoTexto.css'

function CampoTexto({ label, tipo = 'text', value, onChange, placeholder, required = true }) {
  return (
    <div className="campo-texto">
      <label>{label}</label>
      <input
        type={tipo}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
    </div>
  )
}

export default CampoTexto
