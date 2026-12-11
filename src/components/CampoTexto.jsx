
import './CampoTexto.css'

function CampoTexto({ label, valor, aoMudar, tipo = 'text', placeholder = '', obrigatorio = true, passo }) {
    return (
        <div className="campo-texto">
            <label>{label}</label>
            <input
                type={tipo}
                value={valor}
                onChange={(e) => aoMudar(e.target.value)}
                placeholder={placeholder}
                required={obrigatorio}
                step={passo}
            />
        </div>
    )
}

export default CampoTexto
