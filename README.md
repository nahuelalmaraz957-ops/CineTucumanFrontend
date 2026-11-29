# Cine Tucumán

## Integrantes

- Molina Lazaro
- Lezana Juan Ignacio
- Almaraz Sintora Nahuel
- Decima Juan Cruz

**Materia:** Programación IV

**Año:** 2026

**Sitio publicado:** https://cine-tucuman-frontend.vercel.app

## Descripción del proyecto

Cine Tucumán es una plataforma web para la gestión y compra de entradas de cine, desarrollada como proyecto académico. La visión completa del proyecto es reproducir la experiencia de una persona que quiere ir al cine: consultar la cartelera y elegir una película, seleccionar una función y las butacas, sumar productos de Candy Bar y finalizar la compra.

El proyecto está ambientado en Tucumán, Argentina, con sucursales y películas de referencia para que la experiencia se sienta cercana y realista, tomando como inspiración las plataformas actuales de venta de entradas.

Este repositorio es el frontend hecho con React. Retoma el primer trabajo de la materia, desarrollado con HTML, CSS y JavaScript, y lo reorganiza en componentes.

## Estado actual

Hoy el sitio permite:

**Las películas, las sucursales, los productos del Candy Bar, las funciones y las butacas se piden al servidor propio** (el repositorio del backend, hecho con NestJS y PostgreSQL), que tiene que estar encendido. El carrito y la sesión viven en la memoria del navegador, y la compra se guarda como una orden real en el servidor y el administrador puede cargar y editar el contenido desde un panel. El pago con tarjeta sigue siendo una simulación: no se cobra nada.

- **Inicio:** portada con la película principal, películas destacadas, próximos estrenos y cines de Tucumán.
- **Cartelera** (`/peliculas`): las películas de la base de datos (20 de ejemplo), con buscador por título (sin importar acentos ni mayúsculas) y filtro por estado (en cartelera o próximamente).
- **Ficha de cada película** (`/peliculas/:idPelicula`, con el `slug` de la película): sinopsis, ficha técnica, reparto (con las fotos que sirve el backend; si la película no tiene reparto cargado, la sección no aparece) y tráiler, que se carga recién al tocar «Reproducir tráiler». Donde falta un dato se muestra «Por confirmar».
- **Funciones** (`/funciones?pelicula=…`): las próximas funciones de la película que hay en la base de datos, con su sucursal, su sala y su precio, y filtros por fecha y formato. Las funciones agotadas o que ya empezaron se marcan y no se pueden comprar.
- **Butacas** (`/butacas/:idFuncion`): mapa de la sala con las butacas que el servidor ya vendió (marcadas con ×), hasta 6 butacas por compra, butacas accesibles y confirmación antes de salir si ya se eligieron. Si la función no existe se muestra la página «no encontrada».
- **Candy Bar** (`/candybar`): los productos activos de la base de datos, en un paso opcional entre las butacas y el carrito, con hasta 10 unidades por producto.
- **Carrito** (`/carrito`): entradas y productos, que se guardan en la memoria de la página: al recargar el navegador el carrito se vacía. Cada entrada guarda los datos de su función y los números de sus butacas, que la compra real va a enviar al servidor.
- **Checkout** (`/checkout`) y **confirmación** (`/confirmacion`): hace falta haber iniciado sesión (si no, pide hacerlo y vuelve al checkout). Resumen de la compra y pago con una tarjeta simulada, con validaciones. Al confirmar se crea la orden en el servidor, se vacía el carrito y se muestra su número. Si alguien compró antes una de las butacas, el servidor lo rechaza y el aviso lo explica. No se cobra nada.
- **Mis compras** (`/mis-compras`): las órdenes de la persona con sesión iniciada, con su estado, sus entradas y sus productos. Se puede cancelar una orden pagada mientras ninguna de sus funciones haya empezado; las butacas quedan libres.
- **Administración** (`/admin`, solo para cuentas de administrador): panel con cuatro secciones, **películas**, **funciones próximas**, **sucursales** y **productos**. Cada una lista los registros en una tabla y permite agregar, editar y eliminar desde una ventana con formulario. Las películas y las sucursales aceptan subir su póster o su imagen (JPG, PNG o WebP, hasta 5 MB). Los cambios se ven enseguida en el resto del sitio. Si el servidor rechaza algo (por ejemplo, borrar una película que tiene funciones), el motivo se muestra en pantalla.
- **Sucursales** (`/sucursales`): dirección, imagen, cómo llegar con el mapa y enlaces oficiales de cada cine, desde la base de datos.
- **Más películas del mundo** (`/descubrir`): películas en cartelera en Argentina y búsqueda por título, con datos de la API pública de TMDB.
- **Inicio de sesión y registro:** formularios con validaciones que llaman al servidor. Muestran sus errores (por ejemplo, «Ya existe un usuario con ese correo.» o «Correo o contraseña incorrectos.»). Con la sesión iniciada, la barra superior saluda por el nombre y ofrece «Mis compras» y «Cerrar sesión».
- **«Comprar entradas»** lleva a las funciones de la película elegida o, si no hay ninguna, muestra un aviso que lo explica.

## Próximas etapas

Lo que falta para completar el sistema:

- Pago real (hoy el pago con tarjeta es una simulación).
- Perfil del usuario.

## Cómo ejecutarlo

Se necesita **Node.js 22** y npm.

Primero hay que encender el backend (repositorio `CineTucumanBackend`, con su base de datos creada): `npm run start:dev` lo deja escuchando en `http://localhost:4000`. Después, en este repositorio:

```
git clone https://github.com/nahuelalmaraz957-ops/CineTucumanFrontend.git
cd CineTucumanFrontend
npm install
npm run dev
```

El sitio se abre en `http://localhost:5173`, que es la dirección que el backend permite por defecto (`FRONTEND_URL`). Si el backend no responde, en lugar del sitio aparece un aviso con un botón «Reintentar».

La página «Más películas del mundo» necesita una clave gratuita de TMDB, que se carga en un archivo `.env` (ver «Variables de entorno»). Sin ella el sitio funciona igual, y esa página avisa que falta configurar la API.

| Comando | Para qué |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación para producción |
| `npm run preview` | Probar la compilación |
| `npm run lint` | Revisión del código con ESLint |

Después de cada `git pull` que cambie `package.json`, hay que volver a correr `npm install`.

## Variables de entorno

Se guardan en un archivo `.env` en la raíz del proyecto, que hay que crear a mano con este contenido (reemplazá `tu_clave_de_tmdb` por tu clave, que se obtiene gratis en la sección API de la configuración de la cuenta de themoviedb.org):

```
VITE_API_URL=https://api.themoviedb.org/3
VITE_API_KEY=tu_clave_de_tmdb
VITE_IMAGES_URL=https://image.tmdb.org/t/p/w342
```

| Variable | Qué guarda |
|---|---|
| `VITE_BACKEND_URL` | La dirección del backend propio. Es opcional: si no está, el sitio usa `http://localhost:4000` |
| `VITE_API_URL` | La dirección de la API de TMDB |
| `VITE_API_KEY` | La clave de la API |
| `VITE_IMAGES_URL` | La dirección de las imágenes de TMDB |

- El archivo `.env` **no se sube a GitHub**: figura en `.gitignore`. El repositorio no incluye ningún archivo con claves, ni siquiera de ejemplo.
- En Vercel se cargan en **Settings → Environment Variables** y hay que volver a desplegar, porque Vite las incorpora al compilar.
- Como la API se consulta desde el navegador, la clave queda visible en el código publicado. Con el servidor propio, la clave pasará a vivir en el servidor.

## Tecnologías utilizadas

- React 19 y Vite.
- React Bootstrap y Bootstrap 5.3 para los componentes y los estilos.
- React Router para la navegación entre páginas.
- Axios para las peticiones al backend propio y a la API de TMDB, y SweetAlert2 para los avisos de error y la confirmación de cancelar una compra.
- La API pública de TMDB (The Movie Database).
- JavaScript con módulos ES, y CSS propio solo para lo que Bootstrap no cubre.
- ESLint para el análisis del código.
- Git y GitHub para el control de versiones, y Vercel para el despliegue.

## Estructura del proyecto

```
src/
  assets/       Imágenes: la mascota y la marca (los pósters, las fotos de sucursales y las del reparto las sirve el backend)
  components/   Piezas reutilizables, agrupadas por tema (admin, butacas, carrito, sesión…)
  contextos/    Contextos de React (el catálogo y la sesión)
  datos/        Información fija: rutas y textos
  estilos/      CSS propio
  hooks/        Hooks propios (useFormulario, useCatalogo, useSolicitud y useSesion)
  pages/        Una página por ruta (las del panel están en pages/admin)
  servicios/    Acceso al backend propio (catálogo, funciones, autenticación y órdenes) y a la API de TMDB
  utilidades/   Funciones puras: fechas, formatos, carrito y validaciones
```

Las páginas piden los datos a la capa de servicios. `CatalogoProvider` pide al backend las películas, las sucursales y los productos una sola vez al abrir el sitio y los deja disponibles con el hook `useCatalogo`; cada servicio convierte la respuesta de la API al formato que usan los componentes (por ejemplo, el `slug` de una película es su `id` en las direcciones del sitio). Las funciones y las butacas se piden cuando se abre cada página, con el hook `useSolicitud`, que devuelve los datos, el estado de carga y el error, y permite reintentar; la función se pide por su número y la lista, solo con las funciones que todavía no empezaron. La sesión (el token y los datos de la persona) la guarda `SesionProvider` y se usa con el hook `useSesion`; cada llamada que lo necesita envía el token en el encabezado `Authorization`, y si el servidor responde 401 la sesión se cierra y se pide iniciarla de nuevo. Las órdenes se piden y se crean con `servicios/ordenes.js`, que agrupa las entradas por función.

El panel de administración usa un único servicio genérico (`servicios/admin.js`: listar, crear, actualizar, eliminar y subir una imagen de cualquier recurso) y un único componente, `SeccionAdmin`, que arma la tabla, la ventana con el formulario y los avisos. Cada sección (`pages/admin/AdminPeliculas.jsx`, `AdminFunciones.jsx`, `AdminSucursales.jsx` y `AdminProductos.jsx`) solo describe su recurso: las columnas de la tabla, los campos del formulario y cómo convertir lo escrito en lo que espera la API. El panel se carga de forma diferida, así que no pesa en el resto del sitio. La búsqueda de «Más películas del mundo» usa la API de TMDB.

## Estrategias de SEO

- **Título y descripción únicos por página.** El componente `Seo` escribe `<title>` y `<meta name="description">`, y cambian al navegar. Por eso `index.html` no tiene una descripción fija: quedaría duplicada.
- **Páginas que no se indexan.** El panel de administración, el carrito, el checkout, la confirmación, las butacas, el inicio de sesión, el registro, las páginas «Próximamente» y la 404 llevan `noindex`.
- **`robots.txt` y `sitemap.xml`.** El sitemap lista las páginas públicas y las 20 fichas de películas del seed, con la dirección del sitio publicado. Es un archivo fijo: las películas que se agregan desde el panel no aparecen en él.
- **Vista previa al compartir.** `index.html` tiene etiquetas Open Graph con título, descripción e imagen, y el color del sitio (`theme-color`).
- **HTML semántico.** Se usan `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>` y `<article>`, con una jerarquía de títulos sin saltos.
- **Texto alternativo en las imágenes**, **diseño adaptable** e **idioma declarado** (`<html lang="es">`).
- **Direcciones limpias.** Las páginas se abren sin `.html`, y `vercel.json` hace que recargar una página interna no dé error.

## Accesibilidad

- Etiquetas en todos los campos, errores asociados con `aria-describedby` y anunciados a los lectores de pantalla.
- Navegación completa con teclado y foco en el primer error de los formularios.
- Nombres accesibles que incluyen el texto visible, y avisos que indican cuándo un enlace abre una pestaña nueva.
- Revisado con axe-core: ninguna falla en las pantallas del sitio ni en las del panel de administración, incluidas sus ventanas con formularios.
- Los botones y avisos de las bibliotecas (menú en celular, cerrar avisos y ventanas) tienen su nombre accesible en español.

## Decisiones y límites conocidos

- **Servidor propio completo:** todo sale y se guarda en la base de datos: películas, sucursales, Candy Bar, funciones, butacas, inicio de sesión, registro, órdenes y el contenido que carga el administrador. El pago es una simulación: no se cobra nada ni se guardan datos de tarjeta.
- **Quién es administrador lo decide el servidor.** El sitio solo muestra el panel si la cuenta tiene rol `admin`, por comodidad; los permisos de verdad los controla el backend, que rechaza con 403 cualquier alta, cambio o baja de una cuenta que no sea de administrador.
- **Lo que el panel no hace:** no edita el reparto de las películas (viene del seed o de la API), no cambia el identificador (`slug`) una vez creado, no lista las funciones que ya empezaron y no administra usuarios ni órdenes. Al crear una película se manda un nombre de póster provisorio y la imagen real se sube enseguida; si esa subida falla, la película queda creada y se edita para volver a subir la imagen.
- **La sesión vive en la memoria de la página.** El token no se guarda en el navegador (ni en `localStorage`), así que al recargar la página hay que volver a iniciar sesión. Es una decisión a propósito: no deja una credencial al alcance de cualquier script de la página. El carrito funciona igual.
- **Butacas ocupadas:** el mapa muestra lo que estaba vendido al abrir la página. Si otra persona compra una butaca mientras tanto, el servidor lo rechaza al confirmar la compra y el sitio avisa que hay que elegir otras.
- **El sitio publicado en Vercel** necesita el backend publicado en internet: mientras el backend corra solo en una computadora, ahí se ve el aviso «No pudimos cargar Cine Tucumán».
- **La clave de TMDB** queda visible en el navegador mientras la API se consulte desde el frontend.
- **El reproductor de YouTube** escribe sus propios avisos en la consola al reproducir el tráiler; no son del sitio.

## Objetivo del proyecto

El objetivo principal de Cine Tucumán es desarrollar una experiencia digital completa relacionada con la compra de entradas de cine, poniendo en práctica los conocimientos adquiridos durante la materia Programación IV. Además de cumplir con los objetivos académicos, buscamos que el proyecto tenga una experiencia de usuario clara, ordenada y cercana a la de una plataforma real, e incluya buenas prácticas de SEO y accesibilidad desde el desarrollo.
