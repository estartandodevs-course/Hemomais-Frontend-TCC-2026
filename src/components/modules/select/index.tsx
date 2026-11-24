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

export function Select({ className = "", helperText = "" }: SelectProps) {
  const navigateToPage = useNavigate();

  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-azul-escuro">
          <Icon icon="lucide:search" className="size-5" />
        </div>

        <SelectLocal
          onValueChange={(selectedLocalRoute) => {
            if (selectedLocalRoute) {
              navigateToPage(selectedLocalRoute);
            }
          }}
        >
          <SelectTrigger className="border-azul-acinzentadobg-transparent h-auto w-full rounded-xl border py-3.5 pr-4 pl-11 text-azul-escuro shadow-none data-popup-open:border-azul-escuro">
            <SelectValue placeholder="Escolha o local" />
          </SelectTrigger>

          <SelectContent align="start" className="rounded-lg border-azul-acinzentado bg-white px-4">
            <SelectItem className="2s hover:bg-azul-claro" value="/hemocentros/1">
              Porto Alegre - Santa Casa
            </SelectItem>

            <SelectItem className="2s hover:bg-azul-claro" value="/hemocentros/2">
              Porto Alegre - Hospital de Clínicas
            </SelectItem>

            <SelectItem className="2s hover:bg-azul-claro" value="/hemocentros/3">
              Porto Alegre - Pulsa RS - Moinhos de Vento
            </SelectItem>
          </SelectContent>
        </SelectLocal>
      </div>

      {helperText && <p className="mt-1 text-medium">{helperText}</p>}
    </div>
  );
}
