import { nomeDiaCompleto } from "@/utils/datas";

interface Horario {
  hora: string;
  lotado: boolean;
}

interface HorariosDisponiveisProps {
  diaEscolhido: string | null;
  horarioEscolhido: string | null;
  horarios: Horario[];
  aoSelecionarHorario: (horario: string) => void;
}

export function HorariosDisponiveis({
  diaEscolhido,
  horarioEscolhido,
  horarios,
  aoSelecionarHorario,
}: HorariosDisponiveisProps) {
  const diaFormatado = diaEscolhido
    ? nomeDiaCompleto(
        Number(diaEscolhido.slice(0, 4)),
        Number(diaEscolhido.slice(5, 7)) - 1,
        Number(diaEscolhido.slice(8, 10)),
      )
    : null;

  return (
    <section className="rounded-lg border border-azul-claro bg-white p-8">
      <h2 className="text-lg font-bold">Horários disponíveis</h2>

      {diaFormatado && <p className="mt-1 text-sm font-semibold">{diaFormatado}</p>}

      <div className="mt-4 grid max-h-[275.6px] grid-cols-3 gap-3">
        {horarios.map(({ hora, lotado }) => {
          const semDia = !diaEscolhido;
          const desabilitado = semDia || lotado;
          const selecionado = horarioEscolhido === hora;

          return (
            <button
              key={hora}
              type="button"
              disabled={desabilitado}
              aria-pressed={selecionado}
              onClick={() => aoSelecionarHorario(hora)}
              className={[
                "rounded border px-2 py-3 text-sm",
                semDia ? "border-dashed border-gray-300 text-gray-400" : "",
                lotado && !semDia
                  ? "cursor-not-allowed bg-gray-300 text-gray-500 line-through"
                  : "",
                selecionado ? "border-azul-escuro bg-azul-escuro text-white" : "",
              ].join(" ")}
            >
              {semDia ? "—" : hora}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-gray-500">
        {diaEscolhido
          ? "Selecione um horário para continuar."
          : "Selecione uma data para ver os horários disponíveis."}
      </p>
    </section>
  );
}
