interface OpcaoRadio {
  label: string;
  valor: string;
}

interface RadioGroupProps {
  titulo?: string;
  nomeCampo: string;
  opcoes: OpcaoRadio[];
  valorSelecionado: string | null;
  aoSelecionar: (valor: string) => void;
  erro?: boolean;
  desabilitado?: boolean;
  direcao?: "vertical" | "horizontal";
}

const coresEstado = {
  padrao: "border-azul-acinzentado bg-neutro-0",
  selecionado: "border-azul-escuro bg-neutro-0",
  foco: "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-azul-escuro has-[:focus-visible]:ring-offset-2",
  erro: "border-error bg-neutro-0",
  desabilitado: "border-neutro-400 bg-neutro-300 text-neutro-600",
};

export function RadioGroup({
  titulo,
  nomeCampo,
  opcoes,
  valorSelecionado,
  aoSelecionar,
  erro = false,
  desabilitado = false,
  direcao = "vertical",
}: RadioGroupProps) {
  return (
    <fieldset className="w-full" disabled={desabilitado}>
      {titulo && <legend className="mb-3 text-button text-azul-escuro">{titulo}</legend>}

      <div
        className={`flex gap-2 ${direcao === "horizontal" ? "flex-row flex-wrap gap-6" : "flex-col"}`}
      >
        {opcoes.map((opcao, indice) => {
          const selecionada = valorSelecionado === opcao.valor;

          let classeEstado = coresEstado.padrao;

          if (desabilitado) {
            classeEstado = coresEstado.desabilitado;
          } else if (erro) {
            classeEstado = coresEstado.erro;
          } else if (selecionada) {
            classeEstado = coresEstado.selecionado;
          }

          return (
            <label
              key={`${nomeCampo}-${indice}`}

              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 transition-colors hover:border-azul-escuro ${
                direcao === "horizontal" ? "w-auto max-w-none" : "w-full max-w-101.25"
              } ${classeEstado} ${!desabilitado ? coresEstado.foco : ""}`}
            >
              <input
                type="radio"
                name={nomeCampo}
                value={opcao.valor}
                checked={selecionada}
                onChange={() => aoSelecionar(opcao.valor)}
                className="size-5 shrink-0 appearance-none rounded-full border border-azul-acinzentado bg-neutro-0 checked:border-azul-escuro checked:bg-azul-escuro checked:ring-4 checked:ring-neutro-0 checked:ring-inset focus-visible:ring-2 focus-visible:ring-azul-escuro focus-visible:ring-offset-2 focus-visible:outline-none"
              />

              <span className="text-body">{opcao.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
