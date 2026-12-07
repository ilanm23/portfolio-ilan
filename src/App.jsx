import { useState } from "react";
import { projetos } from "./data/projetos";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProjetoCard } from "./components/ProjetoCard";
import { ProjetoDetalhe } from "./components/ProjetoDetalhe";
import { Habilidades } from "./components/Habilidades";
import { Footer } from "./components/Footer";

export default function App() {
  const [projetoSelecionado, setProjetoSelecionado] = useState(null);

  return (
    <>
      <Navbar onVoltarInicio={() => setProjetoSelecionado(null)} />

      <main>
        {projetoSelecionado ? (
          <ProjetoDetalhe
            projeto={projetoSelecionado}
            onVoltar={() => setProjetoSelecionado(null)}
          />
        ) : (
          <>
            <Hero />

            <section id="projetos">
              <div className="container">
                <h2>Projetos</h2>
                <p>Trabalhos desenvolvidos e aplicados a problemas reais.</p>

                <div className="grid-2">
                  {projetos.map((projeto) => (
                    <ProjetoCard
                      key={projeto.id}
                      projeto={projeto}
                      onSelecionar={setProjetoSelecionado}
                    />
                  ))}
                </div>
              </div>
            </section>

            <Habilidades />
          </>
        )}
      </main>

      <Footer />
    </>
  );
}