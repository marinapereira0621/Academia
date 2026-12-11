
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dumbbell } from 'lucide-react'
import { supabase } from '../supabase'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Login.css'

function Login() {
    const navegar = useNavigate()
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erro, setErro] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function entrar(e) {
        e.preventDefault()
        setErro('')

        if (!email.trim() || !senha) {
            setErro('Preencha o e-mail e a senha.')
            return
        }

        setCarregando(true)

        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: senha
        })

        setCarregando(false)

        if (error) {
            setErro('E-mail ou senha incorretos.')
            return
        }

        navegar('/')
    }

    return (
        <div className="pagina-login">
            <form className="cartao-login" onSubmit={entrar}>
                <div className="login-logo">
                    <Dumbbell size={35} />
                </div>

                <h1>Dynamic Flow</h1>
                <p>Acesse o sistema da academia</p>

                <CampoTexto
                    label="E-mail"
                    tipo="email"
                    valor={email}
                    aoMudar={setEmail}
                    placeholder="seu@email.com"
                />

                <CampoTexto
                    label="Senha"
                    tipo="password"
                    valor={senha}
                    aoMudar={setSenha}
                    placeholder="Digite sua senha"
                />

                {erro && <div className="mensagem-erro">{erro}</div>}

                <Botao tipo="submit" disabled={carregando}>
                    {carregando ? 'Entrando...' : 'Entrar no sistema'}
                </Botao>
            </form>
        </div>
    )
}

export default Login
