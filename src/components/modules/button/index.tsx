import { tw } from "@/utils/tw";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}

const baseStyle = tw(
  "inline-flex h-12 min-w-19.75 items-center justify-center gap-2 rounded-xl border px-4",
  "font-body text-button transition duration-200 ease-in-out",
  "enabled:cursor-pointer disabled:cursor-not-allowed",
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azul-escuro",
);

const variantStyle: Record<ButtonVariant, string> = {
  primary: tw(
    "border-transparent bg-btn-primary text-neutro-100",
    "enabled:hover:bg-btn-primary-hover enabled:active:bg-btn-primary-pressed",
    "disabled:bg-btn-primary-disabled disabled:text-btn-primary-disabled-text",
  ),
  secondary: tw(
    "border-btn-secondary-border bg-btn-secondary text-btn-secondary-text",
    "enabled:hover:bg-btn-secondary-hover enabled:active:bg-btn-secondary-pressed",
    "disabled:border-btn-secondary-disabled disabled:bg-btn-secondary-disabled ",
    "disabled:text-btn-secondary-disabled-text",
  ),
};

export function Button({
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  loading = false,
  onClick,
  className = "",
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseStyle} ${variantStyle[variant]} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
    >
      {loading && (
        <span
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  );
}
