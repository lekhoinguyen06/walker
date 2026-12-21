import z from "zod";
import { CommandSchema } from "./command";

export const MessageSchema = z
  .object({
    _tag: z.literal("message"),
    source: z.literal(["client", "server"]),
    content: z.union([CommandSchema, z.string()]),
    timestamp: z.iso.date(),
  })
  .loose();

export type MessageType = z.infer<typeof MessageSchema>;
