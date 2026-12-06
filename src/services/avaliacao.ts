import type { Respostas } from "@/pages/avaliacao/formulario-avaliacao";

import { http } from "@/infra/http";

export function concluirAvaliacao(respostas: Respostas) {
  return http({
    route: "/avaliacao-inicial/concluir",
    config: {
      method: "POST",
      body: JSON.stringify(respostas),
    },
  });
}
