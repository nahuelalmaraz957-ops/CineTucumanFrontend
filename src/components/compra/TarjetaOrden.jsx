import { Badge, Button, Card } from 'react-bootstrap'
import { obtenerFechaDeHoy, obtenerHoraActual } from '../../utilidades/fechas.js'
import { formatearEstadoOrden, formatearFechaHora } from '../../utilidades/formatos.js'
import { yaEmpezo } from '../../utilidades/funciones.js'
import ResumenCompra from './ResumenCompra.jsx'

const ESTADO_PAGADA = 'pagada'
const ESTADO_CANCELADA = 'cancelada'

const TarjetaOrden = ({ orden, estaCancelando, alCancelar }) => {
  const hoy = obtenerFechaDeHoy()
  const hora = obtenerHoraActual()
  const estaCancelada = orden.estado === ESTADO_CANCELADA
  const puedeCancelar = orden.estado === ESTADO_PAGADA && orden.entradas.every((entrada) => !yaEmpezo(entrada, hoy, hora))

  return (
    <Card className="mb-3">
      <Card.Body>
        <div className="d-flex flex-column flex-sm-row justify-content-between gap-2 mb-3">
          <div>
            <Card.Title as="h2" className="h5 mb-1">
              Orden {orden.numero}
            </Card.Title>
            <Card.Text className="text-body-secondary mb-0">{formatearFechaHora(orden.creadaEn)}</Card.Text>
          </div>
          <div>
            <Badge bg={estaCancelada ? 'secondary' : 'primary'}>
              {formatearEstadoOrden(orden.estado)}
            </Badge>
          </div>
        </div>
        {estaCancelada ? (
          <p className="text-body-secondary mb-0">Esta compra se canceló y las butacas quedaron libres.</p>
        ) : (
          <ResumenCompra resumen={orden} />
        )}
        {puedeCancelar && (
          <Button
            variant="outline-light"
            className="mt-3"
            disabled={estaCancelando}
            aria-label={`Cancelar la compra ${orden.numero}`}
            onClick={() => alCancelar(orden)}
          >
            {estaCancelando ? 'Cancelando…' : 'Cancelar compra'}
          </Button>
        )}
      </Card.Body>
    </Card>
  )
}

export default TarjetaOrden
