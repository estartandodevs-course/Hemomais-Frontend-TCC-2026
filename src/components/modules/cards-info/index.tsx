import { Icon } from "@iconify/react";

interface CardsInfoProps {
  icon: string;
  title: string;
  description: string;
}

export function CardsInfo({ icon, title, description }: CardsInfoProps) {
  return (
    <div className="h-full w-full max-w-101.25 rounded-2xl bg-white px-8 pt-8">
      <div className="flex size-12 items-center justify-center rounded-full bg-azul-claro">
        <Icon icon={icon} className="size-6" />
      </div>
      <h4 className="pt-4 text-h4">{title}</h4>
      <p className="pt-3 pb-18 text-body">{description}</p>
    </div>
  );
}
