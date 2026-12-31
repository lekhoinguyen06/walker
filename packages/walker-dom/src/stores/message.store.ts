import { persistentJSON } from "@nanostores/persistent";
import type { ContextType, MessageType } from "walker-shared";

export const $message = persistentJSON<MessageType[]>(
  "walker-message-store",
  [],
);

export function clearMessage() {
  $message.set([]);
}

export function pushMessage({
  message,
  ctx,
}: {
  message: MessageType;
  ctx: ContextType;
}) {
  const windowSize = ctx.historyWindowSize ?? 10;

  if ($message.get().length >= windowSize) {
    $message.set([...$message.get().slice(1), message]);
  } else {
    $message.set([...$message.get(), message]);
  }
}
