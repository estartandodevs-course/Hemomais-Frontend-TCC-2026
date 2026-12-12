import { useNavigate, Link } from "react-router";
import { Icon } from "@iconify/react";
import { Button } from "@/components/modules/button";

interface CardLocalProps {
  id?: number;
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

  function selecionarLocal() {
    if (!rotaAgendamento) return;

    navigate(rotaAgendamento, {
      state: {
        local: {
          id,
          nome,
          endereco,
          img,
        },
      },
    });
  }

  return (
    <article
      className={`flex h-full w-full rounded-lg border border-azul-claro bg-white ${
        layout === "horizontal" ? "min-h-57.5 flex-row gap-4 p-6.5" : "flex-col px-8"
      }`}
    >
      {img && (
        <img
          src={img}
          alt={nome}
          className={
            layout === "horizontal"
              ? "h-55 w-55 shrink-0 rounded-lg object-cover"
              : "h-32 w-full rounded-lg object-cover sm:h-27.5 sm:w-27.5 sm:shrink-0"
          }
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <h4 className={`text-h4 text-azul-escuro ${layout === "horizontal" ? "" : "pt-8"}`}>
          {nome}
        </h4>

        <p className="pt-3 text-body">{endereco}</p>

        <div className="mt-2">
          {layout !== "horizontal" && (
            <p className="pt-8 text-button text-azul-escuro">Horários para a doação</p>
          )}

          <p className="text-medium">{horario}</p>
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
                className={layout === "horizontal" ? "w-fit rounded-lg px-3" : "w-full"}
                variant="primary"
                onClick={selecionarLocal}
              >
                Agendar pelo hemo+
              </Button>

              <Link
                to={rota}
                className={`text-button underline ${
                  layout === "horizontal"
                    ? "flex items-center gap-1 text-azul-escuro"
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
              onClick={() => navigate(rota)}
            >
              Sobre o local
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
