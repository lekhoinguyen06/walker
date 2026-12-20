import { Button } from "@/components/ui/button";
import { Menu, Pause } from "lucide-react";
import { PanelSuggest } from "./PanelSuggest";
import { cva } from "class-variance-authority";
import { usePanel, usePanelHotkeys } from "@/hooks";
import { Mouse, useWalk } from "walker-react";
import { cn } from "@/lib/utils";

export const panelContentVariants = cva(
  "wk:relative wk:flex wk:flex-col wk:w-full wk:p-2 wk:gap-2 wk:rounded-[22px] wk:shadow-lg",
  {
    variants: {
      style: {
        primary: "wk:bg-white wk:text-primary-foreground",
        secondary: "wk:bg-white wk:text-secondary-foreground",
        glass: "wk:bg-background/80 wk:text-foreground wk:backdrop-blur-md",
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
      <div className="wk:w-full wk:flex wk:gap-2 wk:items-center">
        <Button
          variant="ghost"
          size="icon-lg"
          className={cn(
            "wk:rounded-full wk:text-black",
            isMenuHold && "wk:bg-accent",
          )}
          onClick={() => (tab ? setTab(null) : setTab("default"))}
        >
          <Menu />
        </Button>
        <PanelSuggest />
        <Button
          variant="ghost"
          size="icon-lg"
          className={"wk:rounded-full wk:relative"}
          onClick={() => mutate(context)}
        >
          <div
            className={cn(
              !loading ? "wk:hidden" : "wk:flex",
              "wk:absolute wk:inset-0 wk:m-auto wk:size-6 wk:aspect-square wk:rounded-full wk:items-center wk:justify-center",
            )}
          >
            <Pause />
          </div>
          <Mouse>
            <div
              className={cn(
                "wk:relative wk:size-6 wk:aspect-square wk:flex wk:items-center wk:justify-center wk:rounded-full wk:text-black",
                loading && "wk:bg-red-500 wk:text-white",
              )}
            >
              <div className="font-brand wk:text-lg">W</div>
            </div>
          </Mouse>
        </Button>
      </div>
    </div>
  );
}
