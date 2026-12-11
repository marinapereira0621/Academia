
import { LogOut, Dumbbell } from 'lucide-react'
import { supabase } from '../supabase'
import './Cabecalho.css'

function Cabecalho() {
    async function sair() {
        await supabase.auth.signOut()
    }

    return (
        <header className="cabecalho">
            <div className="marca">
                <Dumbbell size={25} />
                <strong>Dynamic Flow</strong>
            </div>
            <button className="botao-sair" onClick={sair}>
                <LogOut size={18} />
                Sair
            </button>
        </header>
    )
}

export default Cabecalho
