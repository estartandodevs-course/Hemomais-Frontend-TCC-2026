import { Link } from "react-router";
import { Icon } from "@iconify/react";

interface ProgressBarProps {
  etapaAtual: number;
  totalEtapas: number;
  linkVoltar: string;
}

export function ProgressBar({ etapaAtual, totalEtapas, linkVoltar }: ProgressBarProps) {
  const progresso = (etapaAtual / totalEtapas) * 100;

  return (
    <div className="w-full px-[81.5px] pt-10">
      <Link to={linkVoltar} className="flex justify-start gap-2 pb-8 text-button">
        <Icon icon="akar-icons:arrow-left" className="size-4" />
        Voltar
      </Link>

      <div className="mb-2 text-label">
        Etapa {etapaAtual} de {totalEtapas}
      </div>

      <div
        className="h-1 w-full overflow-hidden rounded-full bg-azul-claro"
        role="progressbar"
        aria-valuenow={etapaAtual}
        aria-valuemin={1}
        aria-valuemax={totalEtapas}
      >
        <div className="h-full rounded-full bg-vermelho" style={{ width: `${progresso}%` }} />
      </div>
    </div>
  );
}
