const BASE_URL = import.meta.env.VITE_API_URL ?? 'https://example.com/api'

interface HttpParams {
  route: string
  config?: RequestInit
}

export async function http<T>({ route, config = {} }: HttpParams): Promise<T> {
  const response = await fetch(`${BASE_URL}${route}`, {
    ...config,
    headers: {
      'Content-Type': 'application/json',
      ...config.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`)
  }

  return response.json() as Promise<T>
}
