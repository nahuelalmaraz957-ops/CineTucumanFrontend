import { CANTIDAD_MAXIMA } from '../datos/candybar.js'

export const TIPO_ENTRADA = 'entrada'
export const TIPO_CANDYBAR = 'candybar'

export const reemplazarEntrada = (items, entrada) => [...items.filter((item) => item.tipo !== TIPO_ENTRADA), entrada]

export const quitarItem = (items, id) => items.filter((item) => item.id !== id)

export const calcularTotal = (items) => items.reduce((total, item) => total + item.precioUnitario * item.cantidad, 0)

export const contarArticulos = (items) => items.reduce((suma, item) => suma + item.cantidad, 0)

export const crearIdProducto = (idProducto) => `${TIPO_CANDYBAR}:${idProducto}`

export const obtenerCantidad = (items, id) => items.find((item) => item.id === id)?.cantidad ?? 0

export const agregarProducto = (items, producto) => {
  const existente = items.find((item) => item.id === producto.id)

  if (!existente) return [...items, producto]

  return items.map((item) =>
    item.id === producto.id
      ? { ...item, cantidad: Math.min(CANTIDAD_MAXIMA, item.cantidad + producto.cantidad) }
      : item,
  )
}
