const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://tgej7y5vn6.execute-api.us-east-1.amazonaws.com/api";

export async function buscarHorariosDisponiveis(
  localDoacaoId: number | string,
  data: string,
): Promise<string[]> {
  const token = sessionStorage.getItem("token");

  if (!token) {
    throw new Error("Usuário não autenticado.");
  }

  const parametros = new URLSearchParams({
    localDoacaoId: String(localDoacaoId),
    data,
  });

  const resposta = await fetch(`${BASE_URL}/agendamentos/horarios-disponiveis?${parametros}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar os horários disponíveis.");
  }

  return resposta.json();
}
