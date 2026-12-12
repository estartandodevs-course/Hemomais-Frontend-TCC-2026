import { Navigate, useLocation, useNavigate } from "react-router";
import { Icon } from "@iconify/react";

import { CardAgendamento } from "@/components/features/card-agendamento";
import { Button } from "@/components/modules/button";
import type { AgendamentoCriado } from "@/services/criar-agendamento";

const cuidados = [
  {
    icone: "mdi:card-account-details-outline",
    titulo: "Documento",
    texto: "Leve um documento oficial com foto.",
  },
  {
    icone: "mdi:silverware-fork-knife",
    titulo: "Alimentação",
    texto: "Alimente-se antes de doar e evite alimentos gordurosos nas 3 horas anteriores.",
  },
  {
    icone: "mdi:weather-night",
    titulo: "Descanso",
    texto: "Durma pelo menos 6 horas nas últimas 24 horas.",
  },
];

export function AgendamentoConfirmado() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const local = state?.local;
  const agendamento = state?.agendamento as AgendamentoCriado | undefined;

  const data: string | undefined = state?.data;
  const horario: string | undefined = state?.horario;
  const email: string | undefined = state?.email;

  const lembrete: boolean = state?.lembrete ?? false;

  // Evita mostrar confirmação sem os dados necessários.
  if (!local || !data || !horario || !agendamento?.id) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-10 text-azul-escuro md:px-10">
      <div className="grid gap-10 md:grid-cols-2">
        <section>
          <h1 className="max-w-md text-h1">Tudo certo para sua doação!</h1>

          <p className="pt-3 text-lead">
            Seu agendamento está confirmado. Enviamos os detalhes para o seu e-mail.
          </p>

          {lembrete && (
            <div className="mt-8 max-w-120.75 rounded-xl border border-azul-claro bg-white px-6 py-4">
              <p className="flex items-center gap-2 text-label font-bold text-green-700">
                <Icon icon="mdi:bell-outline" className="size-4" aria-hidden="true" />
                Lembretes ativados!
              </p>

              <p className="pt-2 text-medium text-gray-500">
                Você receberá um aviso um dia antes da doação e quando puder doar novamente.
              </p>
            </div>
          )}
        </section>

        <CardAgendamento
          variante="confirmado"
          local={local}
          data={data}
          horario={horario}
          email={email}
        />
      </div>

      <section className="mt-16">
        <h2 className="text-h3">Antes de ir, lembre-se</h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cuidados.map((item) => (
            <article key={item.titulo} className="rounded-lg bg-white p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-azul-suave">
                <Icon icon={item.icone} className="size-5" aria-hidden="true" />
              </span>

              <h3 className="pt-4 font-bold">{item.titulo}</h3>
              <p className="pt-1 text-sm text-gray-500">{item.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button type="button" variant="primary" onClick={() => navigate("/home-doador")}>
          Área do doador
        </Button>

        <Button type="button" variant="secondary" onClick={() => navigate("/")}>
          Voltar para o Início
        </Button>
      </div>
    </main>
  );
}
