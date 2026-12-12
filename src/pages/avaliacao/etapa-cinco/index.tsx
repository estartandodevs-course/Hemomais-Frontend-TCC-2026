import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Icon } from "@iconify/react";
import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";
import { RadioGroup } from "@/components/modules/radio-group";
import { Button } from "@/components/modules/button";
import { useRespostas } from "@/pages/avaliacao/use-respostas";

import { concluirAvaliacao } from "@/services/avaliacao";
import { vincularAvaliacao } from "@/services/vincular-avaliacao";

export function EtapaCinco() {
  const navigate = useNavigate();

  const { respostas, setRespostas } = useRespostas();

  //guarda se esta enviando e se deu erro
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState(false);

  const opcoes = [
    {
      label: "Sim, algum deles",
      valor: "1",
    },
    {
      label: "Não",
      valor: "2",
    },
    {
      label: "Não tenho certeza",
      valor: "3",
    },
  ];

  const diagnosticos = [
    "Hepatite B ou C",
    "HIV ou HTLV",
    "Doença de Chagas",
    "Leucemia, linfoma ou mieloma",
    "Melanoma",
  ];

  const valorSelecionado =
    respostas.respostaDiagnostico === null ? null : String(respostas.respostaDiagnostico);

  async function avancarParaProximaEtapa(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (respostas.respostaDiagnostico === null) return;

    if (respostas.jaDoouSangue === null) {
      navigate("/avaliacao/etapa-um");
      return;
    }

    if (respostas.sexoInformado === null) {
      navigate("/avaliacao/etapa-tres");
      return;
    }

    setEnviando(true);
    setErro(false);

    try {
      const resultado = await concluirAvaliacao(respostas);

      // Guarda o ID da avaliação para utilizar após a identificação.
      sessionStorage.setItem("preTriagemId", resultado.preTriagemId);
      sessionStorage.setItem("sexoInformado", String(respostas.sexoInformado));

      const token = sessionStorage.getItem("token");

      // Se já estiver autenticado, vincula a nova avaliação.
      if (token) {
        await vincularAvaliacao(resultado.preTriagemId);

        // A avaliação já foi vinculada ao usuário.
        sessionStorage.removeItem("preTriagemId");
        sessionStorage.removeItem("sexoInformado");
      }

      navigate("/avaliacao/etapa-seis-final");
    } catch {
      setErro(true);
    } finally {
      setEnviando(false);
    }
  }

  function selecionarResposta(valor: string) {
    setRespostas({
      ...respostas,
      respostaDiagnostico: Number(valor),
    });
  }
  return (
    <EtapasAvaliacao etapaAtual={5} totalEtapas={6} linkVoltar="/avaliacao/etapa-quatro">
      <form
        className="flex flex-col justify-between gap-10 lg:flex-row"
        onSubmit={avancarParaProximaEtapa}
      >
        <div className="flex flex-col">
          <h2 className="max-w-114.25 text-h2">Você já recebeu algum destes diagnósticos?</h2>

          <p className="pt-3 text-lead">Em qualquer época da vida. Não precisa dizer qual.</p>

          <Link
            className="flex items-center gap-1 pt-3 text-button text-azul-escuro underline"
            to="/porque-perguntamos-isso"
          >
            Por que perguntamos isso?
            <Icon icon="akar-icons:arrow-right" className="size-4" />
          </Link>
        </div>

        <div className="w-full max-w-162.75">
          <div className="grid grid-cols-2 gap-3.5 rounded-xl bg-white p-8">
            {diagnosticos.map((diagnostico) => (
              <div key={diagnostico} className="flex items-center gap-2">
                <Icon icon="lucide:clipboard-list" className="size-5 shrink-0 text-azul-escuro" />

                <span className="text-body">{diagnostico}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-start gap-2 text-sm text-neutro-600">
            <Icon icon="lucide:circle-alert" className="size-5 shrink-0" />
            <p>
              Seu diagnóstico não está na lista? Marque &quot;Não&quot;. Outras condições de saúde
              são avaliadas na triagem, no local de doação.
            </p>
          </div>

          <div className="mt-16 flex flex-row gap-6">
            <RadioGroup
              direcao="horizontal"
              nomeCampo="diagnosticos"
              opcoes={opcoes}
              valorSelecionado={valorSelecionado}
              aoSelecionar={selecionarResposta}
            />
          </div>

          <Button
            type="submit"
            loading={enviando}
            disabled={respostas.respostaDiagnostico === null || enviando}
            className="mt-8 rounded-xl px-6 py-3 text-white"
          >
            {enviando ? "Enviando..." : "Mostrar minha estimativa"}
          </Button>

          {erro && (
            <p className="mt-3 text-sm text-vermelho">Não foi possível enviar. Tente novamente.</p>
          )}
        </div>
      </form>
    </EtapasAvaliacao>
  );
}
