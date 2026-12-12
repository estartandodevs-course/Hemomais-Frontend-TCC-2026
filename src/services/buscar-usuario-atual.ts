import { http } from "@/infra/http";

export interface Usuario {
  usuarioId: number;
  nome: string;
  email: string;
  telefone: string | null;
  sexo: string | null;
}

export function buscarUsuarioAtual() {
  return http<Usuario>({
    route: "/Usuarios/me",
    autenticado: true,
  });
}
