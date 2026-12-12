import { useState } from "react";
import { chave, nomeMes } from "@/utils/datas";

const DIAS_SEMANA = ["SEG", "TER", "QUA", "QUI", "SEX"];

interface CalendarioProps {
  diaEscolhido: string | null;
  aoSelecionarDia: (dia: string) => void;
  diasSemVaga?: string[];
}

export function Calendario({ diaEscolhido, aoSelecionarDia, diasSemVaga = [] }: CalendarioProps) {
  const hoje = new Date();

  const [ano, setAno] = useState(hoje.getFullYear());
  const [mes, setMes] = useState(hoje.getMonth());

  const noMesAtual = ano === hoje.getFullYear() && mes === hoje.getMonth();

  function mudarMes(delta: number) {
    const novaData = new Date(ano, mes + delta, 1);

    setAno(novaData.getFullYear());
    setMes(novaData.getMonth());
  }

  const totalDias = new Date(ano, mes + 1, 0).getDate();

  const diasUteis: number[] = [];

  for (let dia = 1; dia <= totalDias; dia++) {
    const diaSemana = new Date(ano, mes, dia).getDay();

    if (diaSemana >= 1 && diaSemana <= 5) {
      diasUteis.push(dia);
    }
  }

  const primeiroDia = diasUteis[0];
  const vazios = new Date(ano, mes, primeiroDia).getDay() - 1;

  function diaDisponivel(dia: number) {
    const data = new Date(ano, mes, dia);
    const hojeSemHorario = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

    const passado = data < hojeSemHorario;
    const semVaga = diasSemVaga.includes(chave(ano, mes, dia));

    return !passado && !semVaga;
  }

  return (
    <section className="w-full max-w-159.5 rounded-xl bg-white p-8">
      <header className="mb-4 flex items-center justify-between">
        <h3 className="text-h3 font-bold">{nomeMes(ano, mes)}</h3>

        <div className="flex gap-3 text-xl text-azul-escuro">
          <button
            type="button"
            aria-label="Mês anterior"
            disabled={noMesAtual}
            onClick={() => mudarMes(-1)}
            className="disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>

          <button type="button" aria-label="Próximo mês" onClick={() => mudarMes(1)}>
            →
          </button>
        </div>
      </header>

      <div className="grid grid-cols-5 gap-y-2 text-center">
        {DIAS_SEMANA.map((dia) => (
          <span key={dia} className="mb-1 text-base font-semibold">
            {dia}
          </span>
        ))}

        {Array.from({ length: vazios }).map((_, index) => (
          <span key={`vazio-${index}`} />
        ))}

        {diasUteis.map((dia) => {
          const data = chave(ano, mes, dia);
          const selecionado = diaEscolhido === data;
          const disponivel = diaDisponivel(dia);

          return (
            <button
              key={dia}
              type="button"
              disabled={!disponivel}
              aria-pressed={selecionado}
              onClick={() => aoSelecionarDia(data)}
              className={[
                "mx-auto flex items-center justify-center rounded-sm px-[43.73px] py-3.5 text-sm",
                selecionado ? "bg-azul-escuro text-white" : "",
                !disponivel ? "cursor-not-allowed text-gray-400 line-through" : "hover:bg-gray-100",
              ].join(" ")}
            >
              {dia}
            </button>
          );
        })}
      </div>

      <p className="mt-4 border-t border-azul-claro pt-3 text-medium text-gray-500">
        Datas riscadas não têm atendimento ou já estão sem vagas.
      </p>
    </section>
  );
}
