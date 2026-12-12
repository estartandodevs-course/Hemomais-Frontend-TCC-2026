import { useLocation } from "react-router";
import { TextLink } from "@/components/modules/text-link";
import { CardLocal } from "@/components/features/cards-local";

export function LocaisDoacao() {
  const location = useLocation();

  // Verifica se a avaliação já foi concluída.
  const avaliacaoConcluida = location.state?.avaliacaoConcluida === true;

  // Recupera o local selecionado anteriormente, caso exista.

  const rotaAgendamento = avaliacaoConcluida ? "/agendamento" : "/introducao-local";

  return (
    <section>
      <div className="px-4 py-9.5 md:px-20 md:pt-10 md:pb-20 md:pl-20">
        <TextLink destino="/" />

        <h1 className="pt-6 pb-8 text-h2 md:pt-10 md:pb-16 md:text-h1">Onde você quer doar?</h1>

        <div className="grid w-full grid-cols-1 gap-3 md:max-w-7xl md:grid-cols-2 md:gap-3.5">
          <CardLocal
            layout="horizontal"
            id={1}
            img="/img/santa-casa.png"
            nome="Banco de Sangue - Santa Casa de Porto Alegre"
            endereco="Av. Independência, 75 - Centro Histórico, Porto Alegre - RS"
            horario="Segunda à Sexta das 8h às 17h30"
            rota="/detalhes-local"
            rotaAgendamento={rotaAgendamento}
          />

          <CardLocal
            layout="horizontal"
            id={2}
            img="/img/pulsa-rs.png"
            nome="Pulsa RS - Unidade Moinhos de Vento"
            endereco="R. Tiradentes, 333 - subsolo - Moinhos de Vento, Porto Alegre - RS"
            horario="Segunda à Sexta das 7h30 às 14h. Sábado 7h30 às 12h"
            rota="/locais/pulsa-rs"
          />

          <CardLocal
            layout="horizontal"
            id={3}
            img="/img/hospital-clinicas.png"
            nome="Banco de Sangue Hospital de Clínicas"
            endereco="R. São Manoel, 543 - Rio Branco, Porto Alegre - RS"
            horario="Segunda à Sexta das 8h às 17h. Sábado 8h às 12h"
            rota="/locais/hospital-clinicas"
          />
        </div>
      </div>
    </section>
  );
}
