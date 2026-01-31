import PageHeader from "@/components/PageHeader";

export default function HomePage() {
  return (
    <section className="home-page">
      <PageHeader
        title="Visão Geral"
        actionLabel="Nova Licitação"
        actionHref="/licitacoes/nova"
      />

      <p className="description">
        Acompanhe rapidamente o status das licitações e acesse as principais ações do sistema.
      </p>

      <div className="home-grid">
        <div className="home-card">
          <span className="card-title">Licitações ativas</span>
          <strong className="card-value">0</strong>
        </div>

        <div className="home-card">
          <span className="card-title">Em andamento</span>
          <strong className="card-value">0</strong>
        </div>

        <div className="home-card">
          <span className="card-title">Encerradas</span>
          <strong className="card-value">0</strong>
        </div>
      </div>
    </section>
  );
}
