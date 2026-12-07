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
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4 text-azul-escuro">
          <Icon icon="lucide:search" className="size-5" />
        </div>

        <SelectLocal
          onValueChange={(selectedLocalRoute) => {
            if (selectedLocalRoute) {
              navigateToPage(selectedLocalRoute);
            }
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Escolha o local" />
          </SelectTrigger>

          <SelectContent align="start">
            <SelectItem value="/detalhes-local">Porto Alegre - Santa Casa</SelectItem>

            <SelectItem value="/hemocentros/2">Porto Alegre - Hospital de Clínicas</SelectItem>

            <SelectItem value="/hemocentros/3">
              Porto Alegre - Pulsa RS - Moinhos de Vento
            </SelectItem>
          </SelectContent>
        </SelectLocal>
      </div>

      {helperText && <p className="mt-1 text-sm text-azul-escuro">{helperText}</p>}
    </div>
  );
}
