import { matchPath } from 'react-router-dom'
import { RUTA_BUTACAS, RUTA_FUNCIONES, RUTA_PELICULAS } from '../datos/rutas.js'
import { TIPO_ENTRADA } from './carrito.js'

const obtenerIdPeliculaDeLaPagina = (ubicacion, idPeliculaRegistrada) => {
  const detalle = matchPath(`${RUTA_PELICULAS}/:idPelicula`, ubicacion.pathname)

  if (detalle) return detalle.params.idPelicula

  const butacas = matchPath(`${RUTA_BUTACAS}/:idFuncion`, ubicacion.pathname)

  if (butacas) return idPeliculaRegistrada

  if (ubicacion.pathname === RUTA_FUNCIONES) return new URLSearchParams(ubicacion.search).get('pelicula')

  return null
}

export const obtenerPeliculaDelCarrito = (items) => {
  const entrada = items.find((item) => item.tipo === TIPO_ENTRADA)

  return entrada ? entrada.idPelicula : null
}

export const obtenerPeliculaEnJuego = (ubicacion, idPeliculaDelCarrito, obtenerPelicula, idPeliculaRegistrada) => {
  const idDeLaPagina = obtenerIdPeliculaDeLaPagina(ubicacion, idPeliculaRegistrada)

  return (obtenerPelicula(idDeLaPagina) ? idDeLaPagina : idPeliculaDelCarrito) ?? null
}
