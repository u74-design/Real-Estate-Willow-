import React from 'react'
import Home from './components/Home'
import Buy from './components/Buy'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sell from './components/Sell';
import Last from './components/Last';
import Authentication from './components/Authentication';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path = "/" element = {<Home />}></Route>
        <Route path='buy' element={<Buy />}></Route>
        <Route path="sell" element={<Sell />}></Route>
        <Route path="Last" element= {<Last />}></Route>
        <Route path="Authentication" element = {<Authentication />}></Route>
        <Route path="Home" element = {<Home />}></Route>
      </Routes>  
    </Router>
  )
}

export default App
