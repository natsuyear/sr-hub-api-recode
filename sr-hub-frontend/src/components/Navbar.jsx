import "./Navbar.css";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo-gema.png";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-marca">
        <img src={logo} alt="Logo S R Hub" />
        <span>SR HUB</span>
      </NavLink>
      <ul>
        <li><NavLink to="/" end>Início</NavLink></li>
        <li><NavLink to="/vagas">Vagas</NavLink></li>
        <li><NavLink to="/cursos">Cursos</NavLink></li>
        <li><NavLink to="/candidaturas">Minhas candidaturas</NavLink></li>
         <li><NavLink to="/sobre">Sobre</NavLink></li>
      </ul>
      <Link to="/usuarios" className="navbar-entrar">Entrar</Link>
    </nav>
  );
}

export default Navbar;