import { Link } from "react-router";
import { Icon } from "@iconify/react";

interface CardActionsProps {
  title: string;
  description: string;
  linkText: string;
  href: string;
  variant?: "default" | "highlight";
}

export function CardActions({
  title,
  description,
  linkText,
  href,
  variant = "default",
}: CardActionsProps) {
  const background = variant === "highlight" ? "bg-azul-claro" : "bg-white";

  return (
    <div className={`rounded-xl p-6 ${background}`}>
      <h2 className="text-h3">{title}</h2>

      <p className="mt-3">{description}</p>

      <Link to={href} className="mt-4 inline-flex items-center gap-1 text-link-small underline">
        {linkText}
        <Icon icon="akar-icons:arrow-right" className="size-4" />
      </Link>
    </div>
  );
}
