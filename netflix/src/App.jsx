import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import useStore from './pages/store'
import Login from './pages/login'
import Home from './pages/home'
import Shows from './pages/shows'
import './App.css'

const App = () => {
  const user = useStore((state) => state.user)

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/home" /> : <Login />} />
        <Route path="/home" element={user ? <Home /> : <Navigate to="/" />} />
        <Route path="/shows" element={user ? <Shows /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  )
}

export default App
