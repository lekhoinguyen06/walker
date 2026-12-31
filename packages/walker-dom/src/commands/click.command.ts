import type { ActionType, ContextType } from "walker-shared";
import { WALKER_MISTAKE_MSG, WalkerError } from "../error";

export async function click(
  action: ActionType,
  ctx: ContextType,
): Promise<string | void> {
  console.log(
    "[Walker][Debug]: The click Command receives Action's Item id: ",
    action.itemId,
  );

  const el = document.getElementById(action.itemId);
  const child = el?.firstElementChild;

  if (child instanceof HTMLElement) {
    console.log(
      "[Walker][Debug]: The click Action executes Item id: ",
      action.itemId,
    );
    child.click();
  } else {
    throw new WalkerError({
      retry: true,
      message: WALKER_MISTAKE_MSG,
    });
  }
}
