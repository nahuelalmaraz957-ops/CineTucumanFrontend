import { useEffect, useState } from 'react'
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { Alert, Button, Col, Container, Row } from 'react-bootstrap'
import MapaButacas from '../components/butacas/MapaButacas.jsx'
import ResumenButacas from '../components/butacas/ResumenButacas.jsx'
import CargandoPagina from '../components/comunes/CargandoPagina.jsx'
import Seo from '../components/seo/Seo.jsx'
import { MAXIMO_BUTACAS } from '../datos/butacas.js'
import { ESTADO_FUNCION_AGOTADA } from '../datos/estados.js'
import { RUTA_CANDYBAR, RUTA_PELICULAS } from '../datos/rutas.js'
import { pedirButacas, pedirFuncion } from '../servicios/funciones.js'
import { useCatalogo } from '../hooks/useCatalogo.js'
import { useSolicitud } from '../hooks/useSolicitud.js'
import { TIPO_ENTRADA } from '../utilidades/carrito.js'
import { obtenerFechaDeHoy, obtenerHoraActual } from '../utilidades/fechas.js'
import { yaEmpezo } from '../utilidades/funciones.js'
import NoEncontrada from './NoEncontrada.jsx'

const Butacas = ({ alAgregarEntrada }) => {
  const { idFuncion } = useParams()
  const navigate = useNavigate()
  const { registrarButacas, registrarPelicula } = useOutletContext()
  const { obtenerPelicula, obtenerIdDePelicula } = useCatalogo()
  const [seleccionadas, setSeleccionadas] = useState([])
  const { datos, error, noEncontrado, cargando, reintentar } = useSolicitud(`butacas:${idFuncion}`, async (signal) => {
    const [funcion, butacas] = await Promise.all([
      pedirFuncion(idFuncion, obtenerIdDePelicula, signal),
      pedirButacas(idFuncion, signal),
    ])

    return { funcion, butacas }
  })
  const funcion = datos?.funcion
  const idPelicula = funcion?.peliculaId

  useEffect(() => {
    return () => registrarButacas(0)
  }, [registrarButacas])

  useEffect(() => {
    if (idPelicula) registrarPelicula(idPelicula)
  }, [idPelicula, registrarPelicula])

  if (noEncontrado) return <NoEncontrada />

  if (cargando) return <CargandoPagina />

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger" role="alert">
          <p>{error}</p>
          <Button variant="marca" onClick={reintentar}>
            Reintentar
          </Button>
        </Alert>
      </Container>
    )
  }

  const pelicula = obtenerPelicula(funcion.peliculaId)
  const alcanzoMaximo = seleccionadas.length === MAXIMO_BUTACAS
  const haEmpezado = yaEmpezo(funcion, obtenerFechaDeHoy(), obtenerHoraActual())

  const alternarButaca = (codigo) => {
    const nuevas = seleccionadas.includes(codigo)
      ? seleccionadas.filter((elegida) => elegida !== codigo)
      : [...seleccionadas, codigo]

    setSeleccionadas(nuevas)
    registrarButacas(nuevas.length)
  }

  const agregarAlCarrito = () => {
    const elegidas = datos.butacas
      .filter((butaca) => seleccionadas.includes(butaca.codigo))
      .sort((primera, segunda) => primera.codigo.localeCompare(segunda.codigo))

    alAgregarEntrada({
      id: `${TIPO_ENTRADA}:${funcion.id}`,
      tipo: TIPO_ENTRADA,
      idFuncion: funcion.id,
      funcionId: funcion.funcionId,
      idPelicula: funcion.peliculaId,
      sucursal: funcion.sucursal,
      fecha: funcion.fecha,
      horario: funcion.horario,
      sala: funcion.sala,
      formato: funcion.formato,
      idioma: funcion.idioma,
      butacas: elegidas.map((butaca) => butaca.codigo),
      butacaIds: elegidas.map((butaca) => butaca.id),
      precioUnitario: funcion.precio,
      cantidad: elegidas.length,
    })
    navigate(RUTA_CANDYBAR)
  }

  return (
    <Container className="py-4">
      <Seo
        titulo="Elegí tus butacas | Cine Tucumán"
        descripcion="Elegí hasta 6 butacas para tu función de Cine Tucumán."
      />
      <meta name="robots" content="noindex" />
      <h1 className="mb-4">Elegí tus butacas</h1>
      {haEmpezado && (
        <p role="status">
          Esta función ya empezó. <Link to={RUTA_PELICULAS}>Ver la cartelera</Link>
        </p>
      )}
      {!haEmpezado && funcion.estado === ESTADO_FUNCION_AGOTADA && (
        <p role="status">
          Esta función está agotada. <Link to={RUTA_PELICULAS}>Ver la cartelera</Link>
        </p>
      )}
      <Row className="g-4">
        <Col xs={12} lg={8}>
          <MapaButacas
            butacas={datos.butacas}
            seleccionadas={seleccionadas}
            alcanzoMaximo={alcanzoMaximo}
            estaBloqueado={haEmpezado}
            alAlternar={alternarButaca}
          />
          <p className="small text-body-secondary text-center mt-4">
            Libre: con borde. Seleccionada: dorada. Ocupada: con ×.
          </p>
        </Col>
        <Col xs={12} lg={4}>
          <ResumenButacas
            funcion={funcion}
            pelicula={pelicula}
            seleccionadas={seleccionadas}
            alcanzoMaximo={alcanzoMaximo}
            alAgregar={agregarAlCarrito}
          />
        </Col>
      </Row>
    </Container>
  )
}

export default Butacas
