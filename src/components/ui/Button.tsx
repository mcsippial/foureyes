import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "soft" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-accent-blue to-accent-violet text-white shadow-glow hover:brightness-110 active:scale-[0.98]",
  secondary:
    "bg-white/10 text-white hover:bg-white/15 active:scale-[0.98] border border-white/10",
  ghost: "text-slate-300 hover:bg-white/5 active:scale-[0.98]",
  soft: "bg-accent-teal/15 text-accent-teal hover:bg-accent-teal/25 active:scale-[0.98]",
  danger:
    "bg-score-attention/15 text-score-attention hover:bg-score-attention/25 active:scale-[0.98]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm rounded-xl",
  md: "h-12 px-5 text-[15px] rounded-2xl",
  lg: "h-14 px-6 text-base rounded-2xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", full, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none select-none",
        variants[variant],
        sizes[size],
        full && "w-full",
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";
