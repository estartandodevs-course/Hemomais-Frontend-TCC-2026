import { useState } from "react";
import { Outlet } from "react-router";

export type Respostas = {
  jaDoouSangue: boolean | null;
  dataUltimaDoacao: string | null;
  naoLembraDataUltimaDoacao: boolean;
  sexoInformado: number | null;
  situacoesSelecionadasIds: number[];
  respostaDiagnostico: number | null;
};

export function FormularioAvaliacao() {
  const [respostas, setRespostas] = useState<Respostas>({
    jaDoouSangue: null,
    dataUltimaDoacao: null,
    naoLembraDataUltimaDoacao: false,
    sexoInformado: null,
    situacoesSelecionadasIds: [],
    respostaDiagnostico: null,
  });

  return <Outlet context={{ respostas, setRespostas }} />;
}
