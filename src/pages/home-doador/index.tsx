import { useEffect, useState } from "react";
import { formatarNome } from "@/utils/formata-nome";
import { CardProximaDoacao } from "@/components/features/card-proxima-doacao";
import { buscarProximaDoacao, type ProximaDoacao } from "@/services/buscar-proxima-doacao";

import { buscarUsuarioAtual, type Usuario } from "@/services/buscar-usuario-atual";

import { AcessoRapido } from "@/pages/home-doador/components-home-doador/acesso-rapido";
import { OrientacoesDoacao } from "@/pages/home-doador/components-home-doador/orientacao-doador";
import { HistoricoDoacoes } from "@/pages/home-doador/components-home-doador/historico";

export function HomeDoador() {
  const [previsao, setPrevisao] = useState<ProximaDoacao | null>(null);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregarDados() {
      try {
        const [dadosPrevisao, dadosUsuario] = await Promise.all([
          buscarProximaDoacao(),
          buscarUsuarioAtual(),
        ]);

        setPrevisao(dadosPrevisao);
        setUsuario(dadosUsuario);
      } catch (error) {
        console.error("Erro ao carregar dados do doador:", error);
        setErro("Não foi possível carregar seus dados.");
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  const primeiroNome = usuario?.nome ? formatarNome(usuario.nome).split(/\s+/)[0] : "doador";

  return (
    <main className="px-4.5 py-8 md:px-20 md:pb-20">
      <h2 className="mb-6 text-h2 text-azul-acinzentado">Olá, {primeiroNome}!</h2>

      {carregando ? (
        <p className="text-lead">Carregando seus dados...</p>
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
