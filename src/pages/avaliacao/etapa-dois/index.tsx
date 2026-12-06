import { useState } from "react";
import { useNavigate } from "react-router";
import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";
import { Button } from "@/components/modules/button";
import { CheckboxGroup } from "@/components/modules/checkbox";
import { InputData } from "@/components/modules/input-data/input-data";
import { validarData } from "@/components/modules/input-data/validar-data";
import { useRespostas } from "@/pages/avaliacao/use-respostas";

function textoParaData(texto: string) {
  const [dia, mes, ano] = texto.split("/");
  return `${ano}-${mes}-${dia}`;
}

function dataParaTexto(data: string) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

export function EtapaDois() {
  const navigate = useNavigate();

  const { respostas, setRespostas } = useRespostas();

  const [dataUltimaDoacao, setDataUltimaDoacao] = useState(
    respostas.dataUltimaDoacao ? dataParaTexto(respostas.dataUltimaDoacao) : "",
  );
  const [naoLembraData, setNaoLembraData] = useState(respostas.naoLembraDataUltimaDoacao);

  const dataValida = validarData(dataUltimaDoacao);

  return (
    <EtapasAvaliacao etapaAtual={2} totalEtapas={6} linkVoltar="/avaliacao/etapa-um">
      <form
        className="flex flex-col gap-8 md:flex-row md:justify-between"
        onSubmit={(event) => {
          event.preventDefault();

          if (dataValida || naoLembraData) {
            setRespostas({
              ...respostas,
              dataUltimaDoacao: naoLembraData ? null : textoParaData(dataUltimaDoacao),
              naoLembraDataUltimaDoacao: naoLembraData,
            });

            navigate("/avaliacao/etapa-tres");
          }
        }}
      >
        <div className="flex flex-col">
          <h2 className="max-w-124.75 text-h2">Quando foi sua última doação de sangue?</h2>
        </div>

        <div className="w-full max-w-117.75 rounded-2xl border border-azul-claro p-8">
          <InputData
            titulo="Data da última doação"
            valor={dataUltimaDoacao}
            aoAlterar={setDataUltimaDoacao}
            desabilitado={naoLembraData}
          />

          <div className="mt-2 w-full">
            <CheckboxGroup
              titulo="Não lembro a data"
              nomeCampo="nao Lembra Data"
              opcoes={[
                {
                  label: "Não lembro a data",
                  valor: "nao Lembra Data",
                },
              ]}
              valoresSelecionados={naoLembraData ? ["naoLembraData"] : []}
              aoSelecionar={(valores) => {
                setNaoLembraData(valores.length > 0);
                setDataUltimaDoacao("");
              }}
            />
          </div>
          <Button
            type="submit"
            disabled={!dataValida && !naoLembraData}
            className="mt-8 rounded-xl px-6 py-3 text-white"
          >
            Continuar
          </Button>
        </div>
      </form>
    </EtapasAvaliacao>
  );
}
