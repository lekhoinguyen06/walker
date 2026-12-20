import { cva, type VariantProps } from "class-variance-authority";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePanel, usePanelToast } from "@/hooks";

const panelToastVariants = cva(
  "wk:w-full wk:flex wk:flex-col wk:pb-6 wk:-mb-6 wk:rounded-t-[24px]",
  {
    variants: {
      type: {
        walking:
          "wk:bg-gray-50 wk:text-gray-900 wk:dark:bg-gray-950 wk:dark:text-gray-50",
        info: "wk:bg-blue-50 wk:text-blue-900 wk:dark:bg-blue-950 wk:dark:text-blue-50",
        success:
          "wk:bg-green-50 wk:text-green-900 wk:dark:bg-green-950 wk:dark:text-green-50",
        warn: "wk:bg-amber-50 wk:text-amber-900 wk:dark:bg-amber-950 wk:dark:text-amber-50",
        error: "wk:bg-red-50 wk:text-destructive wk:dark:bg-red-950",
        plain: "wk:bg-white wk:dark:bg-black",
      },
    },
    defaultVariants: {
      type: "plain",
    },
  },
);

export type PanelToastItemType = {
  type: VariantProps<typeof panelToastVariants>["type"];
  message: string;
  duration?: number;
  render?: ReactNode;
};

export function PanelToast() {
  const { isHidden, setIsHidden } = usePanel();
  const { toast } = usePanelToast();
  useEffect(() => {
    if (toast && isHidden) {
      setIsHidden(false);
    }
  }, [toast]);
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={`panel-toast-${toast.type}-${toast.message}`}
          initial={{ y: "100%", height: 0, opacity: 0 }}
          animate={{
            y: 0,
            height: "auto",
            opacity: 1,
          }}
          exit={{ y: "100%", height: 0, opacity: 0 }}
          transition={{ duration: 0.4, type: "spring" }}
          className={cn(panelToastVariants({ type: toast.type }))}
        >
          <div className="wk:w-full wk:min-w-full wk:flex wk:flex-col wk:items-stretch wk:justify-center wk:mb-1.5 wk:min-h-8">
            {toast.render ? (
              toast.render
            ) : (
              <span
                className={cn(
                  "wk:text-sm wk:px-6",
                  toast.type === "walking" ? "wk:shimmer" : "",
                )}
              >
                {toast.message}
              </span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
