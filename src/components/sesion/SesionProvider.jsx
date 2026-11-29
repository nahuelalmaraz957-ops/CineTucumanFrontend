import { useCallback, useMemo, useState } from 'react'
import { SesionContexto } from '../../contextos/SesionContexto.js'

const SIN_SESION = { token: null, usuario: null }

const SesionProvider = ({ children }) => {
  const [sesion, setSesion] = useState(SIN_SESION)

  const iniciarSesion = useCallback((token, usuario) => setSesion({ token, usuario }), [])
  const cerrarSesion = useCallback(() => setSesion(SIN_SESION), [])
  const valor = useMemo(() => ({ ...sesion, iniciarSesion, cerrarSesion }), [sesion, iniciarSesion, cerrarSesion])

  return <SesionContexto.Provider value={valor}>{children}</SesionContexto.Provider>
}

export default SesionProvider
