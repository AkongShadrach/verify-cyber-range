
import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "danger";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-cyan-500 text-slate-950 hover:bg-cyan-400 border border-cyan-400/20",
  secondary:
    "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700",
  outline:
    "bg-transparent text-slate-200 hover:bg-white/5 border border-slate-700",
  danger:
    "bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20",
};

export default function Button({
  children,
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex min-h-11 items-center justify-center gap-2
        rounded-xl px-5 py-2.5
        text-sm font-semibold
        transition-all duration-200
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-cyan-400 focus-visible:ring-offset-2
        focus-visible:ring-offset-slate-950
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}

      {children}
    </button>
  );
}
