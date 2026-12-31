import type { ActionType, ContextType } from "walker-shared";
import { $action, $mouseX, $mouseY } from "../stores";
import {
  DEVELOPER_MISTAKE_MSG,
  WALKER_MISTAKE_MSG,
  WalkerError,
} from "../error";

export async function mouseReturn(
  action: ActionType,
  ctx: ContextType,
): Promise<string | void> {
  console.log("[Walker][Debug]: The mouse-return Hook");

  if ($action.get().length > 0) {
    return;
  }

  const el = document.getElementById("walker-mouse-container");
  const child = el?.firstElementChild;

  if (child instanceof HTMLElement) {
    const rect = child.getBoundingClientRect();

    $mouseX.set(rect.left + rect.width / 2);
    $mouseY.set(rect.top + rect.height / 2);
  } else {
    throw new WalkerError({
      retry: false,
      message: DEVELOPER_MISTAKE_MSG,
    });
  }
}
