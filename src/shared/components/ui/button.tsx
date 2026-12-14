import type { ComponentProps } from "react";

import { cn } from "@/shared/utils/cn";

const buttonVariants = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground",

  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",

  outline: "border bg-card text-foreground hover:bg-muted",

  ghost: "text-foreground hover:bg-muted",

  destructive:
    "bg-destructive text-destructive-foreground hover:bg-destructive/90",

  "destructive-outline":
    "border border-destructive/30 text-destructive hover:bg-destructive/5",
};

const buttonSizes = {
  sm: "h-9 px-3 text-xs",

  md: "h-11 px-4 text-sm",

  lg: "h-12 px-5 text-sm",

  icon: "size-10 p-0",
};

type ButtonVariant = keyof typeof buttonVariants;

type ButtonSize = keyof typeof buttonSizes;

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
