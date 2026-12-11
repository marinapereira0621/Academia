
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import Layout from '../components/Layout'
import Botao from '../components/Botao'
import { supabase } from '../supabase'
import './Treinadores.css'

function Treinadores() {
    const [treinadores, setTreinadores] = useState([])
    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState('')

    async function carregar() {
        const { data, error } = await supabase
            .from('treinadores')
            .select('*')
            .order('nome')

        if (error) {
            setErro('Não foi possível carregar os treinadores.')
            return
        }

        setTreinadores(data || [])
    }

    async function excluir(id) {
        if (!window.confirm('Deseja realmente excluir este treinador?')) return

        const { error } = await supabase
            .from('treinadores')
            .delete()
            .eq('id', id)

        if (error) {
            setErro('Erro ao excluir treinador.')
            return
        }

        setMensagem('Treinador excluído com sucesso!')
        carregar()
    }

    useEffect(() => {
        carregar()
    }, [])

    return (
        <Layout>
            <div className="pagina-treinadores">
                <div className="cabecalho-listagem">
                    <div>
                        <h1>Treinadores</h1>
                        <p>Gerencie os profissionais da academia.</p>
                    </div>

                    <Link to="/treinadores/novo">
                        <Botao><Plus size={17} /> Novo treinador</Botao>
                    </Link>
                </div>

                {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}
                {erro && <p className="mensagem-erro-lista">{erro}</p>}

                <div className="tabela-container">
                    <div className="tabela-responsiva">
                        <table>
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>E-mail</th>
                                    <th>Telefone</th>
                                    <th>Especialidade</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {treinadores.map((treinador) => (
                                    <tr key={treinador.id}>
                                        <td>{treinador.nome}</td>
                                        <td>{treinador.email}</td>
                                        <td>{treinador.telefone || '-'}</td>
                                        <td>{treinador.especialidade}</td>
                                        <td className="acoes-aluno">
                                            <Link to={`/treinadores/editar/${treinador.id}`}>
                                                <Pencil size={18} />
                                            </Link>
                                            <button onClick={() => excluir(treinador.id)}>
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {treinadores.length === 0 && (
                                    <tr>
                                        <td colSpan="5">Nenhum treinador cadastrado.</td>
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

export default Treinadores
