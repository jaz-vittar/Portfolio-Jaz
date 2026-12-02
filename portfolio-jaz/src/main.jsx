import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css' // va antes que App para que los estilos de cada sección puedan pisarlo
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
