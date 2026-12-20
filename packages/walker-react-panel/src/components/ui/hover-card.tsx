import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";

import { cn } from "@/lib/utils";

function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />;
}

function HoverCardTrigger({ ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  );
}

function HoverCardContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 4,
  ...props
}: PreviewCardPrimitive.Popup.Props &
  Pick<
    PreviewCardPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <PreviewCardPrimitive.Portal data-slot="hover-card-portal">
      <PreviewCardPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="wk:isolate wk:z-50"
      >
        <PreviewCardPrimitive.Popup
          data-slot="hover-card-content"
          className={cn(
            "wk:z-50 wk:w-64 wk:origin-(--transform-origin) wk:rounded-lg wk:bg-popover wk:p-2.5 wk:text-sm wk:text-popover-foreground wk:shadow-md wk:ring-1 wk:ring-foreground/10 wk:outline-hidden wk:duration-100 wk:data-[side=bottom]:slide-in-from-top-2 wk:data-[side=inline-end]:slide-in-from-left-2 wk:data-[side=inline-start]:slide-in-from-right-2 wk:data-[side=left]:slide-in-from-right-2 wk:data-[side=right]:slide-in-from-left-2 wk:data-[side=top]:slide-in-from-bottom-2 wk:data-open:animate-in wk:data-open:fade-in-0 wk:data-open:zoom-in-95 wk:data-closed:animate-out wk:data-closed:fade-out-0 wk:data-closed:zoom-out-95",
            className,
          )}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
