import type { Respostas } from "@/pages/avaliacao/formulario-avaliacao";
import { http } from "@/infra/http";

export interface RespostaConclusaoAvaliacao {
  preTriagemId: string;
}

export function concluirAvaliacao(respostas: Respostas): Promise<RespostaConclusaoAvaliacao> {
  return http<RespostaConclusaoAvaliacao>({
    route: "/avaliacao-inicial/concluir",
    config: {
      method: "POST",
      body: JSON.stringify(respostas),
    },
  });
}
