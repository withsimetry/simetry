"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-5 shrink-0 items-center justify-center rounded-[7px] border border-input bg-surface text-primary-foreground shadow-[inset_0_1px_2px_rgb(var(--shadow-rgb)/6%)] transition-[scale,background-color,border-color,box-shadow] duration-300 ease-[var(--ease-spring)] outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 hover:border-[rgb(var(--scrim-rgb)/32%)] focus-visible:ring-4 focus-visible:ring-ring/20 active:scale-[0.85] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/12 data-checked:border-primary data-checked:bg-primary data-checked:shadow-[inset_0_0_0_1px_rgb(var(--surface-rgb)/12%)]",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center [&>svg]:size-3.5 [&_path]:animate-check-draw [&_path]:[stroke-dasharray:24] motion-reduce:[&_path]:animate-none"
      >
        <CheckIcon strokeWidth={3.25} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
