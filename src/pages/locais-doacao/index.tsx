import { useEffect, useState } from "react";
import { useLocation } from "react-router";

import { TextLink } from "@/components/modules/text-link";
import { CardLocal } from "@/components/features/cards-local";
import { buscarLocaisDoacao, type LocalDoacao } from "@/services/buscar-locais-doacao";

export function LocaisDoacao() {
  const location = useLocation();

  const [locais, setLocais] = useState<LocalDoacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const avaliacaoConcluida = location.state?.avaliacaoConcluida === true;

  const rotaAgendamento = avaliacaoConcluida ? "/agendamento" : "/introducao-local";

  useEffect(() => {
    async function carregarLocais() {
      try {
        const dados = await buscarLocaisDoacao();

        console.log("LOCAIS RETORNADOS PELA API:", dados);

        setLocais(dados);
      } catch (erro) {
        console.error("Erro ao carregar locais:", erro);
        setErro("Não foi possível carregar o local de doação.");
      } finally {
        setCarregando(false);
      }
    }

    carregarLocais();
  }, []);

  const santaCasa = locais.find((local) => local.nome.includes("Santa Casa"));
  console.log("SANTA CASA SELECIONADA:", santaCasa);
  return (
    <section>
      <div className="px-4 py-9.5 md:px-20 md:pt-10 md:pb-20 md:pl-20">
        <TextLink destino="/" />

        <h1 className="pt-6 pb-8 text-h2 md:pt-10 md:pb-16 md:text-h1">Onde você quer doar?</h1>

        {carregando && <p>Carregando locais de doação...</p>}

        {erro && (
          <p role="alert" className="text-vermelho">
            {erro}
          </p>
        )}

        <div className="grid w-full grid-cols-1 gap-3 md:max-w-7xl md:grid-cols-2 md:gap-3.5">
          {!carregando && santaCasa && (
            <CardLocal
              layout="horizontal"
              id={santaCasa.id}
              img="/img/santa-casa.png"
              nome={santaCasa.nome}
              endereco={santaCasa.endereco}
              horario="Segunda à Sexta das 8h às 17h30"
              rota="/detalhes-local"
              rotaAgendamento={rotaAgendamento}
            />
          )}

          <CardLocal
            layout="horizontal"
            id="2"
            img="/img/pulsa-rs.png"
            nome="Pulsa RS - Unidade Moinhos de Vento"
            endereco="R. Tiradentes, 333 - subsolo - Moinhos de Vento, Porto Alegre - RS"
            horario="Segunda à Sexta das 7h30 às 14h. Sábado 7h30 às 12h"
            rota="/locais/pulsa-rs"
          />

          <CardLocal
            layout="horizontal"
            id="3"
            img="/img/hospital-clinicas.png"
            nome="Banco de Sangue Hospital de Clínicas"
            endereco="R. São Manoel, 543 - Rio Branco, Porto Alegre - RS"
            horario="Segunda à Sexta das 8h às 17h. Sábado 8h às 12h"
            rota="/locais/hospital-clinicas"
          />
        </div>

        {!carregando && !erro && !santaCasa && (
          <p className="mt-4 text-vermelho">
            O local Santa Casa não foi encontrado na lista da API.
          </p>
        )}
      </div>
    </section>
  );
}
