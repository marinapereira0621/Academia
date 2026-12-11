import { createClient } from '@supabase/supabase-js'

const URL = import.meta.env.VITE_SUPABASE_URL
const CHAVE = import.meta.env.VITE_SUPABASE_ANON_KEY

console.log('URL carregada:', Boolean(URL))
console.log('Chave carregada:', Boolean(CHAVE))

if (!URL || !CHAVE) {
    throw new Error('As variáveis do Supabase não foram carregadas. Confira o .env.')
}

export const supabase = createClient(URL, CHAVE)