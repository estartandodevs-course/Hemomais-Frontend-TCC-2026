import './styles.css';

type buttonVariant = 'primary' | 'secondary';

interface ButtonProps {
  children: React.ReactNode;
  variant?: buttonVariant;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  loading = false,
  onClick,
  className = '',
}: ButtonProps) {

  return (
    <button
    type={type}
    className={`button-root ${variant} ${className}`}
    disabled={disabled || loading}
    onClick={onClick}
    aria-busy={loading}
    >
    {loading && (
        <span
          className="button__spinner"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  );
}
