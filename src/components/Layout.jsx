
import Cabecalho from './Cabecalho'
import MenuLateral from './MenuLateral'
import './Layout.css'

function Layout({ children }) {
    return (
        <div className="estrutura">
            <Cabecalho />
            <div className="estrutura-corpo">
                <MenuLateral />
                <main className="conteudo">{children}</main>
            </div>
        </div>
    )
}

export default Layout
