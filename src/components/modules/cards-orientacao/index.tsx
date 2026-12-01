import { Icon } from "@iconify/react";

interface CardOrientacaoProps {
  icone: string;
  titulo: string;
  descricao: string;
}

export function CardOrientacao({ icone, titulo, descricao }: CardOrientacaoProps) {
  return (
    <article className="flex items-center gap-3 rounded-xl bg-white p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-azul-claro">
        <Icon icon={icone} className="text-azul-escuro" width={20} />
      </div>

      <div>
        <h3 className="pt-3.25 font-semibold text-azul-escuro">{titulo}</h3>
        <p className="text-sm text-gray-500">{descricao}</p>
      </div>
    </article>
  );
}
