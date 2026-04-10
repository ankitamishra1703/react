import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './pges/home'
import About from './pges/about'
import Contact from './pges/contact'
import Navbar from './components/navbar'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App