import { RUTA_ADMIN } from './rutas.js'

export const SECCIONES_ADMIN = [
  { ruta: `${RUTA_ADMIN}/peliculas`, etiqueta: 'Películas' },
  { ruta: `${RUTA_ADMIN}/sucursales`, etiqueta: 'Sucursales' },
  { ruta: `${RUTA_ADMIN}/productos`, etiqueta: 'Productos' },
]

export const CATEGORIAS_PRODUCTO = [
  { valor: 'combo', etiqueta: 'Combo' },
  { valor: 'snack', etiqueta: 'Snack' },
  { valor: 'bebida', etiqueta: 'Bebida' },
]

export const ESTADOS_PELICULA = [
  { valor: 'en-cartelera', etiqueta: 'En cartelera' },
  { valor: 'proximamente', etiqueta: 'Próximamente' },
]

export const TIPOS_DE_IMAGEN = 'image/jpeg,image/png,image/webp'
