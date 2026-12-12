import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center gap-2 border border-transparent bg-clip-padding font-medium whitespace-nowrap select-none transition-[scale,background-color,box-shadow,color,border-color] duration-[250ms] ease-[var(--ease-roll)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus focus-visible:outline-solid active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-500 [&_svg]:ease-[var(--ease-roll)] [&_svg:not([class*='size-'])]:size-[1.125em] hover:[&_svg[data-icon=inline-end]]:translate-x-1 hover:[&_svg[data-icon=inline-start]]:-translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[inset_0_0_0_1px_rgb(var(--surface-rgb)/10%),var(--dark-shadow)] hover:bg-[color-mix(in_oklab,var(--color-primary),white_8%)]",
        secondary:
          "bg-surface-glass text-foreground shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%),var(--glass-shadow)] backdrop-blur-[8px] hover:bg-surface aria-expanded:bg-surface",
        outline:
          "border-input bg-transparent text-foreground hover:border-[rgb(var(--scrim-rgb)/28%)] hover:bg-surface aria-expanded:bg-surface",
        ghost: "text-foreground hover:bg-muted aria-expanded:bg-muted",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/15 focus-visible:outline-destructive",
        link: "text-primary underline-offset-4 hover:underline active:not-aria-[haspopup]:scale-100",
      },
      size: {
        default: "min-h-13 rounded-2xl px-8 text-base",
        xs: "min-h-8 rounded-[10px] px-3 text-sm",
        sm: "min-h-10 rounded-xl px-5 text-[15px]",
        lg: "min-h-15 rounded-[20px] px-10 text-lg",
        icon: "size-13 rounded-2xl",
        "icon-xs": "size-8 rounded-[10px]",
        "icon-sm": "size-10 rounded-xl",
        "icon-lg": "size-15 rounded-[20px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
