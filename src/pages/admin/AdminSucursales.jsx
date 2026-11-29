import SeccionAdmin from '../../components/admin/SeccionAdmin.jsx'
import { listarRecurso, pedirCatalogo } from '../../servicios/admin.js'

const textoOpcional = (texto) => texto.trim() || null

const ENLACES = [
  { tipo: 'sitio', campo: 'enlaceSitio', etiqueta: 'Sitio oficial' },
  { tipo: 'instagram', campo: 'enlaceInstagram', etiqueta: 'Instagram' },
  { tipo: 'facebook', campo: 'enlaceFacebook', etiqueta: 'Facebook' },
]

const CONFIGURACION = {
  recurso: 'sucursales',
  titulo: 'Sucursales',
  singular: 'sucursal',
  textoVacio: 'Todavía no hay sucursales.',
  nombreFila: (sucursal) => sucursal.nombre,
  pedirFilas: (signal) => listarRecurso('sucursales', {}, signal),
  pedirExtras: async (signal) => ({ ciudades: await pedirCatalogo('ciudades', signal) }),
  imagen: { campo: 'imagen', ruta: 'imagen' },
  columnas: [
    {
      titulo: 'Imagen',
      valor: (sucursal) =>
        sucursal.imagenUrl ? (
          <img src={sucursal.imagenUrl} alt="" width="80" height="50" className="rounded object-fit-cover" />
        ) : (
          '—'
        ),
    },
    { titulo: 'Nombre', valor: (sucursal) => sucursal.nombre },
    { titulo: 'Ciudad', valor: (sucursal) => sucursal.ciudad },
    { titulo: 'Dirección', valor: (sucursal) => sucursal.direccion },
    { titulo: 'Destacada', valor: (sucursal) => (sucursal.destacada ? 'Sí' : 'No') },
  ],
  armarCampos: (extras, sucursal) => [
    {
      nombre: 'slug',
      etiqueta: 'Identificador (slug)',
      tipo: 'text',
      requerido: true,
      maxLength: 60,
      deshabilitado: Boolean(sucursal),
      ayuda: 'Va en minúsculas y con guiones, por ejemplo cine-atlas-via-24. No se puede cambiar después.',
    },
    { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text', requerido: true, maxLength: 80 },
    {
      nombre: 'ciudadId',
      etiqueta: 'Ciudad',
      tipo: 'select',
      requerido: true,
      opciones: extras.ciudades.map((ciudad) => ({ valor: String(ciudad.id), etiqueta: ciudad.nombre })),
    },
    { nombre: 'direccion', etiqueta: 'Dirección', tipo: 'text', requerido: true, maxLength: 100 },
    { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea' },
    { nombre: 'referencia', etiqueta: 'Referencia para llegar', tipo: 'text', maxLength: 120 },
    { nombre: 'destacada', etiqueta: 'Destacada (aparece en la portada)', tipo: 'casilla' },
    ...ENLACES.map((enlace) => ({
      nombre: enlace.campo,
      etiqueta: enlace.etiqueta,
      tipo: 'url',
      maxLength: 200,
      ayuda: 'Con la dirección completa, por ejemplo https://…',
    })),
    {
      nombre: 'imagen',
      etiqueta: 'Imagen',
      tipo: 'archivo',
      ayuda: sucursal
        ? 'Elegí una imagen solo si querés reemplazar la actual. JPG, PNG o WebP, hasta 5 MB.'
        : 'JPG, PNG o WebP, hasta 5 MB.',
    },
  ],
  valoresIniciales: (sucursal) => ({
    slug: sucursal?.slug ?? '',
    nombre: sucursal?.nombre ?? '',
    ciudadId: sucursal ? String(sucursal.ciudadId) : '',
    direccion: sucursal?.direccion ?? '',
    descripcion: sucursal?.descripcion ?? '',
    referencia: sucursal?.referencia ?? '',
    destacada: sucursal?.destacada ?? false,
    ...Object.fromEntries(
      ENLACES.map((enlace) => [enlace.campo, sucursal?.enlaces.find((actual) => actual.tipo === enlace.tipo)?.url ?? '']),
    ),
    imagen: null,
  }),
  armarDatos: (valores, sucursal) => ({
    ...(sucursal ? {} : { slug: valores.slug.trim() }),
    nombre: valores.nombre.trim(),
    ciudadId: Number(valores.ciudadId),
    direccion: valores.direccion.trim(),
    descripcion: textoOpcional(valores.descripcion),
    referencia: textoOpcional(valores.referencia),
    destacada: valores.destacada,
    enlaces: ENLACES.filter((enlace) => valores[enlace.campo].trim()).map((enlace) => ({
      tipo: enlace.tipo,
      url: valores[enlace.campo].trim(),
    })),
  }),
}

const AdminSucursales = () => <SeccionAdmin configuracion={CONFIGURACION} />

export default AdminSucursales
