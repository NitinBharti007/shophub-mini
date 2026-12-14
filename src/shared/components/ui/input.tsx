import type { ComponentProps } from "react";

import { cn } from "@/shared/utils/cn";

type InputProps = ComponentProps<"input">;

export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        "h-11 w-full min-w-0 rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground transition-colors",

        "placeholder:text-muted-foreground",

        "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20",

        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",

        "disabled:cursor-not-allowed disabled:opacity-50",

        className,
      )}
      {...props}
    />
  );
}
