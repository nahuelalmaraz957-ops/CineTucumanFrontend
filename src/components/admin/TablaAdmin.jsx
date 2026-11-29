import { Button, Table } from 'react-bootstrap'

const TablaAdmin = ({ descripcion, columnas, filas, nombreFila, alEditar, alEliminar, deshabilitada }) => {
  return (
    <Table responsive hover className="align-middle">
      <caption className="visually-hidden">{descripcion}</caption>
      <thead>
        <tr>
          {columnas.map((columna) => (
            <th key={columna.titulo} scope="col">
              {columna.titulo}
            </th>
          ))}
          <th scope="col" className="position-relative">
            <span className="visually-hidden">Acciones</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {filas.map((fila) => (
          <tr key={fila.id}>
            {columnas.map((columna) => (
              <td key={columna.titulo}>{columna.valor(fila)}</td>
            ))}
            <td className="text-end text-nowrap">
              <Button
                size="sm"
                variant="outline-light"
                className="me-2"
                disabled={deshabilitada}
                aria-label={`Editar ${nombreFila(fila)}`}
                onClick={() => alEditar(fila)}
              >
                Editar
              </Button>
              <Button
                size="sm"
                variant="outline-danger"
                disabled={deshabilitada}
                aria-label={`Eliminar ${nombreFila(fila)}`}
                onClick={() => alEliminar(fila)}
              >
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export default TablaAdmin
