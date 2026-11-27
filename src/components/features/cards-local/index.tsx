import { useNavigate, Link } from "react-router";
import { Button } from "@/components/modules/button";

interface CardLocalProps {
  variant?: "primary" | "secondary";
  img?: string;
  nome: string;
  endereco: string;
  horario: string;
  rota: string;
  rotaAgendamento?: string;
}

export function CardLocal({ img, nome, endereco, horario, rota, rotaAgendamento }: CardLocalProps) {
  const navigate = useNavigate();

  return (
    <article className="flex h-full w-full flex-col rounded-lg border border-azul-claro bg-white px-8">
      {img && (
        <img
          src={img}
          alt={nome}
          className="h-32 w-full rounded-lg object-cover sm:h-27.5 sm:w-27.5 sm:shrink-0"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <h4 className="pt-8 text-h4 text-azul-escuro">{nome}</h4>

        <p className="pt-3 text-body">{endereco}</p>

        <div className="mt-2">
          <p className="pt-8 text-button text-azul-escuro">Horários para a doação</p>

          <p className="pb-8.5 text-medium">{horario}</p>
        </div>

        <div className="mt-auto flex flex-col items-center pt-3">
          {rotaAgendamento ? (
            <>
              <Button
                className="w-full"
                variant="primary"
                onClick={() => navigate(rotaAgendamento)}
              >
                Agendar pelo hemo+
              </Button>

              <Link to={rota} className="pt-3 pb-8.5 text-button underline">
                Sobre o local
              </Link>
            </>
          ) : (
            <Button className="mb-16.25 w-full" variant="secondary" onClick={() => navigate(rota)}>
              Sobre o local
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
