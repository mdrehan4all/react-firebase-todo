import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import List from './components/List'
import About from './components/About'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Nav/>
      <Routes>
        <Route path={'/'} element={<List/>}/>
        <Route path={'/about'} element={<About/>} />
      </Routes>
    </>
  )
}

export default App
