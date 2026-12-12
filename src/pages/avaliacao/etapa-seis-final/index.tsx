import { Link, useNavigate } from "react-router";
import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";
import { Button } from "@/components/modules/button";
import { Icon } from "@iconify/react";
import { useRespostas } from "@/pages/avaliacao/use-respostas";

export function EtapaSeis() {
  const navigate = useNavigate();

  // O local vem do FormularioAvaliacao
  const { local } = useRespostas();

  return (
    <EtapasAvaliacao etapaAtual={6} totalEtapas={6} linkVoltar="/avaliacao/etapa-cinco">
      <section className="flex flex-col gap-8">
        <div className="rounded-2xl bg-white p-8">
          <div className="flex items-center justify-between">
            <div className="max-w-124.75">
              <h1 className="text-h1">Você já pode agendar sua doação</h1>

              <p className="pt-3 text-lead">
                Pelas suas respostas, está tudo certo. Agora é só escolher onde doar.
              </p>

              {local && (
                <div className="mt-6 rounded-xl border border-azul-claro p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutro-600">Local escolhido</span>

                    <button
                      type="button"
                      onClick={() =>
                        navigate("/locais-doacao", {
                          state: { avaliacaoConcluida: true },
                        })
                      }
                      className="text-button text-azul-escuro underline"
                    >
                      Alterar
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-4">
                    {local.img && (
                      <img
                        src={local.img}
                        alt={local.nome}
                        className="size-14 shrink-0 rounded-lg object-cover"
                      />
                    )}

                    <div>
                      <p className="font-medium">{local.nome}</p>
                      <p className="text-sm text-neutro-600">{local.endereco}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 rounded-lg bg-azul-suave p-4">
                <div className="flex items-start gap-2">
                  <Icon icon="lucide:info" className="mt-0.5 size-4 shrink-0 text-neutro-600" />

                  <p className="text-medium text-neutro-600">
                    No local de doação, a equipe de triagem também fará algumas perguntas rápidas
                    para confirmar que está tudo certo.
                    <Link
                      className="pl-1 text-button text-azul-escuro underline"
                      to="/avaliacao/revisar-respostas"
                    >
                      Revisar minhas respostas
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden size-62 shrink-0 items-center justify-center rounded-full bg-neutro-100 sm:flex">
              <img
                src="/img/resultado-calendario.png"
                alt=""
                className="size-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        {local ? (
          <Button
            type="button"
            onClick={() => navigate("/agendamento", { state: { local } })}
            className="w-fit rounded-xl px-6 py-3 text-white"
          >
            Escolher data e horário
          </Button>
        ) : (
          <Button
            type="button"
            onClick={() =>
              navigate("/locais-doacao", {
                state: { avaliacaoConcluida: true },
              })
            }
            className="w-fit rounded-xl px-6 py-3 text-white"
          >
            Consultar todos os locais
          </Button>
        )}
      </section>
    </EtapasAvaliacao>
  );
}
