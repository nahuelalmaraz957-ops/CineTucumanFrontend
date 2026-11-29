import { Link } from 'react-router-dom'
import { Button, Container } from 'react-bootstrap'
import { RUTA_INICIAR_SESION, RUTA_REGISTRO } from '../../datos/rutas.js'

const PedirSesion = ({ mensaje, desde }) => {
  return (
    <Container className="py-5 text-center">
      <p className="lead">{mensaje}</p>
      <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
        <Button as={Link} to={RUTA_INICIAR_SESION} state={{ desde }} variant="marca" size="lg">
          Iniciar sesión
        </Button>
        <Button as={Link} to={RUTA_REGISTRO} state={{ desde }} variant="outline-light" size="lg">
          Crear cuenta
        </Button>
      </div>
    </Container>
  )
}

export default PedirSesion
