import { Suspense } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Alert, Button, Container, Nav } from 'react-bootstrap'
import CargandoPagina from '../../components/comunes/CargandoPagina.jsx'
import PedirSesion from '../../components/sesion/PedirSesion.jsx'
import Seo from '../../components/seo/Seo.jsx'
import { SECCIONES_ADMIN } from '../../datos/administracion.js'
import { RUTA_ADMIN, RUTA_INICIO } from '../../datos/rutas.js'
import { useSesion } from '../../hooks/useSesion.js'
import { esAdministrador } from '../../utilidades/sesion.js'

const PanelAdmin = () => {
  const { usuario } = useSesion()

  if (!usuario) {
    return <PedirSesion mensaje="Para entrar al panel de administración tenés que iniciar sesión." desde={RUTA_ADMIN} />
  }

  if (!esAdministrador(usuario)) {
    return (
      <Container className="py-5">
        <Alert variant="warning" role="alert">
          <Alert.Heading as="h1" className="h4">
            Solo para administradores
          </Alert.Heading>
          <p>Tu cuenta no tiene permiso para entrar al panel de administración.</p>
          <Button as={Link} to={RUTA_INICIO} variant="marca">
            Volver al inicio
          </Button>
        </Alert>
      </Container>
    )
  }

  return (
    <Container className="py-4">
      <Seo titulo="Administración | Cine Tucumán" descripcion="Panel de administración de Cine Tucumán." />
      <meta name="robots" content="noindex" />
      <h1 className="mb-3">Administración</h1>
      <Nav as="nav" variant="pills" className="mb-4 gap-2" aria-label="Secciones de la administración">
        {SECCIONES_ADMIN.map((seccion) => (
          <Nav.Link key={seccion.ruta} as={NavLink} to={seccion.ruta}>
            {seccion.etiqueta}
          </Nav.Link>
        ))}
      </Nav>
      <Suspense fallback={<CargandoPagina />}>
        <Outlet />
      </Suspense>
    </Container>
  )
}

export default PanelAdmin
