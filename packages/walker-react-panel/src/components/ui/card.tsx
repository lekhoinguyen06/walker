import * as React from "react";

import { cn } from "@/lib/utils";

function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "wk:group/card wk:flex wk:flex-col wk:gap-(--card-spacing) wk:overflow-hidden wk:rounded-xl wk:bg-card wk:py-(--card-spacing) wk:text-sm wk:text-card-foreground wk:ring-1 wk:ring-foreground/10 wk:[--card-spacing:--spacing(4)] wk:has-data-[slot=card-footer]:pb-0 wk:has-[>img:first-child]:pt-0 wk:data-[size=sm]:[--card-spacing:--spacing(3)] wk:data-[size=sm]:has-data-[slot=card-footer]:pb-0 wk:*:[img:first-child]:rounded-t-xl wk:*:[img:last-child]:rounded-b-xl",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "wk:group/card-header wk:@container/card-header wk:grid wk:auto-rows-min wk:items-start wk:gap-1 wk:rounded-t-xl wk:px-(--card-spacing) wk:has-data-[slot=card-action]:grid-cols-[1fr_auto] wk:has-data-[slot=card-description]:grid-rows-[auto_auto] wk:[&[class~='wk:border-b']]:pb-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "wk:text-base wk:leading-snug wk:font-medium wk:group-data-[size=sm]/card:text-sm",
        className,
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("wk:text-sm wk:text-muted-foreground", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "wk:col-start-2 wk:row-span-2 wk:row-start-1 wk:self-start wk:justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("wk:px-(--card-spacing)", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "wk:flex wk:items-center wk:rounded-b-xl wk:border-t wk:bg-muted/50 wk:p-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
