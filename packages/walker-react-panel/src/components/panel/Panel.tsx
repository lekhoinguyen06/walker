import { cva, type VariantProps } from "class-variance-authority";
import { useEffect, useRef, type ReactNode } from "react";
import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { PanelTag } from "./PanelTag";
import { PanelToast } from "./PanelToast";
import {
  PanelDialogProvider,
  PanelToastProvider,
  usePanel,
  usePanelToast,
} from "@/hooks";
import type { ContextType } from "walker-shared";
import { panelContextFactory } from "@/lib/walker";
import ShadowPanel from "./ShadowPanel";

export function togglePanelPosition(position: PanelPosition): PanelPosition {
  const index = PANEL_POSITIONS.indexOf(position);
  return PANEL_POSITIONS[(index + 1) % PANEL_POSITIONS.length] as PanelPosition;
}

export type PanelTabType = "default" | null;
export type PanelModalType = "chat" | "map" | "history" | null;

export const PANEL_POSITION = {
  LEFT: "left",
  RIGHT: "right",
  BOTTOM: "bottom",
} as const;

export type PanelPosition = (typeof PANEL_POSITIONS)[number];

export const PANEL_POSITIONS = [
  PANEL_POSITION.LEFT,
  PANEL_POSITION.RIGHT,
  PANEL_POSITION.BOTTOM,
] as const;

export const panelVariants = cva(
  "wk:z-999999 wk:flex wk:flex-col wk:w-full wk:max-w-xl",
  {
    variants: {
      position: {
        [PANEL_POSITION.BOTTOM]:
          "wk:fixed wk:left-1/2 wk:-translate-x-1/2 wk:bottom-4",
        [PANEL_POSITION.LEFT]: "wk:fixed wk:left-4 wk:bottom-4",
        [PANEL_POSITION.RIGHT]: "wk:fixed wk:right-4 wk:bottom-4",
      },
    },
    defaultVariants: {
      position: "bottom",
    },
  },
);

export type PanelProps = VariantProps<typeof panelVariants> & {
  hidden?: boolean;
  context: Partial<ContextType> & Required<Pick<ContextType, "baseUrl">>;
  className?: string;
  children?: ReactNode;
};

export function Panel(props: PanelProps): ReactNode {
  return (
    <ShadowPanel>
      <PanelToastProvider>
        <PanelRoot {...props} />
      </PanelToastProvider>
    </ShadowPanel>
  );
}

export function PanelRoot({
  position = "bottom",
  context,
  hidden,
  className,
  children,
}: PanelProps): ReactNode {
  const {
    setContext,
    mergeContext,
    position: positionState,
    isHidden: isHiddenState,
  } = usePanel();
  const { pushToast } = usePanelToast();

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setContext(
      panelContextFactory({
        baseUrl: context.baseUrl,
        pushToast,
      }),
    );
    mergeContext(context);
  }, []);

  return (
    <PanelDialogProvider>
      <AnimatePresence>
        <motion.div layout ref={ref}>
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: isHiddenState ? "calc(100% + 24px)" : 0 }}
            exit={{ y: 0 }}
            transition={{
              duration: 0.2,
              ease: "anticipate",
            }}
            className={cn(
              panelVariants({ position: positionState, className }),
            )}
          >
            <PanelTag />
            <PanelToast />
            {children}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </PanelDialogProvider>
  );
}
