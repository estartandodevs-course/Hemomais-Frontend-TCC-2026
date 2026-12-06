import { http } from "../infra/http";

interface CadastroUsuario {
  nome: string;
  email: string;
  telefone: string;
  sexo: string;
  senha: string;
  confirmarSenha: string;
}

export async function buscarUsuarios(): Promise<CadastroUsuario[]> {
  return http<CadastroUsuario[]>({
    route: "/cadastro",
    config: {
      method: "POST",
    },
  });
}
