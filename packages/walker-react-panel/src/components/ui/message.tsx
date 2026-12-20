import * as React from "react";

import { cn } from "@/lib/utils";

function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-group"
      className={cn("wk:flex wk:min-w-0 wk:flex-col wk:gap-2", className)}
      {...props}
    />
  );
}

function Message({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "wk:group/message wk:relative wk:flex wk:w-full wk:min-w-0 wk:gap-2 wk:text-sm wk:data-[align=end]:flex-row-reverse",
        className,
      )}
      {...props}
    />
  );
}

function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(
        "wk:flex wk:w-fit wk:min-w-8 wk:shrink-0 wk:items-center wk:justify-center wk:self-end wk:overflow-hidden wk:rounded-full wk:bg-muted wk:group-has-data-[slot=message-footer]/message:-translate-y-8",
        className,
      )}
      {...props}
    />
  );
}

function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "wk:flex wk:w-full wk:min-w-0 wk:flex-col wk:gap-2.5 wk:wrap-break-word wk:group-data-[align=end]/message:*:data-slot:self-end",
        className,
      )}
      {...props}
    />
  );
}

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-header"
      className={cn(
        "wk:flex wk:max-w-full wk:min-w-0 wk:items-center wk:px-3 wk:text-xs wk:font-medium wk:text-muted-foreground wk:group-has-data-[variant=ghost]/message:px-0",
        className,
      )}
      {...props}
    />
  );
}

function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-footer"
      className={cn(
        "wk:flex wk:max-w-full wk:min-w-0 wk:items-center wk:px-3 wk:text-xs wk:font-medium wk:text-muted-foreground wk:group-has-data-[variant=ghost]/message:px-0 wk:group-data-[align=end]/message:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
};
