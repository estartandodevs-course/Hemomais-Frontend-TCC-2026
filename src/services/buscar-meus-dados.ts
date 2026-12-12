const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://tgej7y5vn6.execute-api.us-east-1.amazonaws.com/api";

export interface DadosUsuario {
  usuarioId: number;
  nome: string;
  email: string;
  telefone: string | null;
  sexo: number;
}

export async function buscarMeusDados(): Promise<DadosUsuario> {
  const token = sessionStorage.getItem("token");

  if (!token) {
    throw new Error("Usuário não autenticado.");
  }

  const resposta = await fetch(`${BASE_URL}/Usuarios/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar seus dados.");
  }

  return resposta.json();
}
