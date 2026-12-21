import z from "zod";
import {
  MapSchema,
  ActionSchema,
  MessageSchema,
  CommandSchema,
} from "walker-shared";

export const WalkRequestBodySchema = z.object({
  actions: z.array(ActionSchema),
  channel: z.array(MessageSchema),
  map: MapSchema,
  skills: z.array(z.string()),
});

export const WalkResponseBodySchema = z.object({
  command: CommandSchema,
});

export type WalkRequestBodyDTO = z.infer<typeof WalkRequestBodySchema>;
export type WalkResponseBodyDTO = z.infer<typeof WalkResponseBodySchema>;
