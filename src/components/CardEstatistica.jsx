
import './CardEstatistica.css'

function CardEstatistica({ titulo, valor, descricao, icone }) {
    return (
        <div className="card-estatistica">
            <div className="card-estatistica-topo">
                <span>{titulo}</span>
                <span className="card-icone">{icone}</span>
            </div>
            <strong>{valor}</strong>
            <small>{descricao}</small>
        </div>
    )
}

export default CardEstatistica
