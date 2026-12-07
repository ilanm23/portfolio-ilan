export function Habilidades() {
  const grupos = [
    {
      titulo: "Análise e Produto",
      itens: [
        "Levantamento de Requisitos",
        "Documentação Funcional",
        "Validação de Soluções",
      ],
    },
    {
      titulo: "Design e Desenvolvimento",
      itens: [
        "Prototipação no Figma",
        "HTML, CSS e JavaScript",
        "React",
      ],
    },
  ];

  return (
    <section id="habilidades">
      <div className="container">
        <h2>Habilidades</h2>
        <p>Conhecimentos que venho aplicando nos meus projetos e estudos.</p>

        <div className="grid-2">
          {grupos.map((grupo, index) => (
            <div key={index} className="card-habilidade">
              <h3>
                <span className="detalhe-titulo"></span>
                {grupo.titulo}
              </h3>
              <ul className="lista-simples">
                {grupo.itens.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}