import { useState } from 'react'

import './App.css'
import { BrowserRouter as Router , Route, Routes } from 'react-router-dom'


import Productsform from './COMPONENTS/Productsform'
import Productspage from './COMPONENTS/Productspage'
import Landingpage from './COMPONENTS/Landingpage'


function App() {


  return (
<Router>
  <Routes>

<Route path='/' element={<Landingpage/>}/>
<Route path='/Productspage' element={<Productspage/>}/>
<Route path='*' element={<div>404 error</div>}/>
  </Routes>
</Router>
  )
}

export default App
