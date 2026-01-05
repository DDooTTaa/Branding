import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import BrandDetail from './pages/BrandDetail'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/brand/:id" element={<BrandDetail />} />
      </Routes>
    </Router>
  )
}

export default App

