
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, UserRound } from 'lucide-react'
import './MenuLateral.css'

function MenuLateral() {
    return (
        <aside className="menu-lateral">
            <p className="menu-titulo">MENU PRINCIPAL</p>

            <NavLink to="/" end>
                <LayoutDashboard size={19} /> Dashboard
            </NavLink>

            <NavLink to="/alunos">
                <Users size={19} /> Alunos
            </NavLink>

            <NavLink to="/treinadores">
                <UserRound size={19} /> Treinadores
            </NavLink>
        </aside>
    )
}

export default MenuLateral
