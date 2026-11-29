import { lazy, Suspense, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import CargandoPagina from './components/comunes/CargandoPagina.jsx'
import Layout from './components/layout/Layout.jsx'
import {
  RUTA_ADMIN,
  RUTA_BUTACAS,
  RUTA_CANDYBAR,
  RUTA_CARRITO,
  RUTA_CHECKOUT,
  RUTA_CONFIRMACION,
  RUTA_DESCUBRIR,
  RUTA_FUNCIONES,
  RUTA_INICIAR_SESION,
  RUTA_MIS_COMPRAS,
  RUTA_PELICULAS,
  RUTA_RECUPERAR_CONTRASENA,
  RUTA_REGISTRO,
  RUTA_SUCURSALES,
  RUTA_TERMINOS,
} from './datos/rutas.js'
import Butacas from './pages/Butacas.jsx'
import CandyBar from './pages/CandyBar.jsx'
import Carrito from './pages/Carrito.jsx'
import Checkout from './pages/Checkout.jsx'
import Confirmacion from './pages/Confirmacion.jsx'
import DetallePelicula from './pages/DetallePelicula.jsx'
import Funciones from './pages/Funciones.jsx'
import Inicio from './pages/Inicio.jsx'
import IniciarSesion from './pages/IniciarSesion.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'
import Peliculas from './pages/Peliculas.jsx'
import RecuperarContrasena from './pages/RecuperarContrasena.jsx'
import Registro from './pages/Registro.jsx'
import Sucursales from './pages/Sucursales.jsx'
import Terminos from './pages/Terminos.jsx'
import { agregarProducto, contarArticulos, quitarItem, reemplazarEntrada } from './utilidades/carrito.js'
import { obtenerPeliculaDelCarrito } from './utilidades/compra.js'

const Descubrir = lazy(() => import('./pages/Descubrir.jsx'))
const MisCompras = lazy(() => import('./pages/MisCompras.jsx'))
const PanelAdmin = lazy(() => import('./pages/admin/PanelAdmin.jsx'))
const AdminPeliculas = lazy(() => import('./pages/admin/AdminPeliculas.jsx'))
const AdminFunciones = lazy(() => import('./pages/admin/AdminFunciones.jsx'))
const AdminSucursales = lazy(() => import('./pages/admin/AdminSucursales.jsx'))
const AdminProductos = lazy(() => import('./pages/admin/AdminProductos.jsx'))

const App = () => {
  const [carrito, setCarrito] = useState([])

  const agregarEntrada = (entrada) => setCarrito((actual) => reemplazarEntrada(actual, entrada))
  const agregarProductoAlCarrito = (producto) => setCarrito((actual) => agregarProducto(actual, producto))
  const quitarDelCarrito = (id) => setCarrito((actual) => quitarItem(actual, id))
  const vaciarCarrito = () => setCarrito([])

  return (
    <Routes>
      <Route
        element={
          <Layout
            cantidadEnCarrito={contarArticulos(carrito)}
            idPeliculaDelCarrito={obtenerPeliculaDelCarrito(carrito)}
          />
        }
      >
        <Route index element={<Inicio />} />
        <Route path={RUTA_FUNCIONES} element={<Funciones />} />
        <Route path={RUTA_PELICULAS} element={<Peliculas />} />
        <Route path={`${RUTA_PELICULAS}/:idPelicula`} element={<DetallePelicula />} />
        <Route
          path={RUTA_DESCUBRIR}
          element={
            <Suspense fallback={<CargandoPagina />}>
              <Descubrir />
            </Suspense>
          }
        />
        <Route path={`${RUTA_BUTACAS}/:idFuncion`} element={<Butacas alAgregarEntrada={agregarEntrada} />} />
        <Route
          path={RUTA_CANDYBAR}
          element={<CandyBar items={carrito} alAgregarProducto={agregarProductoAlCarrito} />}
        />
        <Route
          path={RUTA_CARRITO}
          element={<Carrito items={carrito} alQuitar={quitarDelCarrito} alVaciar={vaciarCarrito} />}
        />
        <Route path={RUTA_CHECKOUT} element={<Checkout items={carrito} alConfirmarCompra={vaciarCarrito} />} />
        <Route path={RUTA_CONFIRMACION} element={<Confirmacion />} />
        <Route
          path={RUTA_MIS_COMPRAS}
          element={
            <Suspense fallback={<CargandoPagina />}>
              <MisCompras />
            </Suspense>
          }
        />
        <Route
          path={RUTA_ADMIN}
          element={
            <Suspense fallback={<CargandoPagina />}>
              <PanelAdmin />
            </Suspense>
          }
        >
          <Route index element={<Navigate to={`${RUTA_ADMIN}/peliculas`} replace />} />
          <Route path="peliculas" element={<AdminPeliculas />} />
          <Route path="funciones" element={<AdminFunciones />} />
          <Route path="sucursales" element={<AdminSucursales />} />
          <Route path="productos" element={<AdminProductos />} />
        </Route>
        <Route path={RUTA_INICIAR_SESION} element={<IniciarSesion />} />
        <Route path={RUTA_RECUPERAR_CONTRASENA} element={<RecuperarContrasena />} />
        <Route path={RUTA_REGISTRO} element={<Registro />} />
        <Route path={RUTA_SUCURSALES} element={<Sucursales />} />
        <Route path={RUTA_TERMINOS} element={<Terminos />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
