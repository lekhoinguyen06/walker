import * as React from "react";
import { cn } from "cn";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "wk:flex wk:field-sizing-content wk:min-h-16 wk:w-full wk:rounded-lg wk:border wk:border-input wk:bg-transparent wk:px-2.5 wk:py-2 wk:text-base wk:transition-colors wk:outline-none wk:placeholder:text-muted-foreground wk:focus-visible:border-ring wk:focus-visible:ring-3 wk:focus-visible:ring-ring/50 wk:disabled:cursor-not-allowed wk:disabled:bg-input/50 wk:disabled:opacity-50 wk:aria-invalid:border-destructive wk:aria-invalid:ring-3 wk:aria-invalid:ring-destructive/20 wk:md:text-sm wk:dark:bg-input/30 wk:dark:disabled:bg-input/80 wk:dark:aria-invalid:border-destructive/50 wk:dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
