import { Link } from "react-router";
import { Icon } from "@iconify/react";
import { Select } from "@/components/modules/select";
import { CardLocal } from "@/components/features/cards-local";
import { CardActions } from "@/components/modules/cards-actions";

export function Home() {
  return (
    <>
      <section className="relative w-full overflow-hidden">
        <div className="relative overflow-hidden pt-10.5 md:pt-18">
          <img
            src="/img/banner-home-mobile.png"
            alt="banner Hemo+"
            className="absolute inset-0 h-full w-full object-cover md:hidden"
          />

          <img
            src="/img/banner-home.png"
            alt="banner Hemo+"
            className="absolute inset-0 hidden h-full w-full object-cover md:block"
          />

          <div className="relative ml-4 max-w-119.5 md:ml-19.5">
            <h1 className="text-azul-escuro md:h-28">Sua próxima doação começa aqui.</h1>

            <p className="mt-2 md:mt-8">Uma doação pode ajudar até 4 pessoas.</p>

            <Link
              to="/introducao"
              className="rounded-x1 mt-10 mb-8 flex max-w-73.75 items-center justify-between gap-4 rounded-xl bg-azul-escuro px-6 py-3 text-neutro-100 no-underline md:mt-7.5 md:mb-23 md:max-w-109.75 md:px-8 md:py-8"
            >
              <div className="relative flex flex-col gap-3">
                <h3 className="text-inherit">Quando posso doar?</h3>
                <p className="max-w-71.25 text-caption md:text-body">
                  Responda algumas perguntas e saiba sua próxima data
                </p>
              </div>

              <Icon className="shrink-0" icon="mdi:arrow-right" width="24" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4.25 pt-7.5 pb-6 md:px-20 md:pt-20 md:pb-16">
        <div className="rounded-lg bg-white px-10 pt-8 pb-12.75">
          <h2 className="pb-6 text-h4 md:pb-8 md:text-h2">Onde voce quer doar?</h2>
          <div className="flex gap-4">
            <Select
              className="w-full max-w-129.5"
              helperText="Por enquanto, apenas locais do Rio Grande do Sul"
            />
          </div>
        </div>
      </section>

      <section className="px-4.25 pt-6 md:px-20 md:pt-10 md:pb-16">
        <div className="flex items-center justify-between gap-2">
          <h3 className="pb-8">Locais de doação</h3>
          <Link
            className="hidden items-center pb-8 text-button underline md:flex"
            to="/locais-doacao"
          >
            Todos os locais
            <Icon icon="akar-icons:arrow-right" className="size-4" />
          </Link>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <CardLocal
            nome="Banco de Sangue - Santa Casa de Porto Alegre"
            endereco="Av. Independência, 75 - Centro Histórico, Porto Alegre - RS"
            horario="Segunda à Sexta das 8h às 17h30"
            rota="/detalhes-local
            "
            rotaAgendamento="/introducao-local"
          />

          <CardLocal
            nome="Banco de Sangue Hospital de Clínicas"
            endereco="R. São Manoel, 543 - Rio Branco, Porto Alegre - RS"
            horario="Segunda à Sexta das 8h às 17h. Sábado 8h às 12h"
            rota="/locais/clinicas"
          />

          <CardLocal
            nome="Pulsa RS - Unidade Moinhos de Vento"
            endereco="R. Tiradentes, 333 - subsolo - Moinhos de Vento, Porto Alegre - RS"
            horario="Segunda à Sexta das 7h30 às 14h. Sábado 7h30 às 12h"
            rota="/locais/moinhos"
          />
        </div>
        <div className="mt-3 flex justify-end md:hidden">
          <Link className="flex items-center text-button underline" to="/locais-doacao">
            Todos os locais
            <Icon icon="akar-icons:arrow-right" className="size-4" />
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-8 px-4.25 pt-9.5 pb-9.5 md:px-20 md:pt-10 md:pb-16">
        <CardActions
          title="Orientações para doar"
          description="Saiba o que fazer antes, durante e depois da doação."
          linkText="Consultar orientações"
          href="/orientacoes"
        />

        <CardActions
          title="É de um hemocentro?"
          description="Cadastre seu hemocentro no Hemo+ para receber agendamentos de doadores."
          linkText="Acesse a área do hemocentro"
          href="/hemocentro"
          variant="highlight"
        />
      </section>
    </>
  );
}
