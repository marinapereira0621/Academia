
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import { supabase } from '../supabase'
import './NovoTreinador.css'

function NovoTreinador() {
    const navegar = useNavigate()
    const { id } = useParams()
    const editando = Boolean(id)

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [especialidade, setEspecialidade] = useState('')
    const [erro, setErro] = useState('')
    const [sucesso, setSucesso] = useState('')
    const [carregando, setCarregando] = useState(false)

    useEffect(() => {
        async function carregar() {
            if (!editando) return

            const { data, error } = await supabase
                .from('treinadores')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                setErro('Treinador não encontrado.')
                return
            }

            setNome(data.nome)
            setEmail(data.email)
            setTelefone(data.telefone || '')
            setEspecialidade(data.especialidade)
        }

        carregar()
    }, [id, editando])

    async function salvar(e) {
        e.preventDefault()
        setErro('')
        setSucesso('')

        if (!nome.trim() || !email.trim() || !especialidade.trim()) {
            setErro('Preencha nome, e-mail e especialidade.')
            return
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setErro('Informe um e-mail válido.')
            return
        }

        setCarregando(true)

        const dados = {
            nome: nome.trim(),
            email: email.trim(),
            telefone: telefone.trim(),
            especialidade: especialidade.trim()
        }

        const resultado = editando
            ? await supabase.from('treinadores').update(dados).eq('id', id)
            : await supabase.from('treinadores').insert([dados])

        setCarregando(false)

        if (resultado.error) {
            setErro('Não foi possível salvar o treinador.')
            return
        }

        setSucesso(editando ? 'Treinador atualizado!' : 'Treinador cadastrado!')
        setTimeout(() => navegar('/treinadores'), 900)
    }

    return (
        <Layout>
            <div className="formulario-treinador">
                <h1>{editando ? 'Editar treinador' : 'Cadastrar treinador'}</h1>
                <p>Preencha os dados do profissional.</p>

                <form onSubmit={salvar}>
                    <CampoTexto label="Nome completo" valor={nome} aoMudar={setNome} placeholder="Nome do treinador" />
                    <CampoTexto label="E-mail" tipo="email" valor={email} aoMudar={setEmail} placeholder="email@exemplo.com" />
                    <CampoTexto label="Telefone" tipo="tel" valor={telefone} aoMudar={setTelefone} placeholder="Telefone" obrigatorio={false} />
                    <CampoTexto label="Especialidade" valor={especialidade} aoMudar={setEspecialidade} placeholder="Ex.: Musculação, funcional..." />

                    {erro && <div className="aviso-erro">{erro}</div>}
                    {sucesso && <div className="aviso-sucesso">{sucesso}</div>}

                    <div className="botoes-formulario">
                        <Botao tipo="submit" disabled={carregando}>
                            {carregando ? 'Salvando...' : 'Salvar treinador'}
                        </Botao>
                        <Botao variante="secundario" onClick={() => navegar('/treinadores')}>
                            Cancelar
                        </Botao>
                    </div>
                </form>
            </div>
        </Layout>
    )
}

export default NovoTreinador
