import { useLocation, useNavigate } from "react-router";
import { Icon } from "@iconify/react";
import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";
import { CardAgendamento } from "@/components/features/card-agendamento";
import { Button } from "@/components/modules/button";

export function Lembrete() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const local = state?.local;
  const data: string | undefined = state?.data;
  const horario: string | undefined = state?.horario;

  // Busca o e-mail do state ou do sessionStorage
  const email: string | undefined = state?.email ?? sessionStorage.getItem("email") ?? undefined;

  function responder(querLembrete: boolean) {
    // Verificar com o back-end se existe uma rota para salvar a preferência
    console.log({ querLembrete });

    navigate("/agendamento-confirmado", {
      state: {
        local,
        data,
        horario,
        email,
        lembrete: querLembrete,
      },
    });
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

            <div className="flex items-center gap-6 pt-6">
              <Button type="button" variant="primary" onClick={() => responder(true)}>
                Sim, me avise
              </Button>

              <button
                type="button"
                onClick={() => responder(false)}
                className="text-button underline"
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
