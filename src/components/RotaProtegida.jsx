
import { Navigate } from 'react-router-dom'

function RotaProtegida({ sessao, children }) {
    if (!sessao) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default RotaProtegida
