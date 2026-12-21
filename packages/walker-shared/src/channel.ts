import z from "zod";
import { CommandSchema } from "./command";
import { MessageSchema } from "./message";

export const ChannelSchema = z
  .object({
    _tag: z.literal("channel"),
    content: z.union([CommandSchema, MessageSchema]),
  })
  .loose();

export type ChannelType<
  T extends Record<string, unknown> = Record<string, unknown>,
> = z.infer<typeof ChannelSchema> & {
  body: T;
};
