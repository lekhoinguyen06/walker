import z from "zod";

export const CommandSchema = z
  .object({
    _tag: z.literal("command"),
    itemId: z.string(),
    actionKey: z.string(),
    message: z.string(),
    body: z.record(z.string(), z.unknown()),
  })
  .loose();

export type CommandType<
  T extends Record<string, unknown> = Record<string, unknown>,
> = z.infer<typeof CommandSchema> & {
  body: T;
};
