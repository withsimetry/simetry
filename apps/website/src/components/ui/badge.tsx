import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex h-7 w-fit max-w-full shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-3 text-[13px] font-medium whitespace-nowrap transition-[background-color,color,scale] duration-300 ease-[var(--ease-roll)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:outline-solid has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&>svg]:pointer-events-none [&>svg]:size-3.5!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/85",
        rose: "bg-accent-soft/70 text-accent-deep [a]:hover:bg-accent-soft",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/70",
        glass:
          "bg-surface-glass text-foreground shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%)] backdrop-blur-[8px]",
        dark: "bg-surface-dark text-foreground-on-dark",
        destructive:
          "bg-destructive/10 text-destructive [a]:hover:bg-destructive/15",
        outline: "border-input text-foreground [a]:hover:bg-muted",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

/** A small live dot for badges ("Online", "New"), with a soft ping. */
function BadgeDot({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-dot"
      aria-hidden="true"
      className={cn(
        "relative size-1.5 shrink-0 rounded-full bg-current before:absolute before:inset-0 before:animate-ping before:rounded-full before:bg-current motion-reduce:before:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export { Badge, BadgeDot, badgeVariants };
