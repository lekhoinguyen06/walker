import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "wk:flex wk:w-full wk:min-w-0 wk:flex-1 wk:flex-col wk:items-center wk:justify-center wk:gap-4 wk:rounded-xl wk:border-dashed wk:p-6 wk:text-center wk:text-balance",
        className,
      )}
      {...props}
    />
  );
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        "wk:flex wk:max-w-sm wk:flex-col wk:items-center wk:gap-2",
        className,
      )}
      {...props}
    />
  );
}

const emptyMediaVariants = cva(
  "wk:mb-2 wk:flex wk:shrink-0 wk:items-center wk:justify-center wk:[&_svg]:pointer-events-none wk:[&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "wk:bg-transparent",
        icon: "wk:flex wk:size-8 wk:shrink-0 wk:items-center wk:justify-center wk:rounded-lg wk:bg-muted wk:text-foreground wk:[&_svg:not([class*='wk:size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn("wk:text-sm wk:font-medium wk:tracking-tight", className)}
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "wk:text-sm/relaxed wk:text-muted-foreground wk:[&>a]:underline wk:[&>a]:underline-offset-4 wk:[&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "wk:flex wk:w-full wk:max-w-sm wk:min-w-0 wk:flex-col wk:items-center wk:gap-2.5 wk:text-sm wk:text-balance",
        className,
      )}
      {...props}
    />
  );
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
};
