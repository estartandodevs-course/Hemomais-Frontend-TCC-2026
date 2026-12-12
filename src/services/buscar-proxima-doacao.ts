const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://tgej7y5vn6.execute-api.us-east-1.amazonaws.com/api";

export type ProximaDoacao = {
  possuiPrevisao: boolean;
  dataUltimaDoacao: string | null;
  dataProximaDoacao: string | null;
  diasRestantes: number;
  mensagem: string;
};

export async function buscarProximaDoacao(): Promise<ProximaDoacao> {
  const token = sessionStorage.getItem("token");

  const resposta = await fetch(`${BASE_URL}/Usuarios/me/proxima-doacao`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar a próxima doação.");
  }

  return resposta.json();
}
