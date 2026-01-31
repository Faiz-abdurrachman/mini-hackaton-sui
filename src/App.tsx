import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import CreatePot from './pages/CreatePot'
import PotDetail from './pages/PotDetail'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreatePot />} />
          <Route path="/pot/:id" element={<PotDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
