import { http } from "@/infra/http";

export type DadosCadastro = {
  nome: string;
  email: string;
  senha: string;
  confirmarSenha: string;
  telefone?: string;
  sexo: number;
  preTriagemId: string;
};

export function cadastrarUsuario(dados: DadosCadastro) {
  return http({
    route: "/Auth/register",
    config: {
      method: "POST",
      body: JSON.stringify(dados),
    },
  });
}
