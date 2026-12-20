import * as React from "react";
import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowDownIcon } from "lucide-react";

function MessageScrollerProvider(
  props: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>,
) {
  return <MessageScrollerPrimitive.Provider {...props} />;
}

function MessageScroller({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Root>) {
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      className={cn(
        "wk:group/message-scroller wk:relative wk:flex wk:size-full wk:min-h-0 wk:flex-col wk:overflow-hidden",
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerViewport({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Viewport>) {
  return (
    <MessageScrollerPrimitive.Viewport
      data-slot="message-scroller-viewport"
      className={cn(
        "wk:size-full wk:min-h-0 wk:min-w-0 wk:scroll-fade-b wk:scrollbar-thin wk:scrollbar-gutter-stable wk:overflow-y-auto wk:overscroll-contain wk:contain-content wk:data-autoscrolling:scrollbar-thumb-transparent wk:data-autoscrolling:scrollbar-track-transparent",
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerContent({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Content>) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      className={cn(
        "wk:flex wk:h-max wk:min-h-full wk:flex-col wk:gap-6",
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Item>) {
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      scrollAnchor={scrollAnchor}
      className={cn(
        "wk:min-w-0 wk:shrink-0 wk:[contain-intrinsic-size:auto_10rem] wk:[content-visibility:auto]",
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerButton({
  direction = "end",
  className,
  children,
  render,
  variant = "secondary",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Button> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <MessageScrollerPrimitive.Button
      data-slot="message-scroller-button"
      data-direction={direction}
      data-variant={variant}
      data-size={size}
      direction={direction}
      className={cn(
        "wk:absolute wk:inset-s-1/2 wk:-translate-x-1/2 wk:border-border wk:bg-background wk:text-foreground wk:transition-[translate,scale,opacity] wk:duration-200 wk:hover:bg-muted wk:hover:text-foreground wk:data-[active=false]:pointer-events-none wk:data-[active=false]:scale-95 wk:data-[active=false]:opacity-0 wk:data-[active=false]:duration-400 wk:data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] wk:data-[active=true]:translate-y-0 wk:data-[active=true]:scale-100 wk:data-[active=true]:opacity-100 wk:data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] wk:data-[direction=end]:bottom-4 wk:data-[direction=end]:data-[active=false]:translate-y-full wk:data-[direction=start]:top-4 wk:data-[direction=start]:data-[active=false]:-translate-y-full wk:rtl:translate-x-1/2 wk:data-[direction=start]:[&_svg]:rotate-180",
        className,
      )}
      render={render ?? <Button variant={variant} size={size} />}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDownIcon />
          <span className="wk:sr-only">
            {direction === "end" ? "Scroll to end" : "Scroll to start"}
          </span>
        </>
      )}
    </MessageScrollerPrimitive.Button>
  );
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
};
