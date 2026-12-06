import { useOutletContext } from "react-router";
import type { Respostas } from "@/pages/avaliacao/formulario-avaliacao";

type Contexto = {
  respostas: Respostas;
  setRespostas: (r: Respostas) => void;
};

// Cada etapa usa isso para ler e gravar as respostas
export function useRespostas() {
  return useOutletContext<Contexto>();
}
