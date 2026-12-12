import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Icon } from "@iconify/react";

import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";
import { CardAgendamento } from "@/components/features/card-agendamento";
import { Button } from "@/components/modules/button";

import { criarAgendamento } from "@/services/criar-agendamento";

function converterDataHorarioParaISO(data: string, horario: string) {
  const resultado = horario.match(/^(\d{1,2})h(?:(\d{2}))?$/);

  if (!resultado) {
    throw new Error("O horário selecionado está em um formato inválido.");
  }

  const hora = Number(resultado[1]);
  const minuto = Number(resultado[2] ?? "0");

  const [ano, mes, dia] = data.split("-").map(Number);

  const dataLocal = new Date(ano, mes - 1, dia, hora, minuto);

  if (
    dataLocal.getFullYear() !== ano ||
    dataLocal.getMonth() !== mes - 1 ||
    dataLocal.getDate() !== dia ||
    dataLocal.getHours() !== hora ||
    dataLocal.getMinutes() !== minuto
  ) {
    throw new Error("A data ou o horário selecionado é inválido.");
  }

  return dataLocal.toISOString();
}

export function Lembrete() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const local = state?.local;
  const data: string | undefined = state?.data;
  const horario: string | undefined = state?.horario;

  const email: string | undefined = state?.email ?? sessionStorage.getItem("email") ?? undefined;

  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function responder(querLembrete: boolean) {
    if (!local?.id || !data || !horario) {
      setErro("Não foi possível identificar os dados do agendamento.");
      return;
    }

    setCarregando(true);
    setErro("");

    try {
      const dataAgendamento = converterDataHorarioParaISO(data, horario);

      const resposta = await criarAgendamento({
        localId: local.id,
        dataAgendamento,
      });

      console.log("AGENDAMENTO CRIADO:", resposta);

      navigate("/agendamento-confirmado", {
        state: {
          local,
          data,
          horario,
          email,
          lembrete: querLembrete,
          agendamento: resposta,
        },
      });
    } catch (erro) {
      console.error("ERRO AO CRIAR AGENDAMENTO:", erro);

      setErro(erro instanceof Error ? erro.message : "Não foi possível finalizar seu agendamento.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <EtapasAvaliacao etapaAtual={2} totalEtapas={2} linkVoltar="/identificacao">
      <div className="grid gap-10 text-azul-escuro md:grid-cols-[1fr_20rem]">
        <section>
          <p className="flex items-center gap-2 text-button text-green-700">
            <Icon icon="lucide:circle-check" className="size-5" />
            Tudo certo
          </p>

          <h1 className="max-w-lg pt-10 text-h1">Quer um lembrete para voltar a doar?</h1>

          <p className="pt-3 text-lead">
            Avisamos você um dia antes da doação e quando puder doar de novo.
          </p>

          <div className="mt-16 max-w-120.75 rounded-lg border border-azul-claro bg-white p-6">
            <div className="flex flex-wrap items-center gap-2 border-b border-azul-claro pb-4 text-body">
              <Icon icon="lucide:mail" className="size-4 shrink-0" />

              <span className="text-gray-600">
                Enviado para <strong>{email ?? "o e-mail do seu cadastro"}</strong>
              </span>

              <button type="button" className="text-button underline">
                Alterar e-mail
              </button>
            </div>

            {erro && (
              <p role="alert" className="pt-4 text-sm text-vermelho">
                {erro}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-6 pt-6">
              <Button
                type="button"
                variant="primary"
                disabled={carregando}
                onClick={() => responder(true)}
              >
                {carregando ? "Finalizando..." : "Sim, me avise"}
              </Button>

              <button
                type="button"
                disabled={carregando}
                onClick={() => responder(false)}
                className="text-button underline disabled:opacity-50"
              >
                Agora não
              </button>
            </div>

            <p className="pt-4 text-medium text-gray-500">
              Você pode cancelar os lembretes quando quiser.
            </p>
          </div>
        </section>

        {data && horario && local && (
          <CardAgendamento local={local} data={data} horario={horario} />
        )}
      </div>
    </EtapasAvaliacao>
  );
}
