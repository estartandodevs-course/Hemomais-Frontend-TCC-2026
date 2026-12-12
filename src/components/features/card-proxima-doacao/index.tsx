import type { ProximaDoacao } from "@/services/buscar-proxima-doacao";
import { Button } from "@/components/modules/button";
import { useNavigate } from "react-router";

interface CardProximaDoacaoProps {
  previsao: ProximaDoacao;
}
function formatarData(data: string | null) {
  if (!data) return "Data não disponível";

  const [ano, mes, dia] = data.split("-");

  const dataFormatada = new Date(Number(ano), Number(mes) - 1, Number(dia));

  const mesPorExtenso = dataFormatada.toLocaleDateString("pt-BR", { month: "long" }).toUpperCase();

  return `${dia} ${mesPorExtenso} ${ano}`;
}

export function CardProximaDoacao({ previsao }: CardProximaDoacaoProps) {
  const navigate = useNavigate();

  return (
    <section>
      <div className="w-full max-w-203.5 rounded-lg bg-azul-suave p-6 md:p-8">
        <span className="text-label text-azul-escuro">SUA PRÓXIMA DOAÇÃO</span>

        {previsao.possuiPrevisao ? (
          <div className="mt-7.5 grid grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:gap-6">
            <h2 className="text-neutro-700 max-w-69 min-w-0 text-h2">{previsao.mensagem}</h2>

            <h1 className="text-h1 whitespace-nowrap text-azul-escuro">
              {formatarData(previsao.dataProximaDoacao)}
            </h1>
          </div>
        ) : (
          <p className="text-neutro-700 mt-7.5">{previsao.mensagem}</p>
        )}

        <h4 className="py-7.5">
          Acesse para conferir suas informações e agendar sua próxima doação.
        </h4>

        <div className="flex flex-wrap gap-4">
          <Button
            variant="primary"
            type="button"
            onClick={() => navigate("/agendamento")}
            className="pl-4"
          >
            Agendar doação
          </Button>

          <Button variant="secondary" type="button" onClick={() => navigate("/agendamento")}>
            Consultar locais
          </Button>
        </div>
      </div>
    </section>
  );
}
