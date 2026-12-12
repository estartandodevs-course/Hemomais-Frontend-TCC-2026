import { Link } from "react-router";
import { Icon } from "@iconify/react";

export function AcessoRapido() {
  return (
    <section className="rounded-lg bg-white px-8 py-[30.5px]">
      <Link
        to="/preferencias-comunicacao"
        className="flex items-center justify-between border-b border-azul-claro py-4.25"
      >
        <span className="text-neutro-900 text-base">Preferências de comunicação</span>

        <Icon icon="akar-icons:arrow-right" className="size-4 text-azul-escuro" />
      </Link>

      <Link to="/meus-dados" className="flex items-center justify-between py-4.25">
        <span className="text-neutro-900 text-base">Meus dados</span>

        <Icon icon="akar-icons:arrow-right" className="size-4 text-azul-escuro" />
      </Link>
    </section>
  );
}
