import z from "zod";
import { CommandSchema } from "./command.dto";

export const EventSchema = z
  .object({
    source: z.literal(["client", "server"]),
    content: CommandSchema,
  })
  .loose();

export type EventType<
  T extends Record<string, unknown> = Record<string, unknown>,
> = z.infer<typeof EventSchema> & {
  body: T;
};
