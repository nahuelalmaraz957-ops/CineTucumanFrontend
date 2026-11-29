import { useContext } from 'react'
import { SesionContexto } from '../contextos/SesionContexto.js'

export const useSesion = () => {
  const sesion = useContext(SesionContexto)

  if (sesion === null) {
    throw new Error('useSesion se usa dentro de SesionProvider')
  }

  return sesion
}
