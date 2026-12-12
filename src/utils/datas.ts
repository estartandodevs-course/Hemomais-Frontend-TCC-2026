export const chave = (ano: number, mes: number, dia: number) =>
  `${ano}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;

export const nomeMes = (ano: number, mes: number) => {
  const nome = new Date(ano, mes, 1).toLocaleDateString("pt-BR", { month: "long" });
  return `${nome[0].toUpperCase()}${nome.slice(1)} ${ano}`;
};

export const nomeDiaCompleto = (ano: number, mes: number, dia: number) => {
  const texto = new Date(ano, mes, dia).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return texto[0].toUpperCase() + texto.slice(1);
};
