const projetos = [
  {
    id: 1,
    nome: "Repara Fácil",
    descricao: "Plataforma que conecta clientes a profissionais de serviços domiciliares."
  },
  {
    id: 2,
    nome: "Portfólio Pessoal",
    descricao: "Site desenvolvido com React, HTML, CSS e JavaScript."
  }
];

function Projects() {
  return (
    <section>
      <h2>Meus Projetos</h2>

      {projetos.map((p) => (
        <div key={p.id}>
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;