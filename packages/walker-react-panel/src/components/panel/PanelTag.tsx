import { Button } from "@/components/ui/button";
import { usePanel } from "@/hooks";
import { ChevronsDown } from "lucide-react";
import * as motion from "motion/react-client";

export function PanelTag() {
  const { isHidden, setIsHidden } = usePanel();
  return (
    <div className="wk:absolute wk:top-0 wk:left-1/2 wk:-translate-y-full wk:-translate-x-1/2">
      <Button
        variant="ghost"
        size="icon"
        className="wk:rounded-none wk:border-none wk:shadow-lg wk:bg-background"
        onClick={() => {
          setIsHidden(!isHidden);
        }}
      >
        <motion.div
          animate={{ rotate: isHidden ? 180 : 0 }}
          transition={{ duration: 0.1 }}
        >
          <ChevronsDown />
        </motion.div>
      </Button>
    </div>
  );
}
