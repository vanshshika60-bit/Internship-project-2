import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { VisualizerProvider } from './context/VisualizerContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <VisualizerProvider>
          <App />
        </VisualizerProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
