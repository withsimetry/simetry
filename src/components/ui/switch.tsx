"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";

/** The thumb stretches while pressed and springs into place, like the
 * landing page's magnetic actions. */
function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default";
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full p-0.5 shadow-[inset_0_1px_3px_rgb(var(--shadow-rgb)/14%)] transition-[background-color,box-shadow] duration-300 ease-[var(--ease-roll)] outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-4 focus-visible:ring-ring/20 aria-invalid:ring-4 aria-invalid:ring-destructive/15 data-[size=default]:h-7 data-[size=default]:w-12 data-[size=sm]:h-5 data-[size=sm]:w-9 data-checked:bg-primary data-unchecked:bg-[rgb(var(--scrim-rgb)/14%)] data-disabled:cursor-not-allowed data-disabled:opacity-50 hover:data-unchecked:bg-[rgb(var(--scrim-rgb)/20%)]",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full bg-surface shadow-[0_2px_4px_rgb(var(--shadow-rgb)/18%),0_0_0_0.5px_rgb(var(--shadow-rgb)/8%)] transition-[translate,width] duration-500 ease-[var(--ease-spring)] group-data-[size=default]/switch:h-6 group-data-[size=default]/switch:w-6 group-data-[size=sm]/switch:h-4 group-data-[size=sm]/switch:w-4 group-active/switch:group-data-[size=default]/switch:w-7 group-active/switch:group-data-[size=sm]/switch:w-5 group-data-[size=default]/switch:data-checked:translate-x-5 group-data-[size=sm]/switch:data-checked:translate-x-4 group-active/switch:group-data-[size=default]/switch:data-checked:translate-x-4 group-active/switch:group-data-[size=sm]/switch:data-checked:translate-x-3"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
