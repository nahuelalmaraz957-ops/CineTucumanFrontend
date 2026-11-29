export const obtenerFechaDeHoy = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Tucuman' })

export const obtenerHoraActual = () =>
  new Date().toLocaleTimeString('en-GB', { timeZone: 'America/Argentina/Tucuman', hour: '2-digit', minute: '2-digit' })
