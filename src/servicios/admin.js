import clienteBackend from './backend.js'

const conToken = (token) => ({ headers: { Authorization: `Bearer ${token}` } })

export const listarRecurso = async (recurso, parametros, signal) => {
  const { data } = await clienteBackend.get(`/${recurso}`, { params: parametros, signal })

  return data
}

export const pedirCatalogo = async (nombre, signal) => {
  const { data } = await clienteBackend.get(`/catalogos/${nombre}`, { signal })

  return data
}

export const crearRecurso = async (recurso, datos, token) => {
  const { data } = await clienteBackend.post(`/${recurso}`, datos, conToken(token))

  return data
}

export const actualizarRecurso = async (recurso, id, datos, token) => {
  const { data } = await clienteBackend.patch(`/${recurso}/${id}`, datos, conToken(token))

  return data
}

export const eliminarRecurso = async (recurso, id, token) => {
  const { data } = await clienteBackend.delete(`/${recurso}/${id}`, conToken(token))

  return data
}

export const subirImagen = async (recurso, id, ruta, archivo, token) => {
  const formulario = new FormData()

  formulario.append('archivo', archivo)

  const { data } = await clienteBackend.post(`/${recurso}/${id}/${ruta}`, formulario, conToken(token))

  return data
}
