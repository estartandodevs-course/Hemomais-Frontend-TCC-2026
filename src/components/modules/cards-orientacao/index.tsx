import { Icon } from "@iconify/react";

interface CardOrientacaoProps {
  icone: string;
  titulo: string;
  descricao: string;
  className?: string;
}

export function CardOrientacao({ icone, titulo, descricao, className }: CardOrientacaoProps) {
  return (
    <article className={`flex items-center rounded-xl bg-white p-8 ${className || ""}`}>
      <div className="mr-6 flex h-10 w-10 shrink-0 items-center justify-center gap-3 rounded-full bg-azul-claro">
        <Icon icon={icone} className="text-azul-escuro" width={20} />
      </div>

      <div>
        <h3 className="font-semibold text-azul-escuro">{titulo}</h3>
        <p className="text-sm text-gray-500">{descricao}</p>
      </div>
    </article>
  );
}
