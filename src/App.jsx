import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './componentes/Navbar'
import Footer from './componentes/Footer'
import Home from './pages/Home'
import Filmes from './pages/Filmes'
import Cadastrar from './pages/Cadastrar'
import Sobre from './pages/Sobre'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filmes" element={<Filmes />} />
        <Route path="/cadastrar" element={<Cadastrar />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
