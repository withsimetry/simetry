"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import type * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-[rgb(var(--scrim-rgb)/20%)] backdrop-blur-[2px] transition-opacity duration-500 ease-[var(--ease-roll)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: "top" | "right" | "bottom" | "left";
  showCloseButton?: boolean;
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-4 bg-popover text-base text-popover-foreground shadow-[var(--glass-shadow),0_32px_64px_-24px_rgb(var(--shadow-rgb)/35%)] transition-[translate,opacity] duration-[600ms] ease-[var(--ease-roll)] motion-reduce:transition-none data-[side=bottom]:inset-x-3 data-[side=bottom]:bottom-3 data-[side=bottom]:max-h-[85svh] data-[side=bottom]:rounded-[32px] data-[side=bottom]:data-ending-style:translate-y-[110%] data-[side=bottom]:data-starting-style:translate-y-[110%] data-[side=top]:inset-x-3 data-[side=top]:top-3 data-[side=top]:rounded-[32px] data-[side=top]:data-ending-style:-translate-y-[110%] data-[side=top]:data-starting-style:-translate-y-[110%] data-[side=left]:inset-y-3 data-[side=left]:left-3 data-[side=left]:w-[calc(100%-24px)] data-[side=left]:rounded-[32px] data-[side=left]:data-ending-style:-translate-x-[110%] data-[side=left]:data-starting-style:-translate-x-[110%] data-[side=left]:sm:max-w-md data-[side=right]:inset-y-3 data-[side=right]:right-3 data-[side=right]:w-[calc(100%-24px)] data-[side=right]:rounded-[32px] data-[side=right]:data-ending-style:translate-x-[110%] data-[side=right]:data-starting-style:translate-x-[110%] data-[side=right]:sm:max-w-md",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-5 right-5 rounded-full transition-[rotate,scale,background-color] duration-500 hover:rotate-90 [&_svg]:size-4"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-2 p-7 pr-16", className)}
      {...props}
    />
  );
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-3 p-7", className)}
      {...props}
    />
  );
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "text-[26px] leading-[1.12] tracking-[-0.02em] text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn(
        "text-base leading-relaxed text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
