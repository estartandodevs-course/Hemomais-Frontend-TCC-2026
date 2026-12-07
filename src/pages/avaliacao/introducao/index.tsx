import { useNavigate } from "react-router";
import { Icon } from "@iconify/react";
import { CardsInfo } from "@/components/modules/cards-info";
import { Button } from "@/components/modules/button";
import { TextLink } from "@/components/modules/text-link";

export function Introducao() {
  const navigate = useNavigate();

  return (
    <>
      <section>
        <div className="px-4 py-9.5 md:pt-10 md:pb-20 md:pl-20">
          <TextLink destino="/" />

          <h1 className="pt-12 text-h2 md:pt-16 md:text-h1">Sua próxima doação começa aqui</h1>
          <p className="max-w-185.25 pt-2 pb-8 text-body md:pt-3 md:text-lead">
            Responda a algumas perguntas rápidas para receber orientações sobre quando poderá doar
            novamente.
          </p>
          <div className="grid w-full max-w-205 grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
            <CardsInfo
              icon="andrsrxn:calendar-clock"
              title="Saiba quando poderá doar novamente"
              description="Consulte uma previsão para sua próxima doação e planeje seu retorno."
            />

            <CardsInfo
              icon="lucide:map-pin"
              title="Encontre onde doar"
              description="Consulte hemocentros, horários e organize sua próxima visita."
            />
          </div>
          <Button
            className="mt-8 px-4.5 pl-4 text-button"
            onClick={() => navigate("/avaliacao/etapa-um")}
          >
            Responder às perguntas
          </Button>

          <div className="flex gap-2 justify-self-start pt-4">
            <Icon icon="charm:padlock" />
            <span>
              <strong className="font-bold">Privacidade:</strong> Suas respostas servem só para
              calcular quando você pode doar
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
