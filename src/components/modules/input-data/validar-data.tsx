export function validarData(data: string) {
  const [dia, mes, ano] = data.split("/").map(Number);

  const dataInformada = new Date(ano, mes - 1, dia);

  return (
    data.length === 10 &&
    dataInformada.getDate() === dia &&
    dataInformada.getMonth() === mes - 1 &&
    dataInformada.getFullYear() === ano
  );
}
