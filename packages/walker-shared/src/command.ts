import z from "zod";

export const CommandSchema = z
  .object({
    _tag: z.literal("command"),
    key: z.string(),
    description: z.string().optional(),
    schema: z.string().optional(),
  })
  .loose();

export type CommandType = z.infer<typeof CommandSchema>;
