import z from "zod";

export const MessageSchema = z
  .object({
    _tag: z.literal("message"),
    source: z.literal(["client", "server"]),
    content: z.string(),
  })
  .loose();

export type MessageType<
  T extends Record<string, unknown> = Record<string, unknown>,
> = z.infer<typeof MessageSchema> & {
  body: T;
};
