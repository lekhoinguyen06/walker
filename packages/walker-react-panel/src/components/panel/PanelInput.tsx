import { Textarea } from "@/components/ui/textarea";
import { usePanel } from "@/hooks";
import { cn } from "@/lib/utils";
import { useUser, useWalk } from "walker-react";

type PanelInputProps = {
  className?: string;
};

export function PanelInput({ className }: PanelInputProps) {
  const { context, setContext } = usePanel();
  const { mutate } = useWalk();
  const { user, setUserPrompt } = useUser();

  return (
    <Textarea
      id="walk-input"
      placeholder="Let's take a walk"
      className={cn(
        "wk:w-full min-h-none wk:min-h-8 wk:h-fit wk:rounded-[16px] wk:bg-background wk:text-foreground wk:border-none",
        className,
      )}
      value={user.prompt}
      onChange={(e) => {
        setUserPrompt(e.target.value);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Enter") return;

        if (e.shiftKey) {
          return;
        }

        e.preventDefault();
        mutate(context);
      }}
    />
  );
}
