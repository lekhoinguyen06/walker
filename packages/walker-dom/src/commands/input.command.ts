import z from "zod";
import type { ContextType, ActionType } from "walker-shared";
import { WALKER_MISTAKE_MSG, WalkerError } from "../error";

const InputCommandBodySchema = z.object({
  text: z.string(),
});

const InputCommandBodyJSONSchema = InputCommandBodySchema.toJSONSchema();

const InputCommandBodyJSONSchemaStringified = JSON.stringify(
  InputCommandBodyJSONSchema,
  null,
  2,
);

export type InputFlow = z.infer<typeof InputCommandBodySchema>;

export async function input(
  action: ActionType,
  ctx: ContextType,
): Promise<string | void> {
  console.log(
    "[Walker][Debug]: The input Command receives Action's Item id: ",
    action.itemId,
  );

  const el = document.getElementById(action.itemId);
  const child = el?.firstElementChild;

  if (child instanceof HTMLElement) {
    const parsedAction = InputCommandBodySchema.safeParse(action.body);
    if (!parsedAction.success) {
      throw new WalkerError({
        retry: true,
        message: `The input Command failed: Invalid Action body for Command: ${action.commandKey}. Expected Action's body to be of schema: ${InputCommandBodyJSONSchemaStringified}, instead got: ${JSON.stringify(action.body)}`,
      });
    }

    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    )?.set;
    nativeInputValueSetter?.call(child, parsedAction.data.text);
    child.dispatchEvent(new Event("input", { bubbles: true }));
  } else {
    throw new WalkerError({
      retry: true,
      message: WALKER_MISTAKE_MSG,
    });
  }
}
