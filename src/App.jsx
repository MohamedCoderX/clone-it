import { useState } from 'react'
import './App.css'
import Home from './Components/Home'
import Nav from './Components/Nav'
import HomePage from './Pages/HomePage'
import LearningPath from './Components/LearningPath'
import { BrowserRouter, Route, Routes } from 'react-router'
import CoursePage from './Pages/CoursePage'
import Footer from './Components/Footer'
import CertificationProgram from './Pages/CertificationProgram'
import OnlineComp from './Pages/OnlineComp'
import FullStack from './Pages/FullStack'
import Register from './Components/Register'

function App() {

  return (
    <>
        <BrowserRouter>
    <Nav/>

    <Routes>
      <Route path='/' element={
    <HomePage/>}/>
    <Route path='/Course-1' element={<CoursePage/>}/>
    <Route path='/Course-2' element={<CertificationProgram/>}/>
    <Route path='/Course-3' element={<OnlineComp/>}/>
  <Route path='/fullstack' element={<FullStack/>}/>
  <Route path='/register' element={<Register/>}/>

    </Routes>
  
    <Footer/>
    </BrowserRouter>
    

    </>
  )
}

export default App
