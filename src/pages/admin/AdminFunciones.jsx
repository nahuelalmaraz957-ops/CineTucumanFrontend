import SeccionAdmin from '../../components/admin/SeccionAdmin.jsx'
import { FORMATOS_FUNCION } from '../../datos/administracion.js'
import { listarRecurso, pedirCatalogo } from '../../servicios/admin.js'
import { formatearFechaCorta, formatearMoneda } from '../../utilidades/formatos.js'

const CONFIGURACION = {
  recurso: 'funciones',
  titulo: 'Funciones próximas',
  singular: 'función',
  textoVacio: 'No hay funciones próximas. Agregá una para que se pueda comprar.',
  nombreFila: (funcion) => `${funcion.pelicula} (${funcion.fecha} ${funcion.horario})`,
  pedirFilas: (signal) => listarRecurso('funciones', { proximas: true }, signal),
  pedirExtras: async (signal) => {
    const [peliculas, salas] = await Promise.all([listarRecurso('peliculas', {}, signal), pedirCatalogo('salas', signal)])

    return { peliculas, salas }
  },
  columnas: [
    { titulo: 'Película', valor: (funcion) => funcion.pelicula },
    { titulo: 'Sucursal y sala', valor: (funcion) => `${funcion.sucursal} · ${funcion.sala}` },
    { titulo: 'Fecha', valor: (funcion) => formatearFechaCorta(funcion.fecha) },
    { titulo: 'Horario', valor: (funcion) => funcion.horario },
    { titulo: 'Formato', valor: (funcion) => `${funcion.formato} · ${funcion.idioma}` },
    { titulo: 'Precio', valor: (funcion) => formatearMoneda(funcion.precio) },
    { titulo: 'Vendidas', valor: (funcion) => `${funcion.vendidas} de ${funcion.capacidad}` },
  ],
  armarCampos: (extras) => [
    {
      nombre: 'peliculaId',
      etiqueta: 'Película',
      tipo: 'select',
      requerido: true,
      opciones: extras.peliculas.map((pelicula) => ({ valor: String(pelicula.id), etiqueta: pelicula.titulo })),
    },
    {
      nombre: 'salaId',
      etiqueta: 'Sala',
      tipo: 'select',
      requerido: true,
      opciones: extras.salas.map((sala) => ({ valor: String(sala.id), etiqueta: `${sala.sucursal} · ${sala.nombre}` })),
      ayuda: 'No se puede cambiar la sala de una función que ya vendió entradas.',
    },
    {
      nombre: 'iniciaEn',
      etiqueta: 'Fecha y hora de inicio',
      tipo: 'datetime-local',
      requerido: true,
      ayuda: 'En horario de Tucumán.',
    },
    { nombre: 'formato', etiqueta: 'Formato', tipo: 'select', requerido: true, opciones: FORMATOS_FUNCION },
    { nombre: 'idioma', etiqueta: 'Idioma', tipo: 'text', maxLength: 30, ayuda: 'Por ejemplo Doblada o Subtitulada.' },
    { nombre: 'precio', etiqueta: 'Precio de cada entrada ($)', tipo: 'number', requerido: true, min: 0.01, paso: 0.01 },
  ],
  valoresIniciales: (funcion) => ({
    peliculaId: funcion ? String(funcion.peliculaId) : '',
    salaId: funcion ? String(funcion.salaId) : '',
    iniciaEn: funcion ? `${funcion.fecha}T${funcion.horario}` : '',
    formato: funcion?.formato ?? '2D',
    idioma: funcion?.idioma ?? '',
    precio: funcion?.precio ?? '',
  }),
  armarDatos: (valores) => ({
    peliculaId: Number(valores.peliculaId),
    salaId: Number(valores.salaId),
    // Tucumán no cambia de horario: siempre es UTC-3
    iniciaEn: `${valores.iniciaEn}:00-03:00`,
    formato: valores.formato,
    ...(valores.idioma.trim() ? { idioma: valores.idioma.trim() } : {}),
    precio: Number(valores.precio),
  }),
}

const AdminFunciones = () => <SeccionAdmin configuracion={CONFIGURACION} />

export default AdminFunciones
