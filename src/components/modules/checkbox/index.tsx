import { Icon } from "@iconify/react";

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

  // MUDOU: lista com descrição (etapa 4) = cartões de 56px em 2 colunas;
  // lista sem descrição (etapa 2) = cartão de 48px com largura total
  const comDescricao = opcoes.some((opcao) => opcao.descricao);

  return (
    <fieldset className="flex w-full flex-col gap-3">
      {/* MUDOU: 1 coluna no celular e 2 no desktop; 12px entre colunas e 8px entre linhas */}
      <div
        className={`grid w-full grid-cols-1 gap-x-3 gap-y-2 ${comDescricao ? "md:grid-cols-2" : ""}`}
      >
        {opcoes.map((opcao) => (
          <label
            key={opcao.valor}
            // MUDOU: border-2 virou border, rounded-md virou rounded-lg e altura de 56px (ou 48px)
            className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border border-azul-claro bg-white px-4 py-1.5 hover:border-azul-escuro ${comDescricao ? "min-h-14" : "min-h-12"}`}
          >
            {/* MUDOU: checkbox próprio, com cantos arredondados e cor ao marcar */}
            <span className="relative flex size-5 shrink-0 items-center justify-center">
              <input
                type="checkbox"
                name={nomeCampo}
                value={opcao.valor}
                checked={valoresSelecionados.includes(opcao.valor)}
                onChange={() => alternarOpcao(opcao.valor)}
                className="peer size-5 cursor-pointer appearance-none rounded-sm border-2 border-neutro-600 bg-white checked:border-azul-escuro checked:bg-azul-escuro focus-visible:ring-2 focus-visible:ring-azul-escuro focus-visible:ring-offset-2 focus-visible:outline-none"
              />

              <Icon
                icon="lucide:check"
                className="pointer-events-none absolute hidden size-5 text-white peer-checked:block"
              />
            </span>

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
