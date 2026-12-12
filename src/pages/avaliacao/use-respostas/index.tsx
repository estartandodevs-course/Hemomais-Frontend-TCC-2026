import { useOutletContext } from "react-router";
import type { LocalEscolhido, Respostas } from "@/pages/avaliacao/formulario-avaliacao";

type Contexto = {
  respostas: Respostas;
  setRespostas: (r: Respostas) => void;
  local: LocalEscolhido | null;
};

// Cada etapa usa isso para ler e gravar as respostas (e ler o local escolhido)
export function useRespostas() {
  return useOutletContext<Contexto>();
}
