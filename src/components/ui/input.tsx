import { Input as InputPrimitive } from "@base-ui/react/input";
import type * as React from "react";
import { cn } from "@/lib/utils";

/** Shared field chrome for Input, Textarea and the OTP slots. */
const fieldSurface =
  "rounded-2xl border border-input bg-surface text-base text-foreground shadow-[inset_0_1px_2px_rgb(var(--shadow-rgb)/6%)] transition-[border-color,box-shadow,background-color] duration-300 ease-[var(--ease-roll)] outline-none placeholder:text-foreground-muted/80 hover:border-[rgb(var(--scrim-rgb)/28%)] focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/15 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/12";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        fieldSurface,
        "h-12 w-full min-w-0 px-4 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { fieldSurface, Input };
