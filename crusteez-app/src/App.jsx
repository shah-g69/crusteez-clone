import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Menu from './pages/Menu'
import Catering from './pages/Catering'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-paper text-ink font-body">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/catering" element={<Catering />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
