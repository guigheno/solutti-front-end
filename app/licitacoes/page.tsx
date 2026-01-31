import PageHeader from "@/components/PageHeader";

export default function LicitacoesPage() {
  return (
    <section className="licitacoes-page">
      <PageHeader
        title="Licitações"
        actionLabel="Nova Licitação"
        actionHref="/licitacoes/nova"
      />

      <p className="description">
        Gerencie e acompanhe os processos licitatórios cadastrados no sistema.
      </p>

      <div className="empty-state">
        Nenhuma licitação cadastrada
      </div>
    </section>
  );
}
