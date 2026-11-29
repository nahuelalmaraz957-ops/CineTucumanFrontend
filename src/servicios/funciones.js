import clienteBackend from './backend.js'

const adaptarFuncion = (funcion, obtenerIdDePelicula) => ({
  id: String(funcion.id),
  funcionId: funcion.id,
  peliculaId: obtenerIdDePelicula(funcion.peliculaId),
  sucursal: funcion.sucursal,
  fecha: funcion.fecha,
  horario: funcion.horario,
  formato: funcion.formato,
  idioma: funcion.idioma,
  sala: funcion.sala,
  precio: funcion.precio,
  estado: funcion.estado,
})

export const pedirFunciones = async (peliculaId, obtenerIdDePelicula, signal) => {
  const { data } = await clienteBackend.get('/funciones', { params: { peliculaId, proximas: true }, signal })

  return data.map((funcion) => adaptarFuncion(funcion, obtenerIdDePelicula))
}

export const pedirFuncion = async (idFuncion, obtenerIdDePelicula, signal) => {
  const { data } = await clienteBackend.get(`/funciones/${idFuncion}`, { signal })

  return adaptarFuncion(data, obtenerIdDePelicula)
}

export const pedirButacas = async (idFuncion, signal) => {
  const { data } = await clienteBackend.get(`/funciones/${idFuncion}/butacas`, { signal })

  return data.butacas
}
