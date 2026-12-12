import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

import { buscarMeusAgendamentos, type Agendamento } from "@/services/buscar-meus-agendamentos";
import { http } from "@/infra/http";

interface Local {
  id: string;
  nome: string;
  endereco: string;
}

interface AgendamentoComLocal extends Agendamento {
  nomeLocal: string;
}

function formatarData(data: string) {
  const dataAgendamento = new Date(data);

  return {
    dia: dataAgendamento.getDate().toString().padStart(2, "0"),
    mes: dataAgendamento
      .toLocaleDateString("pt-BR", { month: "short" })
      .replace(".", "")
      .toUpperCase(),
  };
}

function obterDescricaoStatus(status: string) {
  const statusNormalizado = status.toLowerCase();

  if (
    statusNormalizado === "realizado" ||
    statusNormalizado === "concluido" ||
    statusNormalizado === "concluído"
  ) {
    return "Doação realizada";
  }

  if (statusNormalizado === "agendado") {
    return "Doação agendada";
  }

  if (statusNormalizado === "cancelado") {
    return "Agendamento cancelado";
  }

  return status;
}

export function HistoricoDoacoes() {
  const [agendamentos, setAgendamentos] = useState<AgendamentoComLocal[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarHistorico() {
      try {
        const [dadosAgendamentos, locais] = await Promise.all([
          buscarMeusAgendamentos(),
          http<Local[]>({ route: "/locais-doacao" }),
        ]);

        const historico = dadosAgendamentos
          .map((agendamento) => {
            const local = locais.find((item) => item.id === agendamento.localId);

            return {
              ...agendamento,
              nomeLocal: local?.nome ?? "Local de doação",
            };
          })
          .sort(
            (a, b) => new Date(b.dataAgendamento).getTime() - new Date(a.dataAgendamento).getTime(),
          );

        setAgendamentos(historico);
      } catch (error) {
        console.error("Erro ao carregar histórico:", error);
        setErro("Não foi possível carregar seu histórico.");
      } finally {
        setCarregando(false);
      }
    }

    carregarHistorico();
  }, []);

  const historicoVisivel = agendamentos.slice(0, 2);

  return (
    <section className="min-h-80 rounded-lg bg-white p-6 md:p-8">
      <div className="flex max-w-203.5 items-center justify-between border-b border-azul-claro pb-4">
        <h2 className="text-h2 text-azul-escuro">Seu histórico</h2>

        <button type="button" className="flex items-center gap-1 text-button text-azul-escuro">
          Mostrar tudo
          <Icon icon="akar-icons:arrow-right" className="size-4" />
        </button>
      </div>

      {carregando ? (
        <p className="text-neutro-500 py-10 text-center">Carregando seu histórico...</p>
      ) : erro ? (
        <p role="alert" className="py-10 text-center text-vermelho">
          {erro}
        </p>
      ) : agendamentos.length === 0 ? (
        <div className="flex min-h-48 flex-col items-center justify-center gap-2 px-4 text-center">
          <p className="font-medium text-neutro-600">Você ainda não possui agendamentos.</p>
          <p className="text-neutro-500 text-sm">
            Quando realizar um agendamento, ele aparecerá aqui.
          </p>
        </div>
      ) : (
        <div>
          {historicoVisivel.map((agendamento) => {
            const { dia, mes } = formatarData(agendamento.dataAgendamento);

            return (
              <article
                key={agendamento.id}
                className="flex items-center gap-3 border-b border-azul-claro py-3 last:border-b-0"
              >
                <div className="flex size-22 shrink-0 flex-col items-center justify-center rounded-lg bg-azul-claro text-azul-escuro">
                  <span className="text-h2 leading-none">{dia}</span>
                  <span className="pt-1 text-h3">{mes}</span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-azul-escuro">
                    {obterDescricaoStatus(agendamento.status)}
                  </h3>

                  <p className="text-neutro-500 truncate pt-1 text-sm">{agendamento.nomeLocal}</p>
                </div>

                <Icon icon="akar-icons:arrow-right" className="size-4 shrink-0 text-azul-escuro" />
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
