import { Link } from "react-router";
import { Icon } from "@iconify/react";
import { Select } from "@/components/modules/select";
import { Card } from "@/components/features/cards";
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
              to="/avaliaçao-introduçao"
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

      <section className="px-20 pt-20 pb-16">
        <div className="rounded-lg bg-white px-10 pt-8 pb-12.75">
          <h2 className="pb-8">Onde voce quer doar?</h2>
          <div className="flex gap-4">
            <Select
              className="max-w-85.5"
              helperText="Por enquanto, apenas locais do Rio Grande do Sul"
            />
          </div>
        </div>
      </section>

      <section className="px-20 pt-10 pb-16">
        <div className="flex items-center justify-between">
          <h3 className="pb-8">Locais de doação</h3>
          <Link className="text-button underline" to="/locais">
            Todos os locais
            <Icon icon="akar-icons:arrow-right" className="size-4" />
          </Link>
        </div>

        <div className="flex gap-6">
          <Card
            title="Banco de Sangue - Santa Casa de Porto Alegre"
            address="Av. Independência, 75 - Centro Histórico, Porto Alegre - RS"
            hours="Segunda à Sexta das 8h às 17h30"
            aboutHref="/locais/santa-casa"
            scheduleHref="/agendar/santa-casa"
          />

          <Card
            title="Banco de Sangue Hospital de Clínicas"
            address="R. São Manoel, 543 - Rio Branco, Porto Alegre - RS"
            hours="Segunda à Sexta das 8h às 17h. Sábado 8h às 12h"
            aboutHref="/locais/clinicas"
          />

          <Card
            title="Pulsa RS - Unidade Moinhos de Vento"
            address="R. Tiradentes, 333 - subsolo - Moinhos de Vento, Porto Alegre - RS"
            hours="Segunda à Sexta das 7h30 às 14h. Sábado 7h30 às 12h"
            aboutHref="/locais/clinicas"
          />
        </div>
      </section>

      <section className="flex flex-col gap-8 px-20 pt-10 pb-16">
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
