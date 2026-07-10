import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AppEmployee from './components/AppEmployee'
import SearchEmployee from './components/searchemployee'
import DeleteEmployee from './components/DeleteEmployee'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import ViewEmployee from './components/ViewEmployee'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<AppEmployee/>} />
        <Route path='/search' element={<SearchEmployee/>} />
        <Route path='/delete' element={<DeleteEmployee/>} />
        <Route path='/view' element={<ViewEmployee/>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
