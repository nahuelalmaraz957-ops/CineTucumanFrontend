import { useEffect, useEffectEvent, useState } from 'react'
import { describirErrorDelBackend, esErrorDeSesion, esErrorNoEncontrado } from '../utilidades/errores.js'

const SIN_RESULTADO = { clave: null, datos: null, error: '', noEncontrado: false, sinSesion: false }

export const useSolicitud = (clave, pedir) => {
  const [resultado, setResultado] = useState(SIN_RESULTADO)
  const [intento, setIntento] = useState(0)
  const claveActual = clave === null ? null : `${clave}#${intento}`
  const pedirDatos = useEffectEvent(pedir)

  useEffect(() => {
    if (claveActual === null) return undefined

    const controlador = new AbortController()

    const cargar = async () => {
      try {
        const datos = await pedirDatos(controlador.signal)

        setResultado({ clave: claveActual, datos, error: '', noEncontrado: false, sinSesion: false })
      } catch (fallo) {
        if (!controlador.signal.aborted) {
          setResultado({
            clave: claveActual,
            datos: null,
            error: describirErrorDelBackend(fallo),
            noEncontrado: esErrorNoEncontrado(fallo),
            sinSesion: esErrorDeSesion(fallo),
          })
        }
      }
    }

    cargar()

    return () => controlador.abort()
  }, [claveActual])

  const respondio = claveActual !== null && resultado.clave === claveActual

  return {
    datos: respondio ? resultado.datos : null,
    error: respondio ? resultado.error : '',
    noEncontrado: respondio && resultado.noEncontrado,
    sinSesion: respondio && resultado.sinSesion,
    cargando: claveActual !== null && !respondio,
    reintentar: () => setIntento((actual) => actual + 1),
  }
}
