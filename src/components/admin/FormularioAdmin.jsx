import { useState } from 'react'
import { Form } from 'react-bootstrap'
import { TIPOS_DE_IMAGEN } from '../../datos/administracion.js'

const alternar = (lista, valor) => (lista.includes(valor) ? lista.filter((actual) => actual !== valor) : [...lista, valor])

const CampoAdmin = ({ campo, valor, alCambiar }) => {
  const id = `admin-${campo.nombre}`

  if (campo.tipo === 'casilla') {
    return (
      <Form.Check
        id={id}
        type="checkbox"
        label={campo.etiqueta}
        checked={valor}
        onChange={(evento) => alCambiar(evento.target.checked)}
        className="mb-3"
      />
    )
  }

  if (campo.tipo === 'casillas') {
    return (
      <fieldset className="mb-3">
        <legend className="fs-6">{campo.etiqueta}</legend>
        <div className="d-flex flex-wrap gap-3">
          {campo.opciones.map((opcion) => (
            <Form.Check
              key={opcion.valor}
              inline
              id={`${id}-${opcion.valor}`}
              type="checkbox"
              label={opcion.etiqueta}
              checked={valor.includes(opcion.valor)}
              onChange={() => alCambiar(alternar(valor, opcion.valor))}
            />
          ))}
        </div>
      </fieldset>
    )
  }

  return (
    <Form.Group controlId={id} className="mb-3">
      <Form.Label>
        {campo.etiqueta}
        {!campo.requerido && <span className="text-body-secondary"> (opcional)</span>}
      </Form.Label>
      {campo.tipo === 'select' ? (
        <Form.Select value={valor} required={campo.requerido} onChange={(evento) => alCambiar(evento.target.value)}>
          <option value="">Elegí una opción</option>
          {campo.opciones.map((opcion) => (
            <option key={opcion.valor} value={opcion.valor}>
              {opcion.etiqueta}
            </option>
          ))}
        </Form.Select>
      ) : campo.tipo === 'archivo' ? (
        <Form.Control
          type="file"
          accept={TIPOS_DE_IMAGEN}
          required={campo.requerido}
          onChange={(evento) => alCambiar(evento.target.files[0] ?? null)}
        />
      ) : (
        <Form.Control
          as={campo.tipo === 'textarea' ? 'textarea' : 'input'}
          rows={campo.tipo === 'textarea' ? 4 : undefined}
          type={campo.tipo === 'textarea' ? undefined : campo.tipo}
          value={valor}
          required={campo.requerido}
          disabled={campo.deshabilitado}
          maxLength={campo.maxLength}
          min={campo.min}
          max={campo.max}
          step={campo.paso}
          onChange={(evento) => alCambiar(evento.target.value)}
        />
      )}
      {campo.ayuda && <Form.Text className="text-body-secondary">{campo.ayuda}</Form.Text>}
    </Form.Group>
  )
}

const FormularioAdmin = ({ id, campos, valoresIniciales, alEnviar }) => {
  const [valores, setValores] = useState(valoresIniciales)

  const enviar = (evento) => {
    evento.preventDefault()
    alEnviar(valores)
  }

  return (
    <Form id={id} onSubmit={enviar}>
      {campos.map((campo) => (
        <CampoAdmin
          key={campo.nombre}
          campo={campo}
          valor={valores[campo.nombre]}
          alCambiar={(valor) => setValores((actuales) => ({ ...actuales, [campo.nombre]: valor }))}
        />
      ))}
    </Form>
  )
}

export default FormularioAdmin
