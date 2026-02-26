import { Link, Outlet } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  return (
    <div className="navigation-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-brand">Price Checker App</h1>
          <ul className="nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/price-checker">Price Checker</Link>
            </li>
          </ul>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Navigation
