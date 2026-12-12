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
  carregando?: boolean;
}

export function HorariosDisponiveis({
  diaEscolhido,
  horarioEscolhido,
  horarios,
  aoSelecionarHorario,
  carregando = false,
}: HorariosDisponiveisProps) {
  const diaFormatado = diaEscolhido
    ? nomeDiaCompleto(
        Number(diaEscolhido.slice(0, 4)),
        Number(diaEscolhido.slice(5, 7)) - 1,
        Number(diaEscolhido.slice(8, 10)),
      )
    : null;

  return (
    <section className="rounded-lg bg-white p-8">
      <h3 className="text-h3">Horários disponíveis</h3>

      {diaFormatado && <p className="mt-3 text-button text-neutro-600">{diaFormatado}</p>}

      {carregando ? (
        <p className="text-lead text-neutro-600">Buscando horários disponíveis...</p>
      ) : !diaEscolhido ? (
        <p className="text-neutro-500 mt-3.75 text-medium">
          Selecione uma data para ver os horários disponíveis.
        </p>
      ) : horarios.length === 0 ? (
        <p className="text-neutro-500 mt-6 text-sm">Não há horários disponíveis para esta data.</p>
      ) : (
        <div className="mt-4 grid max-h-[275.6px] grid-cols-3 gap-3">
          {horarios.map(({ hora, lotado }) => {
            const selecionado = horarioEscolhido === hora;

            return (
              <button
                key={hora}
                type="button"
                disabled={lotado}
                aria-pressed={selecionado}
                onClick={() => aoSelecionarHorario(hora)}
                className={[
                  "rounded border-2 border-dotted border-azul-claro px-2 py-3 text-lead",
                  lotado ? "cursor-not-allowed bg-azul-suave text-gray-500 line-through" : "",
                  selecionado ? "border-azul-escuro bg-azul-escuro text-white" : "",
                ].join(" ")}
              >
                {hora}
              </button>
            );
          })}
        </div>
      )}

      {diaEscolhido && !carregando && horarios.length > 0 && (
        <p className="mt-4 text-lead text-gray-500">Selecione um horário para continuar.</p>
      )}
    </section>
  );
}
