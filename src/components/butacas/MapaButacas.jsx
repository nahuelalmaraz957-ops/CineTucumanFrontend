import { Button } from 'react-bootstrap'
import '../../estilos/MapaButacas.css'

const obtenerEstadoButaca = (estaOcupada, estaElegida) => {
  if (estaOcupada) return 'ocupada'

  return estaElegida ? 'seleccionada' : 'libre'
}

const MapaButacas = ({ butacas, seleccionadas, alcanzoMaximo, estaBloqueado, alAlternar }) => {
  const filas = [...new Set(butacas.map((butaca) => butaca.fila))]

  return (
    <div role="group" aria-label="Mapa de butacas">
      <p className="text-center text-uppercase small text-body-secondary border-bottom border-secondary pb-2 mb-4">
        Pantalla
      </p>
      {filas.map((fila) => (
        <div key={fila} className="d-flex justify-content-center align-items-center gap-2 mb-2">
          <span className="fw-bold text-body-secondary" aria-hidden="true">
            {fila}
          </span>
          {butacas
            .filter((butaca) => butaca.fila === fila)
            .map((butaca) => {
              const estaElegida = seleccionadas.includes(butaca.codigo)
              const estado = obtenerEstadoButaca(butaca.ocupada, estaElegida)
              const etiquetaAccesible = butaca.accesible ? ', accesible' : ''

              return (
                <Button
                  key={butaca.codigo}
                  variant={estaElegida ? 'marca' : 'outline-light'}
                  size="sm"
                  className="butaca"
                  disabled={estaBloqueado || butaca.ocupada || (alcanzoMaximo && !estaElegida)}
                  aria-pressed={estaElegida}
                  aria-label={`Butaca ${butaca.numero} de la fila ${butaca.fila}, ${estado}${etiquetaAccesible}`}
                  onClick={() => alAlternar(butaca.codigo)}
                >
                  {butaca.ocupada ? '×' : butaca.numero}
                </Button>
              )
            })}
        </div>
      ))}
    </div>
  )
}

export default MapaButacas
