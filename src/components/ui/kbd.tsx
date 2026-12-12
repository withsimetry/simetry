import { cn } from "@/lib/utils";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-6 w-fit min-w-6 items-center justify-center gap-1 rounded-[7px] bg-surface px-1.5 font-sans text-xs font-medium text-foreground-secondary shadow-[inset_0_-2px_0_rgb(var(--scrim-rgb)/12%),0_0_0_1px_rgb(var(--scrim-rgb)/12%)] select-none in-data-[slot=tooltip-content]:bg-surface [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
