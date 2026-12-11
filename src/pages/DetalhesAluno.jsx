
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Layout from '../components/Layout'
import Botao from '../components/Botao'
import { supabase } from '../supabase'
import './DetalhesAluno.css'

function DetalhesAluno() {
    const { id } = useParams()
    const [aluno, setAluno] = useState(null)
    const [treinador, setTreinador] = useState('Não definido')
    const [erro, setErro] = useState('')

    useEffect(() => {
        async function carregar() {
            const { data, error } = await supabase
                .from('alunos_academia')
                .select('*, treinadores(nome)')
                .eq('id', id)
                .single()

            if (error) {
                setErro('Aluno não encontrado.')
                return
            }

            setAluno(data)
            setTreinador(data.treinadores?.nome || 'Não definido')
        }

        carregar()
    }, [id])

    return (
        <Layout>
            <div className="detalhes-aluno">
                <h1>Detalhes do aluno</h1>

                {erro && <p>{erro}</p>}

                {aluno && (
                    <div className="cartao-detalhes">
                        <h2>{aluno.nome}</h2>
                        <div className="informacoes-aluno">
                            <p><strong>Peso:</strong> {aluno.peso} kg</p>
                            <p><strong>Altura:</strong> {aluno.altura} m</p>
                            <p><strong>Objetivo:</strong> {aluno.objetivo}</p>
                            <p><strong>Treinador:</strong> {treinador}</p>
                        </div>

                        <Link to={`/alunos/editar/${aluno.id}`}>
                            <Botao>Editar aluno</Botao>
                        </Link>
                        <Link to="/alunos">
                            <Botao variante="secundario">Voltar</Botao>
                        </Link>
                    </div>
                )}
            </div>
        </Layout>
    )
}

export default DetalhesAluno
