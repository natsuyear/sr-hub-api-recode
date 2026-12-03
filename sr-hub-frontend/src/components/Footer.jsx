import "./Footer.css";
import { Link } from "react-router-dom";
import logo from "../assets/logo-gema.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-topo">
        <div className="footer-marca-bloco">
          <div className="footer-marca">
            <img src={logo} alt="Logo S R Hub" />
            <span>SR HUB</span>
          </div>
          <p>trabalho e estudo no seu ritmo</p>
        </div>

        <div className="footer-coluna">
          <Link to="/">Início</Link>
          <Link to="/vagas">Vagas</Link>
          <Link to="/cursos">Cursos</Link>
        </div>

        <div className="footer-coluna">
          <Link to="/candidaturas">Minhas candidaturas</Link>
          <Link to="/usuarios">Meu perfil</Link>
        </div>

        <div className="footer-coluna">
          <a href="/#parceiros">Parceiros</a>
          <a href="/#contato">Contato</a>
        </div>
      </div>

      <div className="footer-base">
        <p>Projeto Transforma Futuros • ODS 10 Redução das Desigualdades</p>
        <p>Desenvolvido por Nathália Nishimuta com o auxílio do Hark</p>
      </div>
    </footer>
  );
}

export default Footer;