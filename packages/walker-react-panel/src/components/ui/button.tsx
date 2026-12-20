import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "wk:group/button wk:inline-flex wk:shrink-0 wk:items-center wk:justify-center wk:rounded-lg wk:border wk:border-transparent wk:bg-clip-padding wk:text-sm wk:font-medium wk:whitespace-nowrap wk:transition-all wk:outline-none wk:select-none wk:focus-visible:border-ring wk:focus-visible:ring-3 wk:focus-visible:ring-ring/50 wk:active:not-aria-[haspopup]:translate-y-px wk:disabled:pointer-events-none wk:disabled:opacity-50 wk:aria-invalid:border-destructive wk:aria-invalid:ring-3 wk:aria-invalid:ring-destructive/20 wk:dark:aria-invalid:border-destructive/50 wk:dark:aria-invalid:ring-destructive/40 wk:[&_svg]:pointer-events-none wk:[&_svg]:shrink-0 wk:[&_svg:not([class*='wk:size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "wk:bg-primary wk:text-primary-foreground wk:hover:bg-primary/80",
        outline:
          "wk:border-border wk:bg-background wk:hover:bg-muted wk:hover:text-foreground wk:aria-expanded:bg-muted wk:aria-expanded:text-foreground wk:dark:border-input wk:dark:bg-input/30 wk:dark:hover:bg-input/50",
        secondary:
          "wk:bg-secondary wk:text-secondary-foreground wk:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] wk:aria-expanded:bg-secondary wk:aria-expanded:text-secondary-foreground",
        ghost:
          "wk:hover:bg-muted wk:hover:text-foreground wk:aria-expanded:bg-muted wk:aria-expanded:text-foreground wk:dark:hover:bg-muted/50",
        destructive:
          "wk:bg-destructive/10 wk:text-destructive wk:hover:bg-destructive/20 wk:focus-visible:border-destructive/40 wk:focus-visible:ring-destructive/20 wk:dark:bg-destructive/20 wk:dark:hover:bg-destructive/30 wk:dark:focus-visible:ring-destructive/40",
        link: "wk:text-primary wk:underline-offset-4 wk:hover:underline",
      },
      size: {
        default:
          "wk:h-8 wk:gap-1.5 wk:px-2.5 wk:has-data-[icon=inline-end]:pr-2 wk:has-data-[icon=inline-start]:pl-2",
        xs: "wk:h-6 wk:gap-1 wk:rounded-[min(var(--radius-md),10px)] wk:px-2 wk:text-xs wk:in-data-[slot=button-group]:rounded-lg wk:has-data-[icon=inline-end]:pr-1.5 wk:has-data-[icon=inline-start]:pl-1.5 wk:[&_svg:not([class*='wk:size-'])]:size-3",
        sm: "wk:h-7 wk:gap-1 wk:rounded-[min(var(--radius-md),12px)] wk:px-2.5 wk:text-[0.8rem] wk:in-data-[slot=button-group]:rounded-lg wk:has-data-[icon=inline-end]:pr-1.5 wk:has-data-[icon=inline-start]:pl-1.5 wk:[&_svg:not([class*='wk:size-'])]:size-3.5",
        lg: "wk:h-9 wk:gap-1.5 wk:px-2.5 wk:has-data-[icon=inline-end]:pr-2 wk:has-data-[icon=inline-start]:pl-2",
        icon: "wk:size-8",
        "icon-xs":
          "wk:size-6 wk:rounded-[min(var(--radius-md),10px)] wk:in-data-[slot=button-group]:rounded-lg wk:[&_svg:not([class*='wk:size-'])]:size-3",
        "icon-sm":
          "wk:size-7 wk:rounded-[min(var(--radius-md),12px)] wk:in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "wk:size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
