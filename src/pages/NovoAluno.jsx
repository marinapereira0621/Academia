
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import { supabase } from '../supabase'
import './NovoAluno.css'

function NovoAluno() {
    const navegar = useNavigate()
    const { id } = useParams()
    const editando = Boolean(id)

    const [nome, setNome] = useState('')
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [objetivo, setObjetivo] = useState('')
    const [treinadorId, setTreinadorId] = useState('')
    const [treinadores, setTreinadores] = useState([])
    const [erro, setErro] = useState('')
    const [sucesso, setSucesso] = useState('')
    const [carregando, setCarregando] = useState(false)

    useEffect(() => {
        async function iniciar() {
            const { data: lista } = await supabase
                .from('treinadores')
                .select('id, nome')
                .order('nome')

            setTreinadores(lista || [])

            if (editando) {
                const { data, error } = await supabase
                    .from('alunos_academia')
                    .select('*')
                    .eq('id', id)
                    .single()

                if (error) {
                    setErro('Não foi possível encontrar o aluno.')
                    return
                }

                setNome(data.nome)
                setPeso(String(data.peso))
                setAltura(String(data.altura))
                setObjetivo(data.objetivo)
                setTreinadorId(data.treinador_id || '')
            }
        }

        iniciar()
    }, [id, editando])

    async function salvar(e) {
        e.preventDefault()
        setErro('')
        setSucesso('')

        const pesoNumero = Number(peso.replace(',', '.'))
        const alturaNumero = Number(altura.replace(',', '.'))

        if (!nome.trim() || !peso || !altura || !objetivo.trim()) {
            setErro('Preencha todos os campos obrigatórios.')
            return
        }

        if (!Number.isFinite(pesoNumero) || pesoNumero <= 0) {
            setErro('Informe um peso válido.')
            return
        }

        if (!Number.isFinite(alturaNumero) || alturaNumero <= 0) {
            setErro('Informe uma altura válida.')
            return
        }

        setCarregando(true)

        const dados = {
            nome: nome.trim(),
            peso: pesoNumero,
            altura: alturaNumero,
            objetivo: objetivo.trim(),
            treinador_id: treinadorId || null
        }

        const resultado = editando
            ? await supabase.from('alunos_academia').update(dados).eq('id', id)
            : await supabase.from('alunos_academia').insert([dados])

        setCarregando(false)

        if (resultado.error) {
            setErro('Não foi possível salvar. Verifique os dados e tente novamente.')
            return
        }

        setSucesso(editando ? 'Aluno atualizado com sucesso!' : 'Aluno cadastrado com sucesso!')
        setTimeout(() => navegar('/alunos'), 900)
    }

    return (
        <Layout>
            <div className="formulario-aluno">
                <h1>{editando ? 'Editar aluno' : 'Cadastrar aluno'}</h1>
                <p>Preencha as informações do aluno.</p>

                <form onSubmit={salvar}>
                    <CampoTexto label="Nome do aluno" valor={nome} aoMudar={setNome} placeholder="Nome completo" />
                    <CampoTexto label="Peso (kg)" tipo="number" passo="0.01" valor={peso} aoMudar={setPeso} placeholder="Ex.: 70" />
                    <CampoTexto label="Altura (m)" tipo="number" passo="0.01" valor={altura} aoMudar={setAltura} placeholder="Ex.: 1.75" />
                    <CampoTexto label="Objetivo" valor={objetivo} aoMudar={setObjetivo} placeholder="Ex.: Hipertrofia, emagrecimento..." />

                    <div className="campo-texto">
                        <label>Treinador responsável (opcional)</label>
                        <select value={treinadorId} onChange={(e) => setTreinadorId(e.target.value)}>
                            <option value="">Sem treinador definido</option>
                            {treinadores.map((treinador) => (
                                <option key={treinador.id} value={treinador.id}>
                                    {treinador.nome}
                                </option>
                            ))}
                        </select>
                    </div>

                    {erro && <div className="aviso-erro">{erro}</div>}
                    {sucesso && <div className="aviso-sucesso">{sucesso}</div>}

                    <div className="botoes-formulario">
                        <Botao tipo="submit" disabled={carregando}>
                            {carregando ? 'Salvando...' : 'Salvar aluno'}
                        </Botao>
                        <Botao variante="secundario" onClick={() => navegar('/alunos')}>
                            Cancelar
                        </Botao>
                    </div>
                </form>
            </div>
        </Layout>
    )
}

export default NovoAluno
