import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './screens/Home/Home'
import Login from './screens/Login/Login';
import Signup from './screens/Signup/Signup';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

const App = () => {
  return (
    <Routes>
      <Route  path='/' element={<Home />}/>
      <Route  path='/login' element={<Login />}/>
      <Route  path='/signup' element={<Signup />}/>
    </Routes>
  )
}

export default App
