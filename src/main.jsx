import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css';
import Navbar from './component/Navbar.jsx';
import Footer from './component/Footer.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar/>
      <App />
      <Footer/>
    </BrowserRouter>
  </StrictMode>,
)
