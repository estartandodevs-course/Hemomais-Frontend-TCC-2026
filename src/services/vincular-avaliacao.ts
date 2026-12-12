import { http } from "@/infra/http";

interface DadosVinculacao {
  preTriagemId: string;
}

export function vincularAvaliacao(preTriagemId: string) {
  const dados: DadosVinculacao = { preTriagemId };

  return http<void>({
    route: "/avaliacao-inicial/vincular",
    config: {
      method: "POST",
      body: JSON.stringify(dados),
    },
    autenticado: true,
  });
}
