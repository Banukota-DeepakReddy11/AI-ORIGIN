
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <h2>
        AI<span>ORIGIN</span>
      </h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/origins">Origins</Link>
        <Link to="/impact">Impact</Link>
      </div>
    </nav>
  )
}

export default Navbar
