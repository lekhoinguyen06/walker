import type { ContextType } from "walker-shared";
import { getUniqueCommandKeysfromItems, queryItems } from "./map";
import { $action, $message } from "./stores";
import { wait } from "./utils";
import { WalkerError } from "./error";
import { execute } from "./execute";
import { createClient } from "walker-client/client";
import { postApiWalkerWalk } from "walker-client";

export async function walk(ctx: ContextType): Promise<void> {
  console.log("[Walker][Debug] Walk with Context: ", ctx);

  const map = queryItems();
  const commandKeys = getUniqueCommandKeysfromItems(map);

  // Request
  let actionsQueue = $action.get();

  try {
    if (actionsQueue.length === 0) {
      if (!ctx.baseUrl) {
        throw new WalkerError({
          message: "Walker baseUrl is not set.",
          retry: false,
        });
      }

      console.log(
        `[Walker][Debug] Requesting action from server at ${ctx.baseUrl}`,
      );

      const client = createClient({
        baseUrl: ctx.baseUrl,
      });

      const result = await postApiWalkerWalk({
        client,
        body: {
          commands: ctx.commands.filter((command) =>
            commandKeys.has(command.key),
          ),
          channel: $message.get(),
          map,
          skills: [],
        },
      });

      if (result.error instanceof Error) {
        throw new WalkerError({
          retry: true,
          message: `Something went wrong.`,
          detail: result.error.message,
        });
      }

      if (!result.data?.action) {
        throw new WalkerError({
          retry: true,
          message: "No Action received from server.",
          detail: "Server response: " + JSON.stringify(result.data),
        });
      }

      console.log(
        "[Walker][Debug] Receive Action from server: ",
        result.data.action,
      );

      await execute({
        action: result.data.action,
        ctx,
      });
    } else {
      let nextAction = actionsQueue.shift();
      $action.set(actionsQueue);

      if (!nextAction) {
        throw new WalkerError({
          message: "No Action found in queue.",
          retry: false,
        });
      }

      await execute({
        action: nextAction,
        ctx,
      });
    }
  } catch (error) {
    if (error instanceof WalkerError) {
      console.error("[Walker][Debug] WalkerError:", error.message);

      const maxRetryCount = ctx.maxRetryCount ?? 3;

      maxRetryCount > 0 &&
        (await execute({
          action: {
            _tag: "action",
            commandKey: "error",
            message:
              error.message +
              (error.retry
                ? ` Retrying (${maxRetryCount} attempts left).`
                : ""),
            itemId: "",
            body: {},
          },
          ctx,
        }));

      if (error.retry && maxRetryCount > 0) {
        await wait(1000);
        await walk({
          ...ctx,
          maxRetryCount: maxRetryCount - 1,
        });
      }
    } else {
      throw error;
    }
  }
}
