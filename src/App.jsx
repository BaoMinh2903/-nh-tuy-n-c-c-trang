import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <div className="top-left-links" aria-label="Primary navigation">
          <Link to="/">Home |</Link>
          <Link to="/about"> About |</Link>
          <Link to="/contact"> Contact </Link>
        </div>

        <div className="top-center">
          <div className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
