import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function Repositorios() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch("https://api.github.com/users/ilanm23/repos?sort=updated")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Não foi possível carregar os repositórios.");
        }
        return res.json();
      })
      .then((data) => {
        setRepos(data);
        setLoading(false);
      })
      .catch((err) => {
        setErro(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <section style={{ padding: "4rem 0", minHeight: "75vh" }}>
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h2>Repositórios no GitHub</h2>
            <p>Projetos públicos carregados em tempo real via API do GitHub.</p>
          </div>

          <Link to="/" className="btn">
            ← Voltar ao Portfólio
          </Link>
        </div>

        {loading && <p>Carregando repositórios...</p>}
        {erro && <p style={{ color: "#ef4444" }}>Erro: {erro}</p>}

        {!loading && !erro && (
          <div className="grid-2">
            {repos.map((repo) => (
              <article
                key={repo.id}
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div>
                  <h3 style={{ marginBottom: "0.5rem" }}>{repo.name}</h3>
                  <p style={{ opacity: 0.8, fontSize: "0.95rem" }}>
                    {repo.description || "Repositório de estudo e desenvolvimento."}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                    marginTop: "0.5rem",
                  }}
                >
                  <span style={{ fontSize: "0.85rem", opacity: 0.7 }}>
                    {repo.language || "Web / Documentação"}
                  </span>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                  >
                    Ver no GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}