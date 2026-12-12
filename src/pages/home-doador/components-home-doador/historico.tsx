import { Icon } from "@iconify/react";

export function HistoricoDoacoes() {
  return (
    <section className="min-h-80 rounded-2xl bg-white p-6 md:p-8">
      <div className="flex items-center justify-between border-b border-azul-claro pb-4">
        <h2 className="text-h2 text-azul-escuro">Seu histórico</h2>

        <button type="button" className="flex items-center gap-1 text-button text-azul-escuro">
          Mostrar tudo
          <Icon icon="akar-icons:arrow-right" className="size-4" />
        </button>
      </div>

      <div className="flex min-h-48 flex-col items-center justify-center gap-2 px-4 text-center">
        <p className="font-medium text-neutro-600">
          Seu histórico de doações estará disponível em breve.
        </p>

        <p className="text-neutro-500 text-sm">Estamos preparando essa funcionalidade para você.</p>
      </div>
    </section>
  );
}
