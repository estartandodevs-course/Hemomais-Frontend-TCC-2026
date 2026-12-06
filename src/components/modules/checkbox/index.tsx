interface OpcaoCheckbox {
  label: string;
  valor: string;
  descricao?: string;
  exclusiva?: boolean;
}

interface CheckboxGroupProps {
  titulo: string;
  nomeCampo: string;
  opcoes: OpcaoCheckbox[];
  valoresSelecionados: string[];
  aoSelecionar: (valores: string[]) => void;
}

export function CheckboxGroup({
  nomeCampo,
  opcoes,
  valoresSelecionados,
  aoSelecionar,
}: CheckboxGroupProps) {
  function alternarOpcao(valor: string) {
    const opcaoSelecionada = opcoes.find((opcao) => opcao.valor === valor);

    if (opcaoSelecionada?.exclusiva) {
      aoSelecionar(valoresSelecionados.includes(valor) ? [] : [valor]);
      return;
    }

    const outrasOpcoes = valoresSelecionados.filter(
      (item) => !opcoes.find((opcao) => opcao.valor === item)?.exclusiva,
    );

    if (outrasOpcoes.includes(valor)) {
      aoSelecionar(outrasOpcoes.filter((item) => item !== valor));
    } else {
      aoSelecionar([...outrasOpcoes, valor]);
    }
  }

  return (
    <fieldset className="flex w-full flex-col gap-3">
      <div className="grid w-full grid-cols-2 gap-2">
        {opcoes.map((opcao) => (
          <label
            key={opcao.valor}
            className="flex h-12 w-full cursor-pointer items-center gap-3 rounded-md border-2 border-azul-claro bg-white px-4 hover:border-azul-escuro"
          >
            <input
              type="checkbox"
              name={nomeCampo}
              value={opcao.valor}
              checked={valoresSelecionados.includes(opcao.valor)}
              onChange={() => alternarOpcao(opcao.valor)}
              className="accent-azul size-5 shrink-0 checked:border-azul-escuro checked:bg-azul-escuro focus-visible:ring-azul-escuro focus-visible:ring-offset-2 focus-visible:outline-none *:focus-visible:ring-2"
            />

            <span className="flex flex-col">
              <span className="text-body text-gray-700">{opcao.label}</span>

              {opcao.descricao && (
                <span className="text-medium text-gray-500">{opcao.descricao}</span>
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
