import { cn } from "@/lib/utils";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "wk:pointer-events-none wk:inline-flex wk:h-5 wk:w-fit wk:min-w-5 wk:items-center wk:justify-center wk:gap-1 wk:rounded-sm wk:bg-muted wk:px-1 wk:font-sans wk:text-xs wk:font-medium wk:text-muted-foreground wk:select-none wk:in-data-[slot=tooltip-content]:bg-background/20 wk:in-data-[slot=tooltip-content]:text-background wk:dark:in-data-[slot=tooltip-content]:bg-background/10 wk:[&_svg:not([class*='wk:size-'])]:size-3",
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
      className={cn("wk:inline-flex wk:items-center wk:gap-1", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
