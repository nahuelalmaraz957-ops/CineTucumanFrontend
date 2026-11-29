import { TIPO_CANDYBAR, TIPO_ENTRADA } from '../utilidades/carrito.js'
import clienteBackend from './backend.js'

const conToken = (token, signal) => ({ headers: { Authorization: `Bearer ${token}` }, signal })

const agruparEntradas = (entradas) => {
  const porFuncion = new Map()

  entradas.forEach((entrada) => {
    porFuncion.set(entrada.funcionId, [...(porFuncion.get(entrada.funcionId) ?? []), entrada])
  })

  return [...porFuncion.values()].map((butacas) => ({
    funcionId: butacas[0].funcionId,
    pelicula: butacas[0].pelicula,
    fecha: butacas[0].fecha,
    horario: butacas[0].horario,
    sucursal: butacas[0].sucursal,
    sala: butacas[0].sala,
    butacas: butacas.map((entrada) => entrada.butaca).sort(),
    cantidad: butacas.length,
    precioUnitario: butacas[0].precioUnitario,
  }))
}

const adaptarOrden = (orden) => ({
  id: orden.id,
  numero: orden.numero,
  estado: orden.estado,
  creadaEn: orden.creadaEn,
  total: orden.total,
  entradas: agruparEntradas(orden.entradas),
  productos: orden.productos.map(({ nombre, cantidad, precioUnitario }) => ({ nombre, cantidad, precioUnitario })),
})

const armarPedido = (items) => {
  const entradas = items
    .filter((item) => item.tipo === TIPO_ENTRADA)
    .flatMap((item) => item.butacaIds.map((butacaId) => ({ funcionId: item.funcionId, butacaId })))
  const productos = items
    .filter((item) => item.tipo === TIPO_CANDYBAR)
    .map(({ productoId, cantidad }) => ({ productoId, cantidad }))

  return {
    ...(entradas.length > 0 && { entradas }),
    ...(productos.length > 0 && { productos }),
  }
}

export const crearOrdenEnBackend = async (items, token) => {
  const { data } = await clienteBackend.post('/ordenes', armarPedido(items), conToken(token))

  return adaptarOrden(data)
}

export const pedirMisOrdenes = async (token, signal) => {
  const { data } = await clienteBackend.get('/ordenes', conToken(token, signal))

  return data.map(adaptarOrden)
}

export const cancelarOrdenEnBackend = async (idOrden, token) => {
  const { data } = await clienteBackend.patch(`/ordenes/${idOrden}/cancelar`, null, conToken(token))

  return adaptarOrden(data)
}
