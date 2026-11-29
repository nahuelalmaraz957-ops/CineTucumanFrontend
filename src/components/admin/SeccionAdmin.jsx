import { useEffect, useState } from 'react'
import { Alert, Button, Modal, Spinner } from 'react-bootstrap'
import { useCatalogo } from '../../hooks/useCatalogo.js'
import { useSesion } from '../../hooks/useSesion.js'
import { useSolicitud } from '../../hooks/useSolicitud.js'
import { actualizarRecurso, crearRecurso, eliminarRecurso, subirImagen } from '../../servicios/admin.js'
import { avisarProblema, confirmarAccion } from '../../utilidades/alertas.js'
import { describirErrorDelBackend, esErrorDeSesion } from '../../utilidades/errores.js'
import FormularioAdmin from './FormularioAdmin.jsx'
import TablaAdmin from './TablaAdmin.jsx'

const ID_FORMULARIO = 'formulario-admin'

const SeccionAdmin = ({ configuracion }) => {
  const { recurso, titulo, singular, textoVacio, columnas, nombreFila, pedirFilas, pedirExtras, imagen } = configuracion
  const { token, cerrarSesion } = useSesion()
  const { recargar: recargarCatalogo } = useCatalogo()
  const [modal, setModal] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [errorDelModal, setErrorDelModal] = useState('')
  const [aviso, setAviso] = useState('')
  const [eliminando, setEliminando] = useState(false)
  const { datos, error, sinSesion, cargando, reintentar } = useSolicitud(`admin:${recurso}`, async (signal) => {
    const [filas, extras] = await Promise.all([pedirFilas(signal), pedirExtras ? pedirExtras(signal) : {}])

    return { filas, extras }
  })

  useEffect(() => {
    if (sinSesion) cerrarSesion()
  }, [sinSesion, cerrarSesion])

  const cerrarModal = () => {
    if (!guardando) setModal(null)
  }

  const actualizarTodo = () => {
    reintentar()
    recargarCatalogo()
  }

  const guardar = async (valores) => {
    const { fila } = modal
    const cuerpo = configuracion.armarDatos(valores, fila)

    setGuardando(true)
    setErrorDelModal('')

    let guardada

    try {
      guardada = fila
        ? await actualizarRecurso(recurso, fila.id, cuerpo, token)
        : await crearRecurso(recurso, cuerpo, token)
    } catch (fallo) {
      if (esErrorDeSesion(fallo)) cerrarSesion()
      else setErrorDelModal(describirErrorDelBackend(fallo))

      setGuardando(false)

      return
    }

    let problemaConLaImagen = ''
    const archivo = imagen ? valores[imagen.campo] : null

    if (archivo) {
      try {
        await subirImagen(recurso, guardada.id, imagen.ruta, archivo, token)
      } catch (fallo) {
        problemaConLaImagen = esErrorDeSesion(fallo) ? 'La sesión venció.' : describirErrorDelBackend(fallo)
      }
    }

    setGuardando(false)
    setModal(null)
    setAviso(`Se ${fila ? 'guardaron los cambios de' : 'creó'} «${nombreFila(guardada)}».`)
    actualizarTodo()

    if (problemaConLaImagen) {
      await avisarProblema(
        'Se guardó, pero la imagen no se subió',
        `${problemaConLaImagen} Editá el registro para volver a intentarlo.`,
      )
    }
  }

  const eliminar = async (fila) => {
    const confirmada = await confirmarAccion({
      titulo: `¿Eliminar «${nombreFila(fila)}»?`,
      texto: 'Esta acción no se puede deshacer.',
      confirmar: 'Sí, eliminar',
      cancelar: 'No',
    })

    if (!confirmada) return

    setEliminando(true)
    setAviso('')

    try {
      await eliminarRecurso(recurso, fila.id, token)
      setAviso(`Se eliminó «${nombreFila(fila)}».`)
      actualizarTodo()
    } catch (fallo) {
      if (esErrorDeSesion(fallo)) cerrarSesion()
      else await avisarProblema('No se pudo eliminar', describirErrorDelBackend(fallo))
    } finally {
      setEliminando(false)
    }
  }

  return (
    <section aria-labelledby="titulo-seccion-admin">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 id="titulo-seccion-admin" className="h4 mb-0">
          {titulo}
        </h2>
        <Button variant="marca" disabled={cargando || Boolean(error)} onClick={() => setModal({ fila: null })}>
          Agregar
        </Button>
      </div>

      {aviso && (
        <Alert variant="success" dismissible closeLabel="Cerrar aviso" onClose={() => setAviso('')} role="status">
          {aviso}
        </Alert>
      )}

      {cargando ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Cargando…</span>
          </Spinner>
        </div>
      ) : error ? (
        <Alert variant="danger" role="alert">
          <p>{error}</p>
          <Button variant="marca" onClick={reintentar}>
            Reintentar
          </Button>
        </Alert>
      ) : datos.filas.length === 0 ? (
        <p className="text-body-secondary">{textoVacio}</p>
      ) : (
        <TablaAdmin
          descripcion={titulo}
          columnas={columnas}
          filas={datos.filas}
          nombreFila={nombreFila}
          deshabilitada={eliminando}
          alEditar={(fila) => {
            setErrorDelModal('')
            setModal({ fila })
          }}
          alEliminar={eliminar}
        />
      )}

      <Modal
        show={modal !== null}
        onHide={cerrarModal}
        size="lg"
        backdrop="static"
        scrollable
        aria-labelledby="titulo-modal-admin"
      >
        <Modal.Header closeButton closeLabel="Cerrar">
          <Modal.Title as="h3" id="titulo-modal-admin" className="h5">
            {modal?.fila ? `Editar «${nombreFila(modal.fila)}»` : `Agregar ${singular}`}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {errorDelModal && (
            <Alert variant="danger" role="alert">
              {errorDelModal}
            </Alert>
          )}
          {modal && (
            <FormularioAdmin
              id={ID_FORMULARIO}
              campos={configuracion.armarCampos(datos?.extras, modal.fila)}
              valoresIniciales={configuracion.valoresIniciales(modal.fila, datos?.extras)}
              alEnviar={guardar}
            />
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-light" onClick={cerrarModal} disabled={guardando}>
            Cancelar
          </Button>
          <Button type="submit" form={ID_FORMULARIO} variant="marca" disabled={guardando}>
            {guardando ? (
              <>
                <Spinner as="span" size="sm" animation="border" aria-hidden="true" /> Guardando…
              </>
            ) : (
              'Guardar'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </section>
  )
}

export default SeccionAdmin
