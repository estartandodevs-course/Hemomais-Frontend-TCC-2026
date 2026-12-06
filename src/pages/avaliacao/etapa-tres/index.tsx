import { useNavigate } from "react-router";
import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";
import { RadioGroup } from "@/components/modules/radio-group";
import { Button } from "@/components/modules/button";

import { useRespostas } from "@/pages/avaliacao/use-respostas";

export function EtapaTres() {
  const navigate = useNavigate();

  const { respostas, setRespostas } = useRespostas();

  const opcoes = [
    {
      label: "Feminino",
      valor: "1",
    },
    {
      label: "Masculino",
      valor: "2",
    },
    {
      label: "Prefiro não informar",
      valor: "3",
    },
  ];

  const valorSelecionado =
    respostas.sexoInformado === null ? null : String(respostas.sexoInformado);

  function selecionarResposta(valor: string) {
    setRespostas({ ...respostas, sexoInformado: Number(valor) });
  }

  function avancarParaProximaEtapa(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    navigate("/avaliacao/etapa-quatro");
  }

  return (
    <EtapasAvaliacao etapaAtual={3} totalEtapas={6} linkVoltar="/avaliacao/etapa-dois">
      <form
        className="flex flex-col gap-8 md:flex-row md:justify-between"
        onSubmit={avancarParaProximaEtapa}
      >
        <div className="flex flex-col">
          <h2 className="max-w-124.75 text-h2">Qual sexo foi registrado no seu nascimento?</h2>

          <p className="max-w-100 pt-3 text-lead">
            Usamos essa informação só para estimar o intervalo entre doações, seguindo a mesma regra
            dos locais de doação.
          </p>
        </div>

        <div className="w-full max-w-117.75 rounded-2xl border border-azul-claro p-5 sm:p-9">
          <RadioGroup
            titulo="Selecione uma opção"
            nomeCampo="sexo"
            opcoes={opcoes}

            valorSelecionado={valorSelecionado}
            aoSelecionar={selecionarResposta}
          />

          <Button
            type="submit"
            disabled={respostas.sexoInformado === null}
            className="mt-8 rounded-xl px-6 py-3 text-white"
          >
            Continuar
          </Button>
        </div>
      </form>
    </EtapasAvaliacao>
  );
}
