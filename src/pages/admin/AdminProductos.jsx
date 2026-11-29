import { Badge } from 'react-bootstrap'
import SeccionAdmin from '../../components/admin/SeccionAdmin.jsx'
import { CATEGORIAS_PRODUCTO } from '../../datos/administracion.js'
import { listarRecurso } from '../../servicios/admin.js'
import { formatearMoneda } from '../../utilidades/formatos.js'

const textoOpcional = (texto) => texto.trim() || null

const CONFIGURACION = {
  recurso: 'productos',
  titulo: 'Productos del Candy Bar',
  singular: 'producto',
  textoVacio: 'Todavía no hay productos.',
  nombreFila: (producto) => producto.nombre,
  pedirFilas: (signal) => listarRecurso('productos', {}, signal),
  columnas: [
    { titulo: 'Nombre', valor: (producto) => producto.nombre },
    {
      titulo: 'Categoría',
      valor: (producto) => CATEGORIAS_PRODUCTO.find((categoria) => categoria.valor === producto.categoria)?.etiqueta,
    },
    { titulo: 'Precio', valor: (producto) => formatearMoneda(producto.precio) },
    {
      titulo: 'Estado',
      valor: (producto) => (
        <Badge bg={producto.activo ? 'success' : 'secondary'}>{producto.activo ? 'Activo' : 'Inactivo'}</Badge>
      ),
    },
  ],
  armarCampos: (extras, producto) => [
    {
      nombre: 'slug',
      etiqueta: 'Identificador (slug)',
      tipo: 'text',
      requerido: true,
      maxLength: 60,
      deshabilitado: Boolean(producto),
      ayuda: 'Va en minúsculas y con guiones, por ejemplo combo-clasico. No se puede cambiar después.',
    },
    { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text', requerido: true, maxLength: 80 },
    { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'text', maxLength: 200 },
    { nombre: 'categoria', etiqueta: 'Categoría', tipo: 'select', requerido: true, opciones: CATEGORIAS_PRODUCTO },
    { nombre: 'precio', etiqueta: 'Precio ($)', tipo: 'number', requerido: true, min: 0.01, paso: 0.01 },
    { nombre: 'activo', etiqueta: 'Activo (se muestra en el Candy Bar)', tipo: 'casilla' },
  ],
  valoresIniciales: (producto) => ({
    slug: producto?.slug ?? '',
    nombre: producto?.nombre ?? '',
    descripcion: producto?.descripcion ?? '',
    categoria: producto?.categoria ?? '',
    precio: producto?.precio ?? '',
    activo: producto?.activo ?? true,
  }),
  armarDatos: (valores, producto) => ({
    ...(producto ? {} : { slug: valores.slug.trim() }),
    nombre: valores.nombre.trim(),
    descripcion: textoOpcional(valores.descripcion),
    categoria: valores.categoria,
    precio: Number(valores.precio),
    activo: valores.activo,
  }),
}

const AdminProductos = () => <SeccionAdmin configuracion={CONFIGURACION} />

export default AdminProductos
