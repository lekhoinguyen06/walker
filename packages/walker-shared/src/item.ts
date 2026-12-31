import z from "zod";

export const ItemSchema = z.object({
  _tag: z.literal("item"),
  id: z.string(),
  description: z.string().optional(),
  state: z.string().optional(),
  commands: z.array(z.string()).optional(),
});

export type ItemType = z.infer<typeof ItemSchema>;
