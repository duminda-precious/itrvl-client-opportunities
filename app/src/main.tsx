import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// The stand-in fonts first: the design system asks for this file to load once, before the tokens.
import '@ds/fonts.css'
import '@ds/tokens.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
