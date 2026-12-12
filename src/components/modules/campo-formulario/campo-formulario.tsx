import { useState } from "react";
import { Icon } from "@iconify/react";

interface CampoFormularioProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "password";
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  disabled?: boolean;
  obrigatorio?: boolean;
}

export function CampoFormulario({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  helperText,
  error = false,
  disabled = false,
  obrigatorio = false,
}: CampoFormularioProps) {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const campoSenha = type === "password";
  const tipoInput = campoSenha && mostrarSenha ? "text" : type;

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={name} className="font-sans text-base leading-5 font-bold text-azul-escuro">
        {label}

        {obrigatorio && <span className="ml-1 text-red-500">*</span>}
      </label>

      <div
        className={`flex items-center rounded-xl border bg-neutro-0 px-4 transition-colors ${
          error ? "border-red-500" : "border-azul-acinzentado focus-within:border-azul-escuro"
        } ${disabled ? "bg-gray-200" : ""} `}
      >
        <input
          id={name}
          name={name}
          type={tipoInput}
          value={value}
          placeholder={placeholder}
          onChange={(evento) => onChange(evento.target.value)}
          disabled={disabled}
          aria-invalid={error}
          aria-describedby={helperText ? `${name}-helper` : undefined}
          className="w-full bg-transparent py-3 text-body text-preto outline-none placeholder:text-gray-500 disabled:cursor-not-allowed"
        />

        {campoSenha && (
          <button
            type="button"
            onClick={() => setMostrarSenha(!mostrarSenha)}
            disabled={disabled}
            aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
            className="ml-2 shrink-0 text-gray-600"
          >
            <Icon icon={mostrarSenha ? "lucide:eye-off" : "lucide:eye"} className="size-5" />
          </button>
        )}
      </div>

      {helperText && (
        <div
          id={`${name}-helper`}
          className={`flex items-center gap-1 text-sm ${error ? "text-red-500" : "text-gray-600"}`}
        >
          <Icon
            icon={error ? "lucide:circle-x" : "lucide:circle-check"}
            className="size-4 shrink-0"
          />
          <span>{helperText}</span>
        </div>
      )}
    </div>
  );
}
