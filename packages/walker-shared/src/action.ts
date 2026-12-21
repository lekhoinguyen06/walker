import z from "zod";

export const ActionSchema = z
  .object({
    _tag: z.literal("action"),
    key: z.string(),
    description: z.string().optional(),
    schema: z.string().optional(),
  })
  .loose();

export type ActionType = z.infer<typeof ActionSchema>;
