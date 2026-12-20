import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "wk:h-8 wk:w-full wk:min-w-0 wk:rounded-lg wk:border wk:border-input wk:bg-transparent wk:px-2.5 wk:py-1 wk:text-base wk:transition-colors wk:outline-none wk:file:inline-flex wk:file:h-6 wk:file:border-0 wk:file:bg-transparent wk:file:text-sm wk:file:font-medium wk:file:text-foreground wk:placeholder:text-muted-foreground wk:focus-visible:border-ring wk:focus-visible:ring-3 wk:focus-visible:ring-ring/50 wk:disabled:pointer-events-none wk:disabled:cursor-not-allowed wk:disabled:bg-input/50 wk:disabled:opacity-50 wk:aria-invalid:border-destructive wk:aria-invalid:ring-3 wk:aria-invalid:ring-destructive/20 wk:md:text-sm wk:dark:bg-input/30 wk:dark:disabled:bg-input/80 wk:dark:aria-invalid:border-destructive/50 wk:dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
