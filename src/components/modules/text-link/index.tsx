import { Link } from "react-router";
import { Icon } from "@iconify/react";

interface TextLinkProps {
  destino: string;
}

export function TextLink({ destino }: TextLinkProps) {
  return (
    <Link className="flex justify-start gap-2 text-button" to={destino}>
      <Icon icon="akar-icons:arrow-left" className="size-4" />
      Voltar
    </Link>
  );
}
