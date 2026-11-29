import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'
import CatalogoProvider from './components/catalogo/CatalogoProvider.jsx'
import SesionProvider from './components/sesion/SesionProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SesionProvider>
        <CatalogoProvider>
          <App />
        </CatalogoProvider>
      </SesionProvider>
    </BrowserRouter>
  </StrictMode>,
)
