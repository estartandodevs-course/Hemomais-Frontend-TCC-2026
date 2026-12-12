import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router";

import {
  Select as SelectLocal,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SelectProps {
  className?: string;
  helperText?: string;
}

interface Local {
  id: string;
  nome: string;
  endereco: string;
}

const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://tgej7y5vn6.execute-api.us-east-1.amazonaws.com/api";

export function Select({ className = "", helperText = "" }: SelectProps) {
  const navigate = useNavigate();
  const [santaCasa, setSantaCasa] = useState<Local | null>(null);

  useEffect(() => {
    async function buscarSantaCasa() {
      try {
        const resposta = await fetch(`${BASE_URL}/locais-doacao`);

        if (!resposta.ok) {
          throw new Error("Erro ao buscar locais de doação.");
        }

        const locais: Local[] = await resposta.json();

        const localEncontrado = locais.find((local) => local.nome.includes("Santa Casa"));

        if (localEncontrado) {
          setSantaCasa(localEncontrado);
        }
      } catch (erro) {
        console.error("Erro ao carregar Santa Casa no Select:", erro);
      }
    }

    buscarSantaCasa();
  }, []);

  function selecionarLocal(valor: string | null) {
    if (!valor) return;

    if (valor === "santa-casa") {
      if (!santaCasa?.id) {
        console.error("ID da Santa Casa não encontrado.");
        return;
      }

      navigate("/detalhes-local", {
        state: {
          local: santaCasa,
        },
      });

      return;
    }

    if (valor === "clinicas") {
      navigate("/hemocentros/2");
      return;
    }

    if (valor === "pulsa") {
      navigate("/hemocentros/3");
    }
  }
  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4 text-azul-escuro">
          <Icon icon="lucide:search" className="size-5" />
        </div>

        <SelectLocal onValueChange={selecionarLocal}>
          <SelectTrigger>
            <SelectValue placeholder="Escolha o local" />
          </SelectTrigger>

          <SelectContent align="start">
            <SelectItem value="santa-casa">Porto Alegre - Santa Casa</SelectItem>

            <SelectItem value="clinicas">Porto Alegre - Hospital de Clínicas</SelectItem>

            <SelectItem value="pulsa">Porto Alegre - Pulsa RS - Moinhos de Vento</SelectItem>
          </SelectContent>
        </SelectLocal>
      </div>

      {helperText && <p className="mt-1 text-sm text-azul-escuro">{helperText}</p>}
    </div>
  );
}
