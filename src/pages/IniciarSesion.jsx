import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Col, Container, Form, Row, Spinner } from 'react-bootstrap'
import CampoFormulario from '../components/formularios/CampoFormulario.jsx'
import SesionActiva from '../components/sesion/SesionActiva.jsx'
import Seo from '../components/seo/Seo.jsx'
import { RUTA_INICIO, RUTA_RECUPERAR_CONTRASENA, RUTA_REGISTRO } from '../datos/rutas.js'
import useFormulario from '../hooks/useFormulario.js'
import { useSesion } from '../hooks/useSesion.js'
import { iniciarSesionEnBackend } from '../servicios/auth.js'
import { describirErrorDelBackend } from '../utilidades/errores.js'
import { validarContrasenaDeIngreso, validarCorreo } from '../utilidades/validaciones.js'

const VALORES_INICIALES = { correo: '', contrasena: '' }

const REGLAS = {
  correo: (valores) => validarCorreo(valores.correo),
  contrasena: (valores) => validarContrasenaDeIngreso(valores.contrasena),
}

const IniciarSesion = () => {
  const navigate = useNavigate()
  const ubicacion = useLocation()
  const { usuario, iniciarSesion } = useSesion()
  const [error, setError] = useState('')
  const [estaEnviando, setEstaEnviando] = useState(false)

  const ingresar = async (datos) => {
    setError('')
    setEstaEnviando(true)

    try {
      const sesion = await iniciarSesionEnBackend({ correo: datos.correo.trim(), contrasena: datos.contrasena })

      iniciarSesion(sesion.token, sesion.usuario)
      navigate(ubicacion.state?.desde ?? RUTA_INICIO, { replace: true })
    } catch (fallo) {
      setError(describirErrorDelBackend(fallo))
      setEstaEnviando(false)
    }
  }

  const { valores, errores, cambiarValor, enviar } = useFormulario(VALORES_INICIALES, REGLAS, {
    alEnviarValido: ingresar,
    limpiarAlEnviar: false,
  })

  if (usuario) return <SesionActiva />

  return (
    <Container className="py-5">
      <Seo
        titulo="Iniciar sesión | Cine Tucumán"
        descripcion="Iniciá sesión en Cine Tucumán para continuar con tu compra."
      />
      <meta name="robots" content="noindex" />
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={5}>
          <Card>
            <Card.Body className="p-4">
              <h1 className="mb-2">Iniciar sesión</h1>
              <p className="text-body-secondary mb-4">Accedé a tu cuenta para continuar con tu compra.</p>
              <Form noValidate onSubmit={enviar}>
                <CampoFormulario
                  id="inicio-correo"
                  nombre="correo"
                  etiqueta="Correo electrónico"
                  tipo="email"
                  valor={valores.correo}
                  error={errores.correo}
                  autoComplete="email"
                  alCambiar={cambiarValor}
                />
                <CampoFormulario
                  id="inicio-contrasena"
                  nombre="contrasena"
                  etiqueta="Contraseña"
                  tipo="password"
                  valor={valores.contrasena}
                  error={errores.contrasena}
                  autoComplete="current-password"
                  alCambiar={cambiarValor}
                />
                <p className="small mb-4">
                  <Link to={RUTA_RECUPERAR_CONTRASENA}>¿Olvidaste tu contraseña?</Link>
                </p>
                {error && (
                  <Alert variant="danger" role="alert">
                    {error}
                  </Alert>
                )}
                <Button type="submit" variant="marca" size="lg" className="w-100" disabled={estaEnviando}>
                  {estaEnviando ? (
                    <>
                      <Spinner animation="border" size="sm" role="status" aria-hidden="true" /> Ingresando…
                    </>
                  ) : (
                    'Iniciar sesión'
                  )}
                </Button>
              </Form>
              <p className="text-center mt-4 mb-0">
                ¿No tenés cuenta? <Link to={RUTA_REGISTRO}>Registrate</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default IniciarSesion
