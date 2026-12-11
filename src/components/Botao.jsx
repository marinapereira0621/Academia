
import './Botao.css'

function Botao({ children, onClick, tipo = 'button', variante = 'principal', disabled = false }) {
    return (
        <button
            type={tipo}
            className={`botao botao-${variante}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    )
}

export default Botao
