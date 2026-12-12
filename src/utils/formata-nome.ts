export function formatarNome(nome: string) {
  return nome
    .trim()
    .toLowerCase()
    .replace(/\b\p{L}/gu, (letra) => letra.toUpperCase());
}
