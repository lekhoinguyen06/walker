import { persistentJSON } from "@nanostores/persistent";
import { CommandSchema, type CommandType } from "walker-shared";
import z from "zod";

export const $command = persistentJSON<CommandType[]>(
  "walker-action-store",
  [],
);

export function pushAction<T extends Record<string, unknown>>(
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

export function pushActions(commands: CommandType[]) {
  const parsedCommands = z.array(CommandSchema).safeParse(commands);
  if (!parsedCommands.success) {
    throw new Error(
      `Invalid Commands: ${JSON.stringify(parsedCommands.error.message, null, 2)}`,
    );
  }
  const commandsInQueue = $command.get();
  $command.set([...commandsInQueue, ...parsedCommands.data]);
}

export function clearActions() {
  $command.set([]);
}
