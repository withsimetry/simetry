import type * as React from "react";
import { fieldSurface } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldSurface,
        "flex field-sizing-content min-h-28 w-full resize-none px-4 py-3 leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
