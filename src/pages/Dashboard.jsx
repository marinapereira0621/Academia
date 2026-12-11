
import { useEffect, useState } from 'react'
import { Users, UserRound, Dumbbell } from 'lucide-react'
import Layout from '../components/Layout'
import CardEstatistica from '../components/CardEstatistica'
import { supabase } from '../supabase'
import './Dashboard.css'

function Dashboard() {
    const [alunos, setAlunos] = useState(0)
    const [treinadores, setTreinadores] = useState(0)
    const [recentes, setRecentes] = useState([])

    async function carregarDados() {
        const { count: totalAlunos } = await supabase
            .from('alunos_academia')
            .select('*', { count: 'exact', head: true })

        const { count: totalTreinadores } = await supabase
            .from('treinadores')
            .select('*', { count: 'exact', head: true })

        const { data } = await supabase
            .from('alunos_academia')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(5)

        setAlunos(totalAlunos || 0)
        setTreinadores(totalTreinadores || 0)
        setRecentes(data || [])
    }

    useEffect(() => {
        carregarDados()
    }, [])

    return (
        <Layout>
            <div className="pagina-dashboard">
                <div className="titulo-pagina">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Visão geral da sua academia.</p>
                    </div>
                </div>

                <div className="grade-estatisticas">
                    <CardEstatistica
                        titulo="Total de alunos"
                        valor={alunos}
                        descricao="Alunos cadastrados"
                        icone={<Users size={23} />}
                    />
                    <CardEstatistica
                        titulo="Treinadores"
                        valor={treinadores}
                        descricao="Profissionais cadastrados"
                        icone={<UserRound size={23} />}
                    />
                    <CardEstatistica
                        titulo="Academia"
                        valor="Ativa"
                        descricao="Sistema em funcionamento"
                        icone={<Dumbbell size={23} />}
                    />
                </div>

                <section className="painel-recentes">
                    <h2>Alunos recentes</h2>

                    {recentes.length === 0 ? (
                        <p>Nenhum aluno cadastrado ainda.</p>
                    ) : (
                        <div className="tabela-responsiva">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Aluno</th>
                                        <th>Peso</th>
                                        <th>Altura</th>
                                        <th>Objetivo</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentes.map((aluno) => (
                                        <tr key={aluno.id}>
                                            <td>{aluno.nome}</td>
                                            <td>{aluno.peso} kg</td>
                                            <td>{aluno.altura} m</td>
                                            <td>{aluno.objetivo}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </Layout>
    )
}

export default Dashboard
