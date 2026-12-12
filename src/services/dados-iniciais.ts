import { http } from "@/infra/http";

export interface DadosIniciais {
  jaDoouSangue: boolean | null;
  dataUltimaDoacao: string | null;
  sexoInformado: number | null;
}

export function buscarDadosIniciais() {
  return http<DadosIniciais>({
    route: "/avaliacao-inicial/dados-iniciais",
    autenticado: true,
  });
}
