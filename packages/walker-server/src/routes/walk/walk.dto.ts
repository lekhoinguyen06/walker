import z from "zod";
import {
  ItemSchema,
  ActionSchema,
  MessageSchema,
  CommandSchema,
} from "walker-shared";

export const WalkRequestBodySchema = z.object({
  commands: z.array(CommandSchema),
  channel: z.array(MessageSchema),
  map: z.array(ItemSchema),
  skills: z.array(z.string()),
});

export const WalkResponseBodySchema = z.object({
  action: ActionSchema,
});

export type WalkRequestBodyDTO = z.infer<typeof WalkRequestBodySchema>;
export type WalkResponseBodyDTO = z.infer<typeof WalkResponseBodySchema>;
