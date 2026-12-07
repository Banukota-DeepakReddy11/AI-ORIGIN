// Assignment: Week 6 – React Navigation
// Project: AI ORIGIN
// Student: Deepak Reddy Banukota
// Date: December 6, 2026
// Purpose: This application explains the invention
// of Artificial Intelligence using three React pages.
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Origins from './pages/Origins'
import Impact from './pages/Impact'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/origins" element={<Origins />} />
          <Route path="/impact" element={<Impact />} />
        </Routes>

        <footer>
          <p>AI ORIGIN | Exploring the invention that changed our future.</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
