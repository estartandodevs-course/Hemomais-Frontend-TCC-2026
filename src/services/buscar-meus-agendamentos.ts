import { http } from "@/infra/http";

export interface Agendamento {
  id: string;
  localId: string;
  doadorId: string;
  dataAgendamento: string;
  status: string;
  dataCriacao: string;
}

export function buscarMeusAgendamentos() {
  return http<Agendamento[]>({
    route: "/agendamentos/meus",
    autenticado: true,
  });
}
