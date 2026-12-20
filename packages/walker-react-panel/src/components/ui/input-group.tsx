"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "wk:group/input-group wk:relative wk:flex wk:h-8 wk:w-full wk:min-w-0 wk:items-center wk:rounded-lg wk:border wk:border-input wk:transition-colors wk:outline-none wk:in-data-[slot=combobox-content]:focus-within:border-inherit wk:in-data-[slot=combobox-content]:focus-within:ring-0 wk:has-disabled:bg-input/50 wk:has-disabled:opacity-50 wk:has-[[data-slot=input-group-control]:focus-visible]:border-ring wk:has-[[data-slot=input-group-control]:focus-visible]:ring-3 wk:has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 wk:has-[[data-slot][aria-invalid=true]]:border-destructive wk:has-[[data-slot][aria-invalid=true]]:ring-3 wk:has-[[data-slot][aria-invalid=true]]:ring-destructive/20 wk:has-[>[data-align=block-end]]:h-auto wk:has-[>[data-align=block-end]]:flex-col wk:has-[>[data-align=block-start]]:h-auto wk:has-[>[data-align=block-start]]:flex-col wk:has-[>textarea]:h-auto wk:dark:bg-input/30 wk:dark:has-disabled:bg-input/80 wk:dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 wk:has-[>[data-align=block-end]]:[&>input]:pt-3 wk:has-[>[data-align=block-start]]:[&>input]:pb-3 wk:has-[>[data-align=inline-end]]:[&>input]:pr-1.5 wk:has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "wk:flex wk:h-auto wk:cursor-text wk:items-center wk:justify-center wk:gap-2 wk:py-1.5 wk:text-sm wk:font-medium wk:text-muted-foreground wk:select-none wk:group-data-[disabled=true]/input-group:opacity-50 wk:[&>kbd]:rounded-[calc(var(--radius)-5px)] wk:[&>svg:not([class*='wk:size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "wk:order-first wk:pl-2 wk:has-[>button]:ml-[-0.3rem] wk:has-[>kbd]:ml-[-0.15rem]",
        "inline-end":
          "wk:order-last wk:pr-2 wk:has-[>button]:mr-[-0.3rem] wk:has-[>kbd]:mr-[-0.15rem]",
        "block-start":
          "wk:order-first wk:w-full wk:justify-start wk:px-2.5 wk:pt-2 wk:group-has-[>input]/input-group:pt-2 wk:[&[class~='wk:border-b']]:pb-2",
        "block-end":
          "wk:order-last wk:w-full wk:justify-start wk:px-2.5 wk:pb-2 wk:group-has-[>input]/input-group:pb-2 wk:[&[class~='wk:border-t']]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return;
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      }}
      {...props}
    />
  );
}

const inputGroupButtonVariants = cva(
  "wk:flex wk:items-center wk:gap-2 wk:text-sm wk:shadow-none",
  {
    variants: {
      size: {
        xs: "wk:h-6 wk:gap-1 wk:rounded-[calc(var(--radius)-3px)] wk:px-1.5 wk:[&>svg:not([class*='wk:size-'])]:size-3.5",
        sm: "",
        "icon-xs":
          "wk:size-6 wk:rounded-[calc(var(--radius)-3px)] wk:p-0 wk:has-[>svg]:p-0",
        "icon-sm": "wk:size-8 wk:p-0 wk:has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  },
);

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "type"> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset";
  }) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "wk:flex wk:items-center wk:gap-2 wk:text-sm wk:text-muted-foreground wk:[&_svg]:pointer-events-none wk:[&_svg:not([class*='wk:size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "wk:flex-1 wk:rounded-none wk:border-0 wk:bg-transparent wk:shadow-none wk:ring-0 wk:focus-visible:ring-0 wk:disabled:bg-transparent wk:aria-invalid:ring-0 wk:dark:bg-transparent wk:dark:disabled:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "wk:flex-1 wk:resize-none wk:rounded-none wk:border-0 wk:bg-transparent wk:py-2 wk:shadow-none wk:ring-0 wk:focus-visible:ring-0 wk:disabled:bg-transparent wk:aria-invalid:ring-0 wk:dark:bg-transparent wk:dark:disabled:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
};
