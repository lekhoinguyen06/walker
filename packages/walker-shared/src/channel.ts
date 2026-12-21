import z from "zod";
import { CommandSchema } from "./command";
import { MessageSchema } from "./message";

export const ChannelSchema = z.object({
  _tag: z.literal("channel"),
  content: z.array(MessageSchema),
});

export type ChannelType = z.infer<typeof ChannelSchema>;
