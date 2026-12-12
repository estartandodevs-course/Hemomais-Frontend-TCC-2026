import { useNavigate, Link } from "react-router";
import { Icon } from "@iconify/react";
import { Button } from "@/components/modules/button";

interface CardLocalProps {
  id?: string | number;
  img?: string;
  nome: string;
  endereco: string;
  horario: string;
  rota: string;
  rotaAgendamento?: string;
  layout?: "vertical" | "horizontal";
}

export function CardLocal({
  id,
  img,
  nome,
  endereco,
  horario,
  rota,
  rotaAgendamento,
  layout = "vertical",
}: CardLocalProps) {
  const navigate = useNavigate();

  const local = {
    id,
    nome,
    endereco,
    img,
  };

  function selecionarLocal() {
    console.log("LOCAL ENVIADO PELO CARD:", local);

    if (!rotaAgendamento || !id) return;

    navigate(rotaAgendamento, {
      state: { local },
    });
  }

  function verDetalhes() {
    navigate(rota, {
      state: { local },
    });
  }

  return (
    <article
      className={`flex h-full w-full rounded-lg border border-azul-claro bg-white ${
        layout === "horizontal"
          ? "min-h-40 flex-row items-start gap-3 p-3 sm:min-h-57.5 sm:gap-4 sm:p-6.5"
          : "flex-col px-8"
      }`}
    >
      {img && (
        <img
          src={img}
          alt={nome}
          className={
            layout === "horizontal"
              ? "h-28 w-28 shrink-0 rounded-lg object-cover sm:h-55 sm:w-55"
              : "h-32 w-full rounded-lg object-cover sm:h-27.5 sm:w-27.5 sm:shrink-0"
          }
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <h4
          className={`text-h4 text-azul-escuro ${
            layout === "horizontal" ? "text-sm sm:text-h4" : "pt-8"
          }`}
        >
          {nome}
        </h4>

        <p className="pt-2 text-sm sm:pt-3 sm:text-body">{endereco}</p>

        <div className="mt-2">
          {layout !== "horizontal" && (
            <p className="pt-8 text-button text-azul-escuro">Horários para a doação</p>
          )}

          <p className="text-sm sm:text-medium">{horario}</p>
        </div>

        <div
          className={`mt-auto flex pt-3 ${
            layout === "horizontal"
              ? "flex-wrap items-center justify-start gap-2"
              : "flex-col items-center"
          }`}
        >
          {rotaAgendamento ? (
            <>
              <Button
                className={
                  layout === "horizontal" ? "w-fit rounded-lg px-3 text-xs sm:text-sm" : "w-full"
                }
                variant="primary"
                onClick={selecionarLocal}
              >
                Agendar pelo hemo+
              </Button>

              <Link
                to={rota}
                state={{ local }}
                className={`text-button underline ${
                  layout === "horizontal"
                    ? "flex items-center gap-1 text-xs text-azul-escuro sm:text-sm"
                    : "pt-3 pb-8.5"
                }`}
              >
                Sobre o local
                {layout === "horizontal" && (
                  <Icon icon="akar-icons:arrow-right" className="size-4" />
                )}
              </Link>
            </>
          ) : (
            <Button
              className={layout === "horizontal" ? "w-fit rounded-lg px-3" : "mb-16.25 w-full"}
              variant="secondary"
              onClick={verDetalhes}
            >
              Sobre o local
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
