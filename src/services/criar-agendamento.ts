import { http } from "@/infra/http";

interface DadosAgendamento {
  localId: string;
  dataAgendamento: string;
}

export interface AgendamentoCriado {
  id: string;
  localId: string;
  doadorId: string;
  dataAgendamento: string;
  status: string;
  dataCriacao: string;
}

export function criarAgendamento(dados: DadosAgendamento) {
  return http<AgendamentoCriado>({
    route: "/agendamentos",
    config: {
      method: "POST",
      body: JSON.stringify(dados),
    },
    autenticado: true,
  });
}
