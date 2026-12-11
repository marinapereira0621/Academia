
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Eye, Pencil, Trash2 } from 'lucide-react'

import Layout from '../components/Layout'
import Botao from '../components/Botao'
import { supabase } from '../supabase'

import './Alunos.css'

function Alunos() {
    const [alunos, setAlunos] = useState([])
    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState('')
    const [carregando, setCarregando] = useState(true)

    async function carregarAlunos() {
        setCarregando(true)
        setErro('')

        const { data, error } = await supabase
            .from('alunos_academia')
            .select('*')
            .order('nome', { ascending: true })

        if (error) {
            console.error('Erro ao carregar alunos:', error)
            setErro('Não foi possível carregar os alunos.')
            setCarregando(false)
            return
        }

        setAlunos(data || [])
        setCarregando(false)
    }

    async function excluirAluno(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir este aluno?'
        )

        if (!confirmar) return

        setErro('')
        setMensagem('')

        const { error } = await supabase
            .from('alunos_academia')
            .delete()
            .eq('id', id)

        if (error) {
            console.error('Erro ao excluir aluno:', error)
            setErro('Não foi possível excluir o aluno.')
            return
        }

        setMensagem('Aluno excluído com sucesso!')

        await carregarAlunos()
    }

    useEffect(() => {
        carregarAlunos()
    }, [])

    return (
        <Layout>
            <div className="pagina-alunos">

                <div className="cabecalho-listagem">
                    <div>
                        <h1>Alunos</h1>
                        <p>
                            Gerencie os alunos cadastrados na academia.
                        </p>
                    </div>

                    <Link to="/alunos/novo">
                        <Botao>
                            <Plus size={17} />
                            Novo aluno
                        </Botao>
                    </Link>
                </div>

                {mensagem && (
                    <p className="mensagem-sucesso">
                        {mensagem}
                    </p>
                )}

                {erro && (
                    <p className="mensagem-erro-lista">
                        {erro}
                    </p>
                )}

                <div className="tabela-container">
                    <div className="tabela-responsiva">

                        <table>
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Peso</th>
                                    <th>Altura</th>
                                    <th>Objetivo</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                {carregando ? (
                                    <tr>
                                        <td colSpan="5">
                                            Carregando alunos...
                                        </td>
                                    </tr>
                                ) : alunos.length > 0 ? (
                                    alunos.map((aluno) => (
                                        <tr key={aluno.id}>
                                            <td>{aluno.nome}</td>
                                            <td>{aluno.peso} kg</td>
                                            <td>{aluno.altura} m</td>
                                            <td>{aluno.objetivo}</td>

                                            <td className="acoes-aluno">
                                                <Link
                                                    to={`/alunos/${aluno.id}`}
                                                    title="Ver detalhes"
                                                >
                                                    <Eye size={18} />
                                                </Link>

                                                <Link
                                                    to={`/alunos/editar/${aluno.id}`}
                                                    title="Editar aluno"
                                                >
                                                    <Pencil size={18} />
                                                </Link>

                                                <button
                                                    type="button"
                                                    className="botao-excluir"
                                                    onClick={() => excluirAluno(aluno.id)}
                                                    title="Excluir aluno"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5">
                                            Nenhum aluno cadastrado.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                    </div>
                </div>

            </div>
        </Layout>
    )
}

export default Alunos
