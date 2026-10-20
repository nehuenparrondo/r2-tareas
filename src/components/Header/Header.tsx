import { Link, NavLink } from 'react-router-dom'
import ThemeButton from '../ThemeButton/ThemeButton'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to="/" aria-label="NODO R2 · Ir al inicio"><span aria-hidden="true">n.</span>NODO<span className="header__product">R2 / Planificación</span></Link>
      <div className="header__right">
        <nav className="header__nav" aria-label="Navegación principal">
          <NavLink to="/" end>Mi tablero</NavLink>
          <NavLink to="/tareas/nueva">Nueva tarea</NavLink>
        </nav>
        <ThemeButton />
      </div>
    </header>
  )
}

export default Header
