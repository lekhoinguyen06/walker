import z from "zod";
import { CommandSchema } from "./command";
import { MessageSchema } from "./message";

export const EventSchema = z
  .object({
    _tag: z.literal("event"),
    content: z.union([CommandSchema, MessageSchema]),
  })
  .loose();

export type EventType<
  T extends Record<string, unknown> = Record<string, unknown>,
> = z.infer<typeof EventSchema> & {
  body: T;
};
