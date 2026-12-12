import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { Icon } from "@iconify/react";
import { nomeDiaCompleto } from "@/utils/datas";

interface CardAgendamentoProps {
  local: {
    id?: string | number;
    nome: string;
    endereco: string;
    img?: string;
  };
  data: string;
  horario: string;
  variante?: "resumo" | "confirmado";
  email?: string;
  rotaAlterar?: string;
  img?: string;
}

function Linha({ children }: { children: ReactNode }) {
  return <div className="flex items-start gap-3">{children}</div>;
}

function IconeCircular({ icon }: { icon: string }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-azul-suave">
      <Icon icon={icon} className="size-5" aria-hidden="true" />
    </span>
  );
}

export function CardAgendamento({
  local,
  data,
  horario,
  variante = "resumo",
  email,
  rotaAlterar = "/agendamento/data-horario",
  img,
}: CardAgendamentoProps) {
  const navigate = useNavigate();

  const ano = Number(data.slice(0, 4));
  const mes = Number(data.slice(5, 7)) - 1;
  const dia = Number(data.slice(8, 10));

  const diaCompleto = nomeDiaCompleto(ano, mes, dia);

  if (variante === "confirmado") {
    const [diaSemana, diaMes] = diaCompleto.split(", ");

    const linkMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(local.endereco)}`;

    return (
      <aside className="h-fit rounded-lg border border-gray-300 bg-white p-6">
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Seu agendamento</h2>

          <button type="button" className="text-button underline">
            Alterar ou cancelar
          </button>
        </header>

        <div className="grid grid-cols-2 gap-6 rounded-xl bg-gray-100 p-8">
          <div>
            <p className="flex items-center gap-2 text-label">
              <Icon icon="mdi:calendar-month-outline" className="size-4" aria-hidden="true" />
              {diaSemana}
            </p>
            <p className="pt-2 text-2xl font-bold">{diaMes}</p>
            <p className="text-medium text-gray-500">{ano}</p>
          </div>

          <div className="border-l border-azul-claro pl-6">
            <p className="flex items-center gap-2 text-label">
              <Icon icon="mdi:clock-outline" className="size-4" aria-hidden="true" />
              Horário
            </p>
            <p className="pt-1 text-2xl font-bold">{horario}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Linha>
            <IconeCircular icon="mdi:map-marker-outline" />

            <div>
              <p className="text-label">{local.nome}</p>
              <p className="text-medium text-gray-500">{local.endereco}</p>

              <a
                href={linkMapa}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-link-small underline"
              >
                <Icon icon="mdi:navigation-variant-outline" className="size-4" aria-hidden="true" />
                Como chegar
              </a>
            </div>
          </Linha>

          <Linha>
            <IconeCircular icon="mdi:message-outline" />

            <div>
              <p className="text-sm font-semibold">Confirmação enviada</p>

              {email && (
                <p className="text-xs break-all text-gray-500">
                  Os lembretes chegam pelo seu e-mail: {email}
                </p>
              )}
            </div>
          </Linha>
        </div>
      </aside>
    );
  }

  return (
    <aside className="h-fit w-full max-w-94 rounded-lg border border-azul-claro bg-white p-6">
      <header className="mb-6 flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold">Seu agendamento</h2>

        <button
          type="button"
          onClick={() => navigate(rotaAlterar, { state: { local } })}
          className="shrink-0 text-button underline"
        >
          Alterar
        </button>
      </header>

      {img && (
        <img
          src={img}
          alt={`Imagem de ${local.nome}`}
          className="mb-5 h-40 w-full rounded-lg object-cover"
        />
      )}

      <div className="space-y-5">
        <Linha>
          <IconeCircular icon="mdi:calendar-month-outline" />

          <div>
            <p className="font-semibold">{diaCompleto}</p>
            <p className="text-sm text-gray-500">{ano}</p>
          </div>
        </Linha>

        <Linha>
          <IconeCircular icon="mdi:clock-outline" />

          <p className="pt-2 font-semibold">{horario}</p>
        </Linha>

        <Linha>
          <IconeCircular icon="mdi:map-marker-outline" />

          <div>
            <p className="font-semibold">{local.nome}</p>
            <p className="text-sm text-gray-500">{local.endereco}</p>
          </div>
        </Linha>
      </div>
    </aside>
  );
}
