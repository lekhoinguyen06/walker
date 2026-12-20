import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import { cn } from "@/lib/utils";

function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  );
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="wk:isolate wk:z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "wk:z-50 wk:inline-flex wk:w-fit wk:max-w-xs wk:origin-(--transform-origin) wk:items-center wk:gap-1.5 wk:rounded-md wk:bg-foreground wk:px-3 wk:py-1.5 wk:text-xs wk:text-background wk:has-data-[slot=kbd]:pr-1.5 wk:data-[side=bottom]:slide-in-from-top-2 wk:data-[side=inline-end]:slide-in-from-left-2 wk:data-[side=inline-start]:slide-in-from-right-2 wk:data-[side=left]:slide-in-from-right-2 wk:data-[side=right]:slide-in-from-left-2 wk:data-[side=top]:slide-in-from-bottom-2 wk:**:data-[slot=kbd]:relative wk:**:data-[slot=kbd]:isolate wk:**:data-[slot=kbd]:z-50 wk:**:data-[slot=kbd]:rounded-sm wk:data-[state=delayed-open]:animate-in wk:data-[state=delayed-open]:fade-in-0 wk:data-[state=delayed-open]:zoom-in-95 wk:data-open:animate-in wk:data-open:fade-in-0 wk:data-open:zoom-in-95 wk:data-closed:animate-out wk:data-closed:fade-out-0 wk:data-closed:zoom-out-95",
            className,
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="wk:z-50 wk:size-2.5 wk:translate-y-[calc(-50%-2px)] wk:rotate-45 wk:rounded-[2px] wk:bg-foreground wk:fill-foreground wk:data-[side=bottom]:top-1 wk:data-[side=inline-end]:top-1/2! wk:data-[side=inline-end]:-left-1 wk:data-[side=inline-end]:-translate-y-1/2 wk:data-[side=inline-start]:top-1/2! wk:data-[side=inline-start]:-right-1 wk:data-[side=inline-start]:-translate-y-1/2 wk:data-[side=left]:top-1/2! wk:data-[side=left]:-right-1 wk:data-[side=left]:-translate-y-1/2 wk:data-[side=right]:top-1/2! wk:data-[side=right]:-left-1 wk:data-[side=right]:-translate-y-1/2 wk:data-[side=top]:-bottom-2.5" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
