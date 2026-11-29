import clienteBackend from './backend.js'

const adaptarSesion = (respuesta) => ({ token: respuesta.access_token, usuario: respuesta.usuario })

export const iniciarSesionEnBackend = async ({ correo, contrasena }) => {
  const { data } = await clienteBackend.post('/auth/login', { correo, contrasena })

  return adaptarSesion(data)
}

export const registrarEnBackend = async ({ nombre, apellido, correo, contrasena }) => {
  const { data } = await clienteBackend.post('/auth/register', { nombre, apellido, correo, contrasena })

  return adaptarSesion(data)
}
