import { persistentJSON } from "@nanostores/persistent";
import { CommandSchema, type CommandType } from "walker-shared";

export const $command = persistentJSON<CommandType[]>(
  "walker-command-store",
  [],
);

export function push<T extends Record<string, unknown>>(
  command: CommandType<T>,
) {
  const parsedCommand = CommandSchema.safeParse(command);
  if (!parsedCommand.success) {
    throw new Error(
      `Invalid Command: ${JSON.stringify(parsedCommand.error.message, null, 2)}`,
    );
  }
  const commandsInQueue = $command.get();
  $command.set([...commandsInQueue, parsedCommand.data]);
}

export function clear() {
  $command.set([]);
}
