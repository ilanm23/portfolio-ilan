export function Hero() {
  return (
    <section id="inicio">
      <div className="container hero-grid">
        <img
          src="/foto-ilan.jpeg"
          alt="Foto de Ilan Mateus"
          className="foto-perfil"
        />

        <div>
          <div className="badge-status">
            <span className="ponto-verde"></span>
            Portfólio Pessoal • 2026
          </div>

          <h1>Ilan Mateus</h1>
          <p className="sobre-texto">
            Focado em análise de negócios, levantamento de requisitos e
            prototipação de interfaces. Gosto de entender problemas reais e
            transformar ideias em soluções simples, funcionais e bem
            estruturadas.
          </p>
          <p className="subtitulo-topo">
            Estudante de Análise e Desenvolvimento de Sistemas • Universidade Ceuma
          </p>
          <p className="formacao-extra">
            Técnico em Informática concluído pelo IFMA (integrado ao ensino médio).
          </p>

          <div className="botoes">
            <a href="#projetos" className="btn btn-primario">Ver projetos</a>
            <a href="#contato" className="btn">Contatos</a>
          </div>
        </div>
      </div>
    </section>
  );
}