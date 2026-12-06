import { useNavigate } from "react-router";
import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";
import { RadioGroup } from "@/components/modules/radio-group";
import { Button } from "@/components/modules/button";
import { useRespostas } from "@/pages/avaliacao/use-respostas";

export function EtapaUm() {
  const navigate = useNavigate();

  const { respostas, setRespostas } = useRespostas();

  const opcoes = [
    {
      label: "Sim, já doei",
      valor: "1",
    },
    {
      label: "Não, será a minha primeira vez",
      valor: "2",
    },
  ];

  const valorSelecionado =
    respostas.jaDoouSangue === null ? null : respostas.jaDoouSangue ? "sim" : "nao";

  function selecionarResposta(valor: string) {
    if (valor === "sim") {
      setRespostas({ ...respostas, jaDoouSangue: true });
    } else {
      setRespostas({
        ...respostas,
        jaDoouSangue: false,
        dataUltimaDoacao: null,
        naoLembraDataUltimaDoacao: false,
      });
    }
  }

  function avancarParaProximaEtapa(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    navigate("/avaliacao/etapa-dois");
  }

  return (
    <EtapasAvaliacao etapaAtual={1} totalEtapas={6} linkVoltar="/introducao">
      <form
        onSubmit={avancarParaProximaEtapa}
        className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12 lg:gap-20"
      >
        <div className="flex flex-col">
          <h2 className="max-w-124.75 text-h2">Você já doou sangue alguma vez?</h2>

          <p className="max-w-100 pt-3 text-lead">
            Assim sabemos se é sua primeira doação e calculamos o intervalo certo.
          </p>
        </div>

        <div className="w-full rounded-2xl border border-azul-claro p-5 sm:p-9">
          <RadioGroup
            titulo="Selecione uma opção"
            nomeCampo="jaDoouSangue"
            opcoes={opcoes}
            valorSelecionado={valorSelecionado}
            aoSelecionar={selecionarResposta}
          />

          <Button
            type="submit"
            disabled={respostas.jaDoouSangue === null}
            className="mt-8 rounded-xl px-6 py-3 text-white"
          >
            Continuar
          </Button>
        </div>
      </form>
    </EtapasAvaliacao>
  );
}
