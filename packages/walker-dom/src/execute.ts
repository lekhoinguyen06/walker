import type { ActionType, CommandType, ContextType } from "walker-shared";
import { wait } from "./utils";
import { $action } from "./stores";
import { walk } from "./walk";
import { WALKER_MISTAKE_MSG, WalkerError } from "./error";

export async function execute({
  action,
  ctx,
}: {
  action: ActionType;
  ctx: ContextType;
}): Promise<void> {
  const command = ctx.commands.find(
    (command) => command.key === action.commandKey,
  );

  console.log("[Walker][Debug]: Found Command for Action: ", {
    command,
    action,
  });

  if (command) {
    const gap = ctx.gapTimeMs ?? 100;

    for (const hook of ctx.globalHooks?.beforeHooks ?? []) {
      await hook.handler?.(action, ctx);
      await wait(gap);
    }

    for (const hook of command.beforeHooks ?? []) {
      await hook.handler?.(action, ctx);
      await wait(gap);
    }

    await wait(1000);
    await command.handler?.(action, ctx);

    await wait(gap);
    for (const hook of command.afterHooks ?? []) {
      await hook.handler?.(action, ctx);
      await wait(gap);
    }

    for (const hook of ctx.globalHooks?.afterHooks ?? []) {
      await hook.handler?.(action, ctx);
      await wait(gap);
    }

    const queue = $action.get();
    if (queue.length > 0) {
      await walk(ctx);
    }
  } else {
    throw new WalkerError({
      message: WALKER_MISTAKE_MSG,
      detail:
        "Command not found for Action with commandKey: " + action.commandKey,
      retry: true,
    });
  }
}
