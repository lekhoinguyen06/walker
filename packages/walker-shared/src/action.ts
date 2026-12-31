import z from "zod";

export const ActionSchema = z
  .object({
    _tag: z.literal("action"),
    itemId: z.string(),
    commandKey: z.string(),
    message: z.string(),
    body: z.record(z.string(), z.unknown()),
  })
  .loose();

export type ActionType<
  T extends Record<string, unknown> = Record<string, unknown>,
> = z.infer<typeof ActionSchema> & {
  body: T;
};
