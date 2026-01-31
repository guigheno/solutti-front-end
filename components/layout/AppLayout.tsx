import { ReactNode } from "react";
import Link from "next/link";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-gray-100 p-6">
        <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">
          Menu
        </h2>

        <nav className="space-y-2">
          <Link
            href="/licitacoes"
            className="block px-3 py-2 rounded hover:bg-gray-800 transition"
          >
            Licitações
          </Link>
        </nav>
      </aside>

      {/* Conteúdo */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-14 bg-white border-b flex items-center px-6 text-gray-700 text-sm">
          <span>
            Painel administrativo
          </span>
        </header>

        {/* Página */}
        <main className="flex-1 p-8 bg-gray-100">
          {children}
        </main>
      </div>
    </div>
  );
}
