import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import BrandDetail from './pages/BrandDetail'

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brand/:id" element={<BrandDetail />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App

