import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Facts from './components/Facts'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Countries from './pages/Countries'
import Contact from './components/Contact'
import CountryDetailsCard from './components/CountryDetailsCard'

const App = () => {
  return (
    <div className=''>
      <div className='flex flex-col h-screen'>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<Facts/>} />
          <Route path='/countries' element={<Countries/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/countries/:CountryName' element={<CountryDetailsCard/>} />
        </Routes>
        <Footer/>
      </div>

    </div>
  )
}

export default App