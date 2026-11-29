import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Container, Spinner } from 'react-bootstrap'
import TarjetaOrden from '../components/compra/TarjetaOrden.jsx'
import PedirSesion from '../components/sesion/PedirSesion.jsx'
import Seo from '../components/seo/Seo.jsx'
import { RUTA_MIS_COMPRAS, RUTA_PELICULAS } from '../datos/rutas.js'
import { useSesion } from '../hooks/useSesion.js'
import { useSolicitud } from '../hooks/useSolicitud.js'
import { cancelarOrdenEnBackend, pedirMisOrdenes } from '../servicios/ordenes.js'
import { avisarProblema, confirmarAccion } from '../utilidades/alertas.js'
import { describirErrorDelBackend, esErrorDeSesion } from '../utilidades/errores.js'

const MisCompras = () => {
  const { usuario, token, cerrarSesion } = useSesion()
  const [idCancelando, setIdCancelando] = useState(null)
  const { datos, error, sinSesion, cargando, reintentar } = useSolicitud(
    usuario ? `ordenes:${usuario.id}` : null,
    (signal) => pedirMisOrdenes(token, signal),
  )

  useEffect(() => {
    if (sinSesion) cerrarSesion()
  }, [sinSesion, cerrarSesion])

  const cancelar = async (orden) => {
    const confirmada = await confirmarAccion({
      titulo: `¿Cancelar la compra ${orden.numero}?`,
      texto: 'Las butacas vuelven a estar disponibles y la compra queda cancelada.',
      confirmar: 'Sí, cancelar',
      cancelar: 'No',
    })

    if (!confirmada) return

    setIdCancelando(orden.id)

    try {
      await cancelarOrdenEnBackend(orden.id, token)
      reintentar()
    } catch (fallo) {
      if (esErrorDeSesion(fallo)) {
        cerrarSesion()
      } else {
        await avisarProblema('No pudimos cancelar la compra', describirErrorDelBackend(fallo))
      }
    } finally {
      setIdCancelando(null)
    }
  }

  return (
    <Container className="py-4">
      <Seo titulo="Mis compras | Cine Tucumán" descripcion="Revisá y cancelá tus compras en Cine Tucumán." />
      <meta name="robots" content="noindex" />
      <h1 className="mb-4">Mis compras</h1>
      {!usuario ? (
        <PedirSesion mensaje="Para ver tus compras tenés que iniciar sesión." desde={RUTA_MIS_COMPRAS} />
      ) : cargando ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Cargando tus compras…</span>
          </Spinner>
        </div>
      ) : error ? (
        <Alert variant="danger" role="alert">
          <p>{error}</p>
          <Button variant="marca" onClick={reintentar}>
            Reintentar
          </Button>
        </Alert>
      ) : datos.length === 0 ? (
        <div className="text-center py-5">
          <p className="lead">Todavía no hiciste ninguna compra. ¿Vamos al cine?</p>
          <Button as={Link} to={RUTA_PELICULAS} variant="marca" size="lg">
            Ver cartelera
          </Button>
        </div>
      ) : (
        datos.map((orden) => (
          <TarjetaOrden
            key={orden.id}
            orden={orden}
            estaCancelando={idCancelando === orden.id}
            alCancelar={cancelar}
          />
        ))
      )}
    </Container>
  )
}

export default MisCompras
