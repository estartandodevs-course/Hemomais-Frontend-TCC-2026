import { http } from "../infra/http";

interface LoginUsuario {
  email: string;
  senha: string;
}

export async function buscarUsuarios(): Promise<LoginUsuario[]> {
  return http<LoginUsuario[]>({
    route: "/login",
    config: {
      method: "POST",
    },
  });
}
