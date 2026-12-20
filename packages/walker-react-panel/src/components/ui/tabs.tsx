import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "wk:group/tabs wk:flex wk:gap-2 wk:data-horizontal:flex-col",
        className,
      )}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "wk:group/tabs-list wk:inline-flex wk:w-fit wk:items-center wk:justify-center wk:rounded-lg wk:p-[3px] wk:text-muted-foreground wk:group-data-horizontal/tabs:h-8 wk:group-data-vertical/tabs:h-fit wk:group-data-vertical/tabs:flex-col wk:data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "wk:bg-muted",
        line: "wk:gap-1 wk:bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function TabsList({
  className,
  variant = "default",
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "wk:relative wk:inline-flex wk:h-[calc(100%-1px)] wk:flex-1 wk:items-center wk:justify-center wk:gap-1.5 wk:rounded-md wk:border wk:border-transparent wk:px-1.5 wk:py-0.5 wk:text-sm wk:font-medium wk:whitespace-nowrap wk:text-foreground/60 wk:transition-all wk:group-data-vertical/tabs:w-full wk:group-data-vertical/tabs:justify-start wk:hover:text-foreground wk:focus-visible:border-ring wk:focus-visible:ring-[3px] wk:focus-visible:ring-ring/50 wk:focus-visible:outline-1 wk:focus-visible:outline-ring wk:disabled:pointer-events-none wk:disabled:opacity-50 wk:has-data-[icon=inline-end]:pr-1 wk:has-data-[icon=inline-start]:pl-1 wk:aria-disabled:pointer-events-none wk:aria-disabled:opacity-50 wk:dark:text-muted-foreground wk:dark:hover:text-foreground wk:group-data-[variant=default]/tabs-list:data-active:shadow-sm wk:group-data-[variant=line]/tabs-list:data-active:shadow-none wk:[&_svg]:pointer-events-none wk:[&_svg]:shrink-0 wk:[&_svg:not([class*='wk:size-'])]:size-4",
        "wk:group-data-[variant=line]/tabs-list:bg-transparent wk:group-data-[variant=line]/tabs-list:data-active:bg-transparent wk:dark:group-data-[variant=line]/tabs-list:data-active:border-transparent wk:dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "wk:data-active:bg-background wk:data-active:text-foreground wk:dark:data-active:border-input wk:dark:data-active:bg-input/30 wk:dark:data-active:text-foreground",
        "wk:after:absolute wk:after:bg-foreground wk:after:opacity-0 wk:after:transition-opacity wk:group-data-horizontal/tabs:after:inset-x-0 wk:group-data-horizontal/tabs:after:bottom-[-5px] wk:group-data-horizontal/tabs:after:h-0.5 wk:group-data-vertical/tabs:after:inset-y-0 wk:group-data-vertical/tabs:after:-right-1 wk:group-data-vertical/tabs:after:w-0.5 wk:group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("wk:flex-1 wk:text-sm wk:outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
