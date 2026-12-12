import type { ReactNode } from "react";
import { Link } from "react-router";
import { Icon } from "@iconify/react";

interface EtapasAvaliacaoProps {
  children: ReactNode;
  etapaAtual: number;
  totalEtapas: number;
  linkVoltar: string;
}

export function EtapasAvaliacao({
  children,
  etapaAtual,
  totalEtapas,
  linkVoltar,
}: EtapasAvaliacaoProps) {
  const porcentagemProgresso = (etapaAtual / totalEtapas) * 100;

  return (
    <main className="w-full">
      {/* Cabeçalho da avaliação */}
      <div className="w-full px-4.5 pt-10 md:px-20">
        {/* Link para voltar */}
        <Link to={linkVoltar} className="flex items-center justify-start gap-2 pb-8 text-button">
          <Icon icon="akar-icons:arrow-left" className="size-4" />
          Voltar
        </Link>

        {/* Identificação da etapa */}
        <p className="mb-2 text-label">
          Etapa {etapaAtual} de {totalEtapas}
        </p>

        {/* Barra de progresso */}
        <div
          className="h-1 w-full overflow-hidden rounded-full bg-azul-claro"
          role="progressbar"
          aria-label="Progresso da avaliação"
          aria-valuenow={porcentagemProgresso}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuetext={`Etapa ${etapaAtual} de ${totalEtapas}`}
        >
          <div
            className="h-full rounded-full bg-vermelho transition-all duration-300"
            style={{ width: `${porcentagemProgresso}%` }}
          />
        </div>
      </div>

      {/* Conteúdo da etapa */}
      <div className="px-5 pt-16 pb-[131.51px] md:px-20">{children}</div>
    </main>
  );
}
