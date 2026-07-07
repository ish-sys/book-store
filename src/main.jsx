import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import SearchContextShare from './Context/SearchContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="782760552142-hpr8avuski5mlgg0o5gdne8rp9hcquer.apps.googleusercontent.com">
        <SearchContextShare>
          <App />
        </SearchContextShare>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
