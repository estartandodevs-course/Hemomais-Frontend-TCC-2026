import { useLocation, useNavigate } from "react-router";
import { Icon } from "@iconify/react";
import { Button } from "@/components/modules/button";
import { TextLink } from "@/components/modules/text-link";

interface IntroducaoComLocal {
  id: string;
  nome: string;
  endereco: string;
  img?: string;
}

export function IntroducaoComLocal() {
  const navigate = useNavigate();
  const location = useLocation();

  const local = location.state?.local as IntroducaoComLocal | undefined;

  return (
    <section>
      <div className="px-5 pt-10 pb-20 md:px-20">
        <TextLink destino="/" />

        <h1 className="w-full pt-16 text-h2 md:max-w-162.75 md:text-h1">
          Antes de agendar, responda algumas perguntas
        </h1>

        <p className="pt-3 pb-16 text-lead">
          Assim você sabe se já pode doar. Leva poucos minutos.
        </p>

        <div className="flex w-full max-w-161.75 items-start gap-3 rounded-xl border border-azul-claro bg-white p-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-azul-claro">
            <Icon icon="lucide:map-pin" className="size-4 text-azul-escuro" />
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutro-600">Local escolhido</span>

              <button
                type="button"

                onClick={() => navigate("/locais-doacao")}
                className="text-button text-azul-escuro underline"
              >
                Alterar
              </button>
            </div>

            {local ? (
              <>
                <p className="mt-2 text-label text-azul-escuro">{local.nome}</p>

                <p className="text-label text-neutro-600">{local.endereco}</p>
              </>
            ) : (
              <p className="mt-1 text-sm text-neutro-600">Nenhum local selecionado.</p>
            )}
          </div>
        </div>

        <Button
          className="mt-8 px-4.5 text-button"
          disabled={!local}
          onClick={() =>
            navigate("/avaliacao/etapa-um", {
              state: { local },
            })
          }
        >
          Responder às perguntas
        </Button>

        <div className="flex items-start gap-2 pt-4">
          <Icon icon="charm:padlock" className="shrink-0" />

          <span className="text-sm">
            <strong className="font-bold">Privacidade:</strong> Suas respostas servem só para
            calcular quando você pode doar
          </span>
        </div>
      </div>
    </section>
  );
}
