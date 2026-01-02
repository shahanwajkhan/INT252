import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Shahanwaj from './components/Shahanwaj.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Shahanwaj />
  </StrictMode>,
)
