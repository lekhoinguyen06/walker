import z from "zod";
import { ItemSchema } from "./item";

export const MapSchema = z.array(ItemSchema);

export type MapType = z.infer<typeof MapSchema>;
