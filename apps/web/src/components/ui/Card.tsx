
import { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
};

const paddingStyles = {
  none: "p-0",
  sm: "p-4",
  md: "p-5",
  lg: "p-7",
};

export default function Card({
  children,
  padding = "md",
  hover = false,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl
        border border-[var(--border)]
        bg-[var(--surface)]
        ${paddingStyles[padding]}
        ${
          hover
            ? "transition-all duration-200 hover:border-cyan-500/30 hover:bg-[var(--surface-hover)]"
            : ""
        }
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
