import { TIPO_CANDYBAR, TIPO_ENTRADA, calcularTotal } from './carrito.js'
import { obtenerFechaDeHoy, obtenerHoraActual } from './fechas.js'
import { yaEmpezo } from './funciones.js'

const armarEntrada = (item, obtenerPelicula) => {
  const pelicula = obtenerPelicula(item.idPelicula)

  return {
    pelicula: pelicula.titulo,
    fecha: item.fecha,
    horario: item.horario,
    sucursal: item.sucursal,
    sala: item.sala,
    formato: item.formato,
    idioma: item.idioma,
    butacas: item.butacas,
    cantidad: item.cantidad,
    precioUnitario: item.precioUnitario,
  }
}

export const armarResumen = (items, obtenerPelicula) => ({
  entradas: items.filter((item) => item.tipo === TIPO_ENTRADA).map((item) => armarEntrada(item, obtenerPelicula)),
  productos: items
    .filter((item) => item.tipo === TIPO_CANDYBAR)
    .map(({ nombre, cantidad, precioUnitario }) => ({ nombre, cantidad, precioUnitario })),
  total: calcularTotal(items),
})

export const obtenerEntradasQueYaEmpezaron = (items, obtenerPelicula) => {
  const hoy = obtenerFechaDeHoy()
  const hora = obtenerHoraActual()

  return items
    .filter((item) => item.tipo === TIPO_ENTRADA && yaEmpezo(item, hoy, hora))
    .map((item) => armarEntrada(item, obtenerPelicula))
}
