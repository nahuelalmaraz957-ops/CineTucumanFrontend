import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Alert, Button, Col, Container, Row, Spinner } from 'react-bootstrap'
import FiltrosFunciones from '../components/funciones/FiltrosFunciones.jsx'
import TarjetaFuncion from '../components/funciones/TarjetaFuncion.jsx'
import Seo from '../components/seo/Seo.jsx'
import { FORMATO_TODOS } from '../datos/filtros.js'
import { RUTA_PELICULAS } from '../datos/rutas.js'
import { pedirFunciones } from '../servicios/funciones.js'
import { useCatalogo } from '../hooks/useCatalogo.js'
import { useSolicitud } from '../hooks/useSolicitud.js'
import { obtenerFechaDeHoy, obtenerHoraActual } from '../utilidades/fechas.js'
import { yaEmpezo } from '../utilidades/funciones.js'

const Funciones = () => {
  const { obtenerPelicula, obtenerIdDePelicula } = useCatalogo()
  const [parametros] = useSearchParams()
  const idPelicula = parametros.get('pelicula')
  const pelicula = obtenerPelicula(idPelicula)
  const sinPelicula = pelicula === undefined
  const { datos, error, cargando, reintentar } = useSolicitud(sinPelicula ? null : `funciones:${idPelicula}`, (signal) =>
    pedirFunciones(pelicula.peliculaId, obtenerIdDePelicula, signal),
  )
  const funcionesDePelicula = datos ?? []
  const fechas = [...new Set(funcionesDePelicula.map((funcion) => funcion.fecha))]

  const [fechaElegida, setFechaElegida] = useState('')
  const [formato, setFormato] = useState(FORMATO_TODOS)

  const hoy = obtenerFechaDeHoy()
  const hora = obtenerHoraActual()
  const tieneFuncionesPorEmpezar = (dia) =>
    funcionesDePelicula.some((funcion) => funcion.fecha === dia && !yaEmpezo(funcion, hoy, hora))
  const fechaPorDefecto = fechas.find(tieneFuncionesPorEmpezar) ?? fechas[0]
  const fecha = fechas.includes(fechaElegida) ? fechaElegida : fechaPorDefecto
  const funcionesDelDia = funcionesDePelicula.filter(
    (funcion) => funcion.fecha === fecha && (formato === FORMATO_TODOS || funcion.formato === formato),
  )

  return (
    <Container className="py-4">
      <Seo
        titulo={sinPelicula ? 'Funciones | Cine Tucumán' : `Funciones de ${pelicula.titulo} | Cine Tucumán`}
        descripcion="Elegí la fecha, el formato y el horario de tu función en Cine Tucumán."
      />
      <h1 className="mb-4">{pelicula ? `Funciones de ${pelicula.titulo}` : 'Funciones'}</h1>
      {sinPelicula ? (
        <div className="text-center py-5">
          <p className="lead">Elegí una película para ver sus funciones.</p>
          <Button as={Link} to={RUTA_PELICULAS} variant="marca" size="lg">
            Ver cartelera
          </Button>
        </div>
      ) : cargando ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Cargando las funciones…</span>
          </Spinner>
        </div>
      ) : error ? (
        <Alert variant="danger" role="alert">
          <p>{error}</p>
          <Button variant="marca" onClick={reintentar}>
            Reintentar
          </Button>
        </Alert>
      ) : fechas.length === 0 ? (
        <p className="text-center text-body-secondary py-5" role="status">
          Todavía no hay funciones para esta película.
        </p>
      ) : (
        <>
          <FiltrosFunciones
            fechas={fechas}
            fecha={fecha}
            formato={formato}
            alCambiarFecha={setFechaElegida}
            alCambiarFormato={setFormato}
          />
          {funcionesDelDia.length === 0 ? (
            <p className="text-center text-body-secondary py-5" role="status">
              No hay funciones con esos filtros.
            </p>
          ) : (
            <Row xs={1} sm={2} lg={3} className="g-4">
              {funcionesDelDia.map((funcion) => (
                <Col key={funcion.id}>
                  <TarjetaFuncion funcion={funcion} haEmpezado={yaEmpezo(funcion, hoy, hora)} />
                </Col>
              ))}
            </Row>
          )}
        </>
      )}
    </Container>
  )
}

export default Funciones
