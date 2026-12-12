import { useState } from "react";
import { useNavigate } from "react-router";
import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";
import { CheckboxGroup } from "@/components/modules/checkbox";
import { Button } from "@/components/modules/button";

import { useRespostas } from "@/pages/avaliacao/use-respostas";

export function EtapaQuatro() {
  const navigate = useNavigate();

  const { respostas, setRespostas } = useRespostas();

  const [nenhumaDestasSelecionada, setNenhumaDestasSelecionada] = useState(false);

  const [situacoesRespondidas, setSituacoesRespondidas] = useState(false);

  const opcoes = [
    {
      label: "Tatuagem ou acupuntura",
      valor: "1",
      descricao: "Nos últimos 4 meses",
    },
    {
      label: "Gripe ou resfriado",
      valor: "2",
      descricao: "Nas últimas 2 semanas",
    },
    {
      label: "Piercing ou brinco",
      valor: "3",
      descricao: "Nos últimos 4 meses",
    },
    {
      label: "Vacina",
      valor: "4",
      descricao: "No último mês",
    },
    {
      label: "Dentista",
      valor: "5",
      descricao: "No último mês",
    },
    {
      label: "Viagem para área de risco",
      valor: "6",
      descricao: "Malária ou febre amarela, no último mês",
    },
    {
      label: "Endoscopia ou colonoscopia",
      valor: "7",
      descricao: "Nos últimos 4 meses",
    },
    {
      label: "Gravidez, parto ou amamentação",
      valor: "8",
      descricao: "No último ano",
    },
    {
      label: "Nenhuma destas",
      valor: "9",
      exclusiva: true,
    },
  ];

  const valoresSelecionados = nenhumaDestasSelecionada
    ? ["9"]
    : respostas.situacoesSelecionadasIds.map(String);

  function selecionarSituacoes(valores: string[]) {
    const nenhumaDestas = valores.includes("9");

    if (nenhumaDestas) {
      setNenhumaDestasSelecionada(true);

      setRespostas({
        ...respostas,
        situacoesSelecionadasIds: [],
      });
    } else {
      setNenhumaDestasSelecionada(false);

      setRespostas({
        ...respostas,
        situacoesSelecionadasIds: valores.map(Number),
      });
    }

    setSituacoesRespondidas(valores.length > 0);
  }

  function avancarParaProximaEtapa(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    navigate("/avaliacao/etapa-cinco");
  }

  return (
    <EtapasAvaliacao etapaAtual={4} totalEtapas={6} linkVoltar="/avaliacao/etapa-tres">
      <form
        onSubmit={avancarParaProximaEtapa}
        className="flex flex-col justify-between gap-10 lg:flex-row"
      >
        <div className="flex flex-col">
          <h2 className="max-w-109.5 text-h2">
            Você passou por alguma destas situações recentemente?
          </h2>

          <p className="pt-3 text-lead">Marque o que se aplica. Na dúvida, marque.</p>
        </div>

        <div className="w-full max-w-132.5">
          <CheckboxGroup
            titulo="Selecione as situações"
            nomeCampo="situacoes"
            opcoes={opcoes}
            valoresSelecionados={valoresSelecionados}
            aoSelecionar={selecionarSituacoes}
          />

          <Button
            type="submit"
            disabled={!situacoesRespondidas}
            className="mt-8 rounded-xl px-6 py-3 text-white"
          >
            Continuar
          </Button>
        </div>
      </form>
    </EtapasAvaliacao>
  );
}
