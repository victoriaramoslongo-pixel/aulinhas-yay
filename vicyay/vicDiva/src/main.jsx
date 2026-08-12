import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Saudacao2 from './Saudacao2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Saudacao2 nome="victória"/>
    <App/>
  </StrictMode>,
)
