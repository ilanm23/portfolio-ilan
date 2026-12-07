export function Navbar({ onVoltarInicio }) {
  return (
    <header>
      <div className="container navbar">
        <button className="logo" onClick={onVoltarInicio}>
          Ilan<span>.</span>
        </button>

        <nav className="nav-links">
          <a href="#inicio" onClick={onVoltarInicio}>Início</a>
          <a href="#projetos" onClick={onVoltarInicio}>Projetos</a>
          <a href="#habilidades" onClick={onVoltarInicio}>Habilidades</a>
        </nav>
      </div>
    </header>
  );
}