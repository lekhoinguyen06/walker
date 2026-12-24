import type { CommandType, ContextType } from "walker-shared";
import { wait } from "./utils";
import { $command } from "./stores";
import { walk } from "./walk";
import { WALKER_MISTAKE_MSG, WalkerError } from "./error";

export async function execute({
  command,
  ctx,
}: {
  command: CommandType;
  ctx: ContextType;
}): Promise<void> {
  const action = ctx.actions.find((action) => action.key === command.actionKey);

  console.log("[Walker][Debug]: Found action for command: ", {
    command,
    action,
  });

  if (action) {
    const gap = ctx.gapTimeMs ?? 100;

    for (const hook of ctx.globalHooks?.beforeHooks ?? []) {
      await hook.handler?.(command, ctx);
      await wait(gap);
    }

    for (const hook of action.beforeHooks ?? []) {
      await hook.handler?.(command, ctx);
      await wait(gap);
    }

    await wait(1000);
    await action.handler?.(command, ctx);

    await wait(gap);
    for (const hook of action.afterHooks ?? []) {
      await hook.handler?.(command, ctx);
      await wait(gap);
    }

    for (const hook of ctx.globalHooks?.afterHooks ?? []) {
      await hook.handler?.(command, ctx);
      await wait(gap);
    }

    const queue = $command.get();
    if (queue.length > 0) {
      await walk(ctx);
    }
  } else {
    throw new WalkerError({
      message: WALKER_MISTAKE_MSG,
      detail: "Command not found for action key: " + command.actionKey,
      retry: true,
    });
  }
}
