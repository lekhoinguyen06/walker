import type { ContextType } from "walker-shared";
import { getUniqueActionsKeyFromMap, mapper } from "./map";
import { $command, getUserPrompt } from "./stores";
import { wait } from "./utils";
import { WalkerError } from "./error";
import { postApiWalkerWalk } from "walker-client";
import { createClient } from "walker-client/client";
import { execute } from "./execute";

export async function walk(ctx: ContextType): Promise<void> {
  console.log("[Walker][Debug] Walk with context: ", ctx);

  const map = mapper();
  const actionsKey = getUniqueActionsKeyFromMap(map);

  // Request
  let commandsQueue = $command.get();

  try {
    if (commandsQueue.length === 0) {
      if (!ctx.baseUrl) {
        throw new WalkerError({
          message: "Walker baseUrl is not set.",
          retry: false,
        });
      }

      console.log(
        `[Walker][Deug] Requesting action from server at ${ctx.baseUrl}`,
      );

      const client = createClient({
        baseUrl: ctx.baseUrl,
      });

      //       const result = await postApiWalkerWalk({
      //         client,
      //         body: {
      //           actions: ctx.actions.filter((action) => actionsKey.has(action.key)),
      //           map,
      //           skills: [],
      //           userPrompt: getUserPrompt(),
      //         },
      //       });
      //
      //       if (result.error instanceof Error) {
      //         throw new WalkerError({
      //           retry: true,
      //           message: `Something went wrong.`,
      //           detail: result.error.message,
      //         });
      //       }
      //
      //       if (!result.data?.action) {
      //         throw new WalkerError({
      //           retry: true,
      //           message: "No action received from server.",
      //           detail: "Server response: " + JSON.stringify(result.data),
      //         });
      //       }
      //
      //       console.log(
      //         "[Walker][Debug] Received action from server: ",
      //         result.data.action,
      //       );
      //
      //       await execute({
      //         command: result.data.command,
      //         ctx,
      //       });
    } else {
      let nextCommand = commandsQueue.shift();
      $command.set(commandsQueue);

      if (!nextCommand) {
        throw new WalkerError({
          message: "No command found in the queue.",
          retry: false,
        });
      }

      await execute({
        command: nextCommand,
        ctx,
      });
    }
  } catch (error) {
    if (error instanceof WalkerError) {
      console.error("[Walker][Debug] WalkerError:", error.message);

      const maxRetryCount = ctx.maxRetryCount ?? 3;

      maxRetryCount > 0 &&
        (await execute({
          command: {
            _tag: "command",
            actionKey: "error",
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
