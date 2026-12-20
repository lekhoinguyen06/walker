import { Button } from "@/components/ui/button";
import { Menu, Pause } from "lucide-react";
import { PanelSuggest } from "./PanelSuggest";
import { cva } from "class-variance-authority";
import { usePanel, usePanelHotkeys } from "@/hooks";
import { Mouse, useWalk } from "walker-react";
import { cn } from "@/lib/utils";

export const panelContentVariants = cva(
  "relative flex flex-col w-full p-2 gap-2 rounded-[22px] shadow-lg",
  {
    variants: {
      style: {
        primary: "bg-white text-primary-foreground",
        secondary: "bg-white text-secondary-foreground",
        glass: "bg-background/80 text-foreground backdrop-blur-md",
      },
    },
    defaultVariants: {
      style: "primary",
    },
  },
);

type PanelContentProps = {
  className?: string;
  children?: React.ReactNode;
};

export function PanelContent({ className, children }: PanelContentProps) {
  const { style, tab, setTab, context } = usePanel();
  const { isMenuHold } = usePanelHotkeys();
  const { mutate, loading } = useWalk();

  return (
    <div className={cn(panelContentVariants({ style, className }))}>
      {children}
      <div className="w-full flex gap-2 items-center">
        <Button
          variant="ghost"
          size="icon-lg"
          className={cn("rounded-full text-black", isMenuHold && "bg-accent")}
          onClick={() => (tab ? setTab(null) : setTab("default"))}
        >
          <Menu />
        </Button>
        <PanelSuggest />
        <Button
          variant="ghost"
          size="icon-lg"
          className={"rounded-full relative"}
          onClick={() => mutate(context)}
        >
          <div
            className={cn(
              !loading ? "hidden" : "flex",
              "absolute inset-0 m-auto size-6 aspect-square rounded-full items-center justify-center",
            )}
          >
            <Pause />
          </div>
          <Mouse>
            <div
              className={cn(
                "relative size-6 aspect-square flex items-center justify-center rounded-full text-black",
                loading && "bg-red-500 text-white",
              )}
            >
              <div className="font-brand text-lg">W</div>
            </div>
          </Mouse>
        </Button>
      </div>
    </div>
  );
}
