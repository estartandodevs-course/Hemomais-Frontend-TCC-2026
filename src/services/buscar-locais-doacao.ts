const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://tgej7y5vn6.execute-api.us-east-1.amazonaws.com/api";

export interface LocalDoacao {
  id: string;
  nome: string;
  endereco: string;
  horariosFuncionamento: {
    diaSemana: number;
    horaAbertura: string;
    horaFechamento: string;
    capacidadePorHorario: number;
    fechado: boolean;
  }[];
}

export async function buscarLocaisDoacao(): Promise<LocalDoacao[]> {
  const resposta = await fetch(`${BASE_URL}/locais-doacao`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar os locais de doação.");
  }

  return resposta.json();
}
