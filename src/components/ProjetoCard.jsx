export function ProjetoCard({ projeto, onSelecionar }) {
  return (
    <button className="card" onClick={() => onSelecionar(projeto)}>
      <span className="card-numero">PROJETO 0{projeto.id}</span>
      <h3>{projeto.titulo}</h3>
      <p>{projeto.resumo}</p>

      <div className="tags">
        {projeto.tags.map((tag, index) => (
          <span key={index} className="tag">{tag}</span>
        ))}
      </div>

      <span className="ver-mais">Ver detalhes →</span>
    </button>
  );
}