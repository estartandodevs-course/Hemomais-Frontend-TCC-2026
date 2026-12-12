const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://tgej7y5vn6.execute-api.us-east-1.amazonaws.com/api";

interface HttpParams {
  route: string;
  config?: RequestInit;
  autenticado?: boolean;
}

export async function http<T>({ route, config = {}, autenticado = false }: HttpParams): Promise<T> {
  const headers = new Headers(config.headers);

  headers.set("Content-Type", "application/json");

  if (autenticado) {
    const token = sessionStorage.getItem("token");

    if (!token) {
      throw new Error("Usuário não autenticado.");
    }

    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${BASE_URL}${route}`, {
    ...config,
    headers,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
