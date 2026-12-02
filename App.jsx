import "./App.css";

function App() {
  const nomeSistema = "Sistema de Gerenciamento Acadêmico";
  const anoLetivo = 2026;

  const instituicao = {
    nome: "Faculdade Exemplo",
    cidade: "Cuiabá",
  };

  const usuario = {
    nome: "Administrador",
    perfil: "Administrador",
  };

  const sistemaAtivo = true;

  const alunos = [
    { id: 1, nome: "Ana Souza", curso: "ADS" },
    { id: 2, nome: "Carlos Silva", curso: "CC" },
  ];

  const cursos = [
    { id: 1, nome: "ADS" },
    { id: 2, nome: "Ciência da Computação" },
  ];

  const totalAlunos = alunos.length;
  const totalCursos = cursos.length;
  const totalMatriculas = 3;
  const totalUsuarios = 3;

  return (
    <main className="app">
      <header className="cabecalho">
        <h1>{nomeSistema}</h1>
        <p>Projeto Integrador</p>
        <p>
          Ano letivo: {anoLetivo} | Próximo ano: {anoLetivo + 1}
        </p>
        <p>
          {instituicao.nome} - {instituicao.cidade}
        </p>
        <p>Usuário: {usuario.nome}</p>
        <p>{sistemaAtivo ? "Sistema ativo" : "Sistema indisponível"}</p>
      </header>

      <nav className="navegacao">
        <ul className="menu">
          <li><a href="#">Dashboard</a></li>
          <li><a href="#">Alunos</a></li>
          <li><a href="#">Cursos</a></li>
          <li><a href="#">Matrículas</a></li>
          <li><a href="#">Usuários</a></li>
        </ul>
      </nav>

      <section>
        <h2>Dashboard</h2>

        <section className="dashboard-grid">
          <article className="card">
            <h3>Alunos</h3>
            <strong>{totalAlunos}</strong>
          </article>

          <article className="card">
            <h3>Cursos</h3>
            <strong>{totalCursos}</strong>
          </article>

          <article className="card">
            <h3>Matrículas</h3>
            <strong>{totalMatriculas}</strong>
          </article>

          <article className="card">
            <h3>Usuários</h3>
            <strong>{totalUsuarios}</strong>
          </article>
        </section>
      </section>

      <section>
        <h2>Lista de Alunos</h2>
        <p>Primeiro aluno: {alunos[0].nome}</p>
        <ul>
          {alunos.map((aluno) => (
            <li key={aluno.id}>{aluno.nome}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Lista de Cursos</h2>
        <ul>
          {cursos.map((curso) => (
            <li key={curso.id}>{curso.nome}</li>
          ))}
        </ul>
      </section>

      <footer className="rodape">
        <p>Sistema Acadêmico</p>
      </footer>
    </main>
  );
}

export default App;
