export function ProjetoDetalhe({ projeto, onVoltar }) {
  return (
    <section>
      <div className="container">
        <button className="voltar" onClick={onVoltar}>
          ← Voltar para projetos
        </button>

        <h1>{projeto.titulo}</h1>
        <p>{projeto.resumo}</p>

        <div className="tags">
          {projeto.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>

        {projeto.documento && (
          <div className="documento-box">
            <div>
              <span className="documento-label">DOCUMENTAÇÃO DO PROJETO</span>
              <h3>{projeto.documentoNome}</h3>
              <p>Relatório final com contexto, metodologia e resultados do projeto.</p>
            </div>

            <div className="botoes" style={{ marginTop: 0 }}>
              <a
                href={projeto.documento}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primario"
              >
                Abrir PDF ↗
              </a>
              <a
                href={projeto.documento}
                download
                className="btn"
              >
                Baixar
              </a>
            </div>
          </div>
        )}

        <div className="bloco-texto">
          <h3>Contexto do Problema</h3>
          <p>{projeto.contexto}</p>
        </div>

        <div className="bloco-texto">
          <h3>Minha Atuação</h3>
          <ul className="lista-simples">
            {projeto.atuacao.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="bloco-texto">
          <h3>Entrega e Resultados</h3>
          <p>{projeto.resultado}</p>
        </div>
      </div>
    </section>
  );
}