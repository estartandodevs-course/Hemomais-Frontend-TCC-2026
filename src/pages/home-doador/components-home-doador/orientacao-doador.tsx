import { Link } from "react-router";
import { Icon } from "@iconify/react";

export function OrientacoesDoacao() {
  return (
    <section className="rounded-xl bg-white px-8 py-8.75">
      <h2 className="text-h3 text-azul-escuro">Orientações para doar</h2>

      <p className="mt-3 text-sm text-neutro-600">
        Saiba o que fazer antes, durante e depois da doação.
      </p>

      <Link
        to="/orientacoes"
        className="mt-3 inline-flex items-center gap-1 text-button text-azul-escuro underline"
      >
        Consultar orientações
        <Icon icon="akar-icons:arrow-right" className="size-4" />
      </Link>
    </section>
  );
}
