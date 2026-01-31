import AppLayout from "@/components/layout/AppLayout";
import "@/styles/global.scss";
import "@/styles/pages/licitacoes.scss";


export default function LicitacoesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
