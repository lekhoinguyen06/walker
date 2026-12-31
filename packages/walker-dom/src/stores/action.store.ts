import { persistentJSON } from "@nanostores/persistent";
import {
  ActionSchema,
  CommandSchema,
  type ActionType,
  type CommandType,
} from "walker-shared";

export const $action = persistentJSON<ActionType[]>("walker-action-store", []);

export function pushAction<T extends Record<string, unknown>>(
  action: ActionType<T>,
) {
  const parsedAction = ActionSchema.safeParse(action);
  if (!parsedAction.success) {
    throw new Error(
      `Invalid Action: ${JSON.stringify(parsedAction.error.message, null, 2)}`,
    );
  }
  const actionsInQueue = $action.get();
  $action.set([...actionsInQueue, parsedAction.data]);
}

export function clearAction() {
  $action.set([]);
}
