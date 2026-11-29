import { Badge } from 'react-bootstrap'
import SeccionAdmin from '../../components/admin/SeccionAdmin.jsx'
import { ESTADOS_PELICULA } from '../../datos/administracion.js'
import { listarRecurso, pedirCatalogo } from '../../servicios/admin.js'
import { formatearFechaCorta } from '../../utilidades/formatos.js'

const textoOpcional = (texto) => texto.trim() || null

const aOpciones = (lista) => lista.map((elemento) => ({ valor: String(elemento.id), etiqueta: elemento.nombre }))

const CONFIGURACION = {
  recurso: 'peliculas',
  titulo: 'Películas',
  singular: 'película',
  textoVacio: 'Todavía no hay películas.',
  nombreFila: (pelicula) => pelicula.titulo,
  pedirFilas: (signal) => listarRecurso('peliculas', {}, signal),
  pedirExtras: async (signal) => {
    const [clasificaciones, generos] = await Promise.all([
      pedirCatalogo('clasificaciones', signal),
      pedirCatalogo('generos', signal),
    ])

    return { clasificaciones, generos }
  },
  imagen: { campo: 'poster', ruta: 'poster' },
  columnas: [
    {
      titulo: 'Póster',
      valor: (pelicula) => <img src={pelicula.posterUrl} alt="" width="40" height="60" className="rounded object-fit-cover" />,
    },
    { titulo: 'Título', valor: (pelicula) => pelicula.titulo },
    {
      titulo: 'Estado',
      valor: (pelicula) => (
        <Badge bg={pelicula.estado === 'en-cartelera' ? 'success' : 'secondary'}>
          {ESTADOS_PELICULA.find((estado) => estado.valor === pelicula.estado)?.etiqueta}
        </Badge>
      ),
    },
    { titulo: 'Estreno', valor: (pelicula) => (pelicula.fechaEstreno ? formatearFechaCorta(pelicula.fechaEstreno) : '—') },
    { titulo: 'Destacada', valor: (pelicula) => (pelicula.destacada ? 'Sí' : 'No') },
  ],
  armarCampos: (extras, pelicula) => [
    {
      nombre: 'slug',
      etiqueta: 'Identificador (slug)',
      tipo: 'text',
      requerido: true,
      maxLength: 80,
      deshabilitado: Boolean(pelicula),
      ayuda: 'Va en minúsculas y con guiones, por ejemplo toy-story-5. Es la dirección de la ficha y no se puede cambiar después.',
    },
    { nombre: 'titulo', etiqueta: 'Título', tipo: 'text', requerido: true, maxLength: 150 },
    { nombre: 'tituloOriginal', etiqueta: 'Título original', tipo: 'text', maxLength: 150 },
    { nombre: 'sinopsis', etiqueta: 'Sinopsis', tipo: 'textarea' },
    { nombre: 'duracionMinutos', etiqueta: 'Duración (minutos)', tipo: 'number', min: 1, max: 32767, paso: 1 },
    {
      nombre: 'clasificacionId',
      etiqueta: 'Clasificación',
      tipo: 'select',
      opciones: aOpciones(extras.clasificaciones),
    },
    { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', requerido: true, opciones: ESTADOS_PELICULA },
    { nombre: 'destacada', etiqueta: 'Destacada (aparece en la portada)', tipo: 'casilla' },
    { nombre: 'fechaEstreno', etiqueta: 'Fecha de estreno', tipo: 'date' },
    {
      nombre: 'trailerYoutube',
      etiqueta: 'Tráiler de YouTube',
      tipo: 'text',
      maxLength: 20,
      ayuda: 'Solo el código del video: en youtube.com/watch?v=abc123, es abc123.',
    },
    { nombre: 'director', etiqueta: 'Director', tipo: 'text', maxLength: 100 },
    { nombre: 'paisOrigen', etiqueta: 'País de origen', tipo: 'text', maxLength: 60 },
    {
      nombre: 'generoIds',
      etiqueta: 'Géneros',
      tipo: 'casillas',
      opciones: extras.generos.map((genero) => ({ valor: genero.id, etiqueta: genero.nombre })),
    },
    {
      nombre: 'poster',
      etiqueta: 'Póster',
      tipo: 'archivo',
      requerido: !pelicula,
      ayuda: pelicula
        ? 'Elegí una imagen solo si querés reemplazar el póster actual. JPG, PNG o WebP, hasta 5 MB.'
        : 'JPG, PNG o WebP, hasta 5 MB.',
    },
  ],
  valoresIniciales: (pelicula) => ({
    slug: pelicula?.slug ?? '',
    titulo: pelicula?.titulo ?? '',
    tituloOriginal: pelicula?.tituloOriginal ?? '',
    sinopsis: pelicula?.sinopsis ?? '',
    duracionMinutos: pelicula?.duracionMinutos ?? '',
    clasificacionId: pelicula?.clasificacionId ? String(pelicula.clasificacionId) : '',
    estado: pelicula?.estado ?? 'en-cartelera',
    destacada: pelicula?.destacada ?? false,
    fechaEstreno: pelicula?.fechaEstreno ?? '',
    trailerYoutube: pelicula?.trailerYoutube ?? '',
    director: pelicula?.director ?? '',
    paisOrigen: pelicula?.paisOrigen ?? '',
    generoIds: pelicula?.generoIds ?? [],
    poster: null,
  }),
  armarDatos: (valores, pelicula) => ({
    // El backend pide posterArchivo al crear: se usa un nombre provisorio y la imagen real se sube enseguida
    ...(pelicula ? {} : { slug: valores.slug.trim(), posterArchivo: `${valores.slug.trim()}.jpg` }),
    titulo: valores.titulo.trim(),
    tituloOriginal: textoOpcional(valores.tituloOriginal),
    sinopsis: textoOpcional(valores.sinopsis),
    duracionMinutos: valores.duracionMinutos === '' ? null : Number(valores.duracionMinutos),
    clasificacionId: valores.clasificacionId === '' ? null : Number(valores.clasificacionId),
    estado: valores.estado,
    destacada: valores.destacada,
    fechaEstreno: valores.fechaEstreno || null,
    trailerYoutube: textoOpcional(valores.trailerYoutube),
    director: textoOpcional(valores.director),
    paisOrigen: textoOpcional(valores.paisOrigen),
    generoIds: valores.generoIds,
  }),
}

const AdminPeliculas = () => <SeccionAdmin configuracion={CONFIGURACION} />

export default AdminPeliculas
