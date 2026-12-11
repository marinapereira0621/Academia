
import { useEffect, useState } from 'react'
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom'

import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Alunos from './pages/Alunos'
import NovoAluno from './pages/NovoAluno'
import DetalhesAluno from './pages/DetalhesAluno'
import Treinadores from './pages/Treinadores'
import NovoTreinador from './pages/NovoTreinador'

import './App.css'

function App() {
    const [sessao, setSessao] = useState(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        let ativo = true

        supabase.auth.getSession().then(({ data }) => {
            if (ativo) {
                setSessao(data.session)
                setCarregando(false)
            }
        })

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_evento, novaSessao) => {
                setSessao(novaSessao)
                setCarregando(false)
            }
        )

        return () => {
            ativo = false
            listener.subscription.unsubscribe()
        }
    }, [])

    if (carregando) {
        return <div className="carregando-app">Carregando sistema...</div>
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={sessao ? <Navigate to="/" replace /> : <Login />}
                />

                <Route
                    path="/"
                    element={
                        <RotaProtegida sessao={sessao}>
                            <Dashboard />
                        </RotaProtegida>
                    }
                />

                <Route
                    path="/alunos"
                    element={
                        <RotaProtegida sessao={sessao}>
                            <Alunos />
                        </RotaProtegida>
                    }
                />

                <Route
                    path="/alunos/novo"
                    element={
                        <RotaProtegida sessao={sessao}>
                            <NovoAluno />
                        </RotaProtegida>
                    }
                />

                <Route
                    path="/alunos/editar/:id"
                    element={
                        <RotaProtegida sessao={sessao}>
                            <NovoAluno />
                        </RotaProtegida>
                    }
                />

                <Route
                    path="/alunos/:id"
                    element={
                        <RotaProtegida sessao={sessao}>
                            <DetalhesAluno />
                        </RotaProtegida>
                    }
                />

                <Route
                    path="/treinadores"
                    element={
                        <RotaProtegida sessao={sessao}>
                            <Treinadores />
                        </RotaProtegida>
                    }
                />

                <Route
                    path="/treinadores/novo"
                    element={
                        <RotaProtegida sessao={sessao}>
                            <NovoTreinador />
                        </RotaProtegida>
                    }
                />

                <Route
                    path="/treinadores/editar/:id"
                    element={
                        <RotaProtegida sessao={sessao}>
                            <NovoTreinador />
                        </RotaProtegida>
                    }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
