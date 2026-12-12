import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { buscarDadosIniciais } from "@/services/dados-iniciais";

export type Respostas = {
  jaDoouSangue: boolean | null;
  dataUltimaDoacao: string | null;
  naoLembraDataUltimaDoacao: boolean;
  sexoInformado: number | null;
  situacoesSelecionadasIds: number[];
  respostaDiagnostico: number | null;
};

export type LocalEscolhido = {
  id?: number;
  nome: string;
  endereco: string;
  img?: string;
};

export function FormularioAvaliacao() {
  const location = useLocation();

  const [local] = useState<LocalEscolhido | null>(location.state?.local ?? null);

  const [respostas, setRespostas] = useState<Respostas>({
    jaDoouSangue: null,
    dataUltimaDoacao: null,
    naoLembraDataUltimaDoacao: false,
    sexoInformado: null,
    situacoesSelecionadasIds: [],
    respostaDiagnostico: null,
  });

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) return;

    async function carregarDadosIniciais() {
      try {
        const dados = await buscarDadosIniciais();

        setRespostas((respostasAtuais) => ({
          ...respostasAtuais,
          jaDoouSangue: dados.jaDoouSangue,
          dataUltimaDoacao: dados.dataUltimaDoacao,
          sexoInformado: dados.sexoInformado,
        }));
      } catch (erro) {
        console.error("Erro ao buscar dados iniciais:", erro);
      }
    }

    carregarDadosIniciais();
  }, []);

  return <Outlet context={{ respostas, setRespostas, local }} />;
}
