import { http } from "@/infra/http";

export type DadosLogin = {
  email: string;
  senha: string;
};

export interface RespostaLogin {
  mensagem: string;
  token: string;
}

export function loginUsuario(dados: DadosLogin) {
  return http<RespostaLogin>({
    route: "/Auth/login",
    config: {
      method: "POST",
      body: JSON.stringify(dados),
    },
  });
}
