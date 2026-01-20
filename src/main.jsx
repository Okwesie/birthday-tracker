import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Set document title from environment variable
const siteName = import.meta.env.VITE_SITE_NAME || 'Birthday Tracker';
document.title = siteName;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
