import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("wk:flex wk:min-w-0 wk:flex-col wk:gap-2", className)}
      {...props}
    />
  );
}

const bubbleVariants = cva(
  "wk:group/bubble wk:relative wk:flex wk:w-fit wk:max-w-[80%] wk:min-w-0 wk:flex-col wk:gap-1 wk:group-data-[align=end]/message:self-end wk:data-[align=end]:self-end wk:data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default:
          "wk:*:data-[slot=bubble-content]:bg-primary wk:*:data-[slot=bubble-content]:text-primary-foreground wk:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80",
        secondary:
          "wk:*:data-[slot=bubble-content]:bg-secondary wk:*:data-[slot=bubble-content]:text-secondary-foreground wk:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        muted:
          "wk:*:data-[slot=bubble-content]:bg-muted wk:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]",
        tinted:
          "wk:*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] wk:*:data-[slot=bubble-content]:text-foreground wk:dark:*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)] wk:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.88_calc(c*0.5)_h)] wk:dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.35_calc(c*0.5)_h)]",
        outline:
          "wk:*:data-[slot=bubble-content]:border-border wk:*:data-[slot=bubble-content]:bg-background wk:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted wk:[&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground wk:dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-input/30",
        ghost:
          "wk:border-none wk:*:data-[slot=bubble-content]:rounded-none wk:*:data-[slot=bubble-content]:bg-transparent wk:*:data-[slot=bubble-content]:p-0 wk:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted wk:[&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground wk:dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted/50",
        destructive:
          "wk:*:data-[slot=bubble-content]:bg-destructive/10 wk:*:data-[slot=bubble-content]:text-destructive wk:dark:*:data-[slot=bubble-content]:bg-destructive/20 wk:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/20 wk:dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end";
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  );
}

function BubbleContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "wk:w-fit wk:max-w-full wk:min-w-0 wk:overflow-hidden wk:rounded-xl wk:border wk:border-transparent wk:px-3 wk:py-2 wk:text-sm wk:leading-relaxed wk:wrap-break-word wk:group-data-[align=end]/bubble:self-end wk:[button]:text-left wk:[button,a]:transition-colors wk:[button,a]:outline-none wk:[button,a]:focus-visible:border-ring wk:[button,a]:focus-visible:ring-3 wk:[button,a]:focus-visible:ring-ring/50",
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "bubble-content",
    },
  });
}

const bubbleReactionsVariants = cva(
  "wk:absolute wk:z-10 wk:flex wk:w-fit wk:shrink-0 wk:items-center wk:justify-center wk:gap-1 wk:rounded-full wk:bg-muted wk:px-1.5 wk:py-0.5 wk:text-sm wk:ring-3 wk:ring-card wk:has-[button]:p-0",
  {
    variants: {
      side: {
        top: "wk:top-0 wk:-translate-y-3/4",
        bottom: "wk:bottom-0 wk:translate-y-3/4",
      },
      align: {
        start: "wk:left-3",
        end: "wk:right-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  },
);

function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end";
  side?: "top" | "bottom";
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  );
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions };
