import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import {NotasApp} from './components/NotasApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NotasApp></NotasApp>
  </StrictMode>,
)
