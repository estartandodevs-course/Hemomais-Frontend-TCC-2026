import { useEffect, useState } from "react";
import { CardProximaDoacao } from "@/components/features/card-proxima-doacao";
import { buscarProximaDoacao, type ProximaDoacao } from "@/services/buscar-proxima-doacao";
import { AcessoRapido } from "@/pages/home-doador/components-home-doador/acesso-rapido";
import { OrientacoesDoacao } from "@/pages/home-doador/components-home-doador/orientacao-doador";
import { HistoricoDoacoes } from "@/pages/home-doador/components-home-doador/historico";

export function HomeDoador() {
  const [previsao, setPrevisao] = useState<ProximaDoacao | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregarPrevisao() {
      try {
        const dados = await buscarProximaDoacao();
        setPrevisao(dados);
      } catch {
        setErro("Não foi possível carregar sua próxima doação.");
      } finally {
        setCarregando(false);
      }
    }

    carregarPrevisao();
  }, []);

  return (
    <main className="px-4.5 py-8 md:px-20 md:pb-20">
      <h1 className="mb-6 text-h2 text-neutro-600">Olá, doador!</h1>

      {carregando ? (
        <p className="text-lead">Carregando sua próxima doação...</p>
      ) : erro ? (
        <p>{erro}</p>
      ) : previsao ? (
        <CardProximaDoacao previsao={previsao} />
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <HistoricoDoacoes />

        <div className="flex flex-col gap-6">
          <AcessoRapido />
          <OrientacoesDoacao />
        </div>
      </div>
    </main>
  );
}
