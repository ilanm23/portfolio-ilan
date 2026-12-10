import { Link, useLocation, useNavigate } from "react-router-dom";

export function Navbar({ onVoltarInicio }) {
  const location = useLocation();
  const navigate = useNavigate();

  function irParaSecao(e, hash) {
    onVoltarInicio();

    if (location.pathname !== "/") {
      e.preventDefault();
      navigate("/");
      setTimeout(() => {
        const elemento = document.querySelector(hash);
        if (elemento) {
          elemento.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }

  return (
    <header>
      <div className="container navbar">
        <Link to="/" className="logo" onClick={onVoltarInicio}>
          Ilan<span>.</span>
        </Link>

        <nav className="nav-links">
          <a href="#inicio" onClick={(e) => irParaSecao(e, "#inicio")}>
            Início
          </a>
          <a href="#projetos" onClick={(e) => irParaSecao(e, "#projetos")}>
            Projetos
          </a>
          <a href="#habilidades" onClick={(e) => irParaSecao(e, "#habilidades")}>
            Habilidades
          </a>
          <Link to="/repositorios" onClick={onVoltarInicio}>
            GitHub (API)
          </Link>
        </nav>
      </div>
    </header>
  );
}