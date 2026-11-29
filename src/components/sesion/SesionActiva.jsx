import { Link } from 'react-router-dom'
import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import { RUTA_INICIO } from '../../datos/rutas.js'
import { useSesion } from '../../hooks/useSesion.js'

const SesionActiva = () => {
  const { usuario, cerrarSesion } = useSesion()

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={5}>
          <Card>
            <Card.Body className="p-4 text-center">
              <h1 className="h3 mb-3">Ya iniciaste sesión</h1>
              <p className="mb-4">
                Estás conectado como {usuario.nombre} {usuario.apellido}.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                <Button as={Link} to={RUTA_INICIO} variant="marca">
                  Ir al inicio
                </Button>
                <Button variant="outline-light" onClick={cerrarSesion}>
                  Cerrar sesión
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default SesionActiva
