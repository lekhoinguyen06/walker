import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { usePanel } from "@/hooks";

type PanelPopupProps = {
  tabs: { [key in "default"]: React.ReactNode };
  className?: string;
};

export function PanelPopup({ tabs, className }: PanelPopupProps) {
  const { tab: selectedTab } = usePanel();
  return (
    <motion.div
      initial={{ marginBottom: -6 }}
      animate={{
        marginBottom: selectedTab ? 0 : -6,
      }}
      transition={{ duration: 0.2 }}
      className="wk:overflow-hidden"
    >
      <AnimatePresence>
        {selectedTab && (
          <motion.div
            className={cn("wk:w-full wk:flex wk:items-center", className)}
            key={selectedTab}
            initial={{ y: -32, height: 0, opacity: 0 }}
            animate={{
              y: 0,
              height: "auto",
              opacity: 1,
            }}
            exit={{ y: -32, height: 0, opacity: 0 }}
            transition={{ duration: 0.2, type: "keyframes" }}
          >
            {tabs[selectedTab]}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
