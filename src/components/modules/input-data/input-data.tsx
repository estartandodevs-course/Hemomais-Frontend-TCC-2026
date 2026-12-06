import { Icon } from "@iconify/react";

interface InputDataProps {
  titulo: string;
  valor: string;
  aoAlterar: (valor: string) => void;
  desabilitado?: boolean;
}

function formatarData(valor: string) {
  const numeros = valor.replace(/\D/g, "").slice(0, 8);

  if (numeros.length <= 2) {
    return numeros;
  }

  if (numeros.length <= 4) {
    return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
  }

  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

export function InputData({ titulo, valor, aoAlterar, desabilitado = false }: InputDataProps) {
  return (
    <div className="flex flex-col">
      <label className="mb-3 text-button">{titulo}</label>

      <div className="flex items-center rounded-lg border-2 border-azul-claro bg-neutro-0 px-3">
        <input
          type="text"
          placeholder="DD/MM/AAAA"
          value={valor}
          onChange={(evento) => aoAlterar(formatarData(evento.target.value))}
          disabled={desabilitado}
          className="w-full border-azul-acinzentado bg-transparent py-3 text-body outline-none"
        />

        <Icon icon="lucide:calendar-days" className="size-6 shrink-0 text-preto" />
      </div>
    </div>
  );
}
