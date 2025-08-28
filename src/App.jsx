import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import Home from './pages/Home.jsx';
import Publications from './pages/Publications.jsx';
import About from './pages/About.jsx';
import './App.css'

function App() {

  return (
    <Router>
      <div>
        <nav className="navbar">
          <ul className="nav-links">
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li>
              <Link to="/about">À propos</Link>
            </li>
            <li>
              <Link to="/publications">Publications</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="content">
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/publications' element={<Publications/>}></Route>
          <Route path='/about' element={<About/>}></Route>
        </Routes>
      </div>
    </Router>
  )
}

export default App
