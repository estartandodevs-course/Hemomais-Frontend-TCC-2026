import { Link } from "react-router";
import { Icon } from "@iconify/react";

export function Home() {
  return (
    <section className="relative h-127.75 w-full overflow-hidden">
      <img
        src="/img/banner-home.png"
        alt="banner Hemo+"
        className="absolute inset-0 h-127.75 w-full object-cover"
        fetchPriority="high"
        width={1440}
        height={511}
      />

      <div className="relative z-1 ml-19.5 h-86.75 max-w-125.5 pt-18">
        <h1 className="max-w-125 text-azul-escuro">Sua próxima doação começa aqui.</h1>

        <p className="mt-15">Uma doação pode ajudar até 4 pessoas.</p>

        <Link
          to="/"
          className="rounded-x1 mt-5 mb-23 flex h-36 w-109.75 items-center justify-between gap-4 rounded-xl bg-azul-escuro px-8 py-8 text-neutro-100 no-underline"
        >
          <div className="relative flex flex-col gap-3">
            <h3 className="text-inherit">Quando posso doar?</h3>
            <p className="max-w-71.25">Responda algumas perguntas e saiba sua próxima data</p>
          </div>

          <Icon className="shrink-0" icon="mdi:arrow-right" width="24" />
        </Link>
      </div>
    </section>
  );
}
