import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="header">
      <div className="container navbar">
        <h1 className="logo">PH Enterprise</h1>

        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
          <NavLink to="/sobre" className={({ isActive }) => isActive ? 'active' : ''}>
            Sobre a Empresa
          </NavLink>
          <NavLink to="/contato" className={({ isActive }) => isActive ? 'active' : ''}>
            Contato
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar