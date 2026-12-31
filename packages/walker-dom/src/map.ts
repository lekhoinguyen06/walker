import { type ItemType } from "walker-shared";
import z from "zod";

export function queryItems(): ItemType[] {
  return Array.from(document.querySelectorAll('[id^="walker-"]')).map((el) => ({
    id: el.id,
    description: el.getAttribute("data-description") ?? undefined,
    state: el.getAttribute("data-state") ?? undefined,
    commands: (() => {
      const commandKeys = el.getAttribute("data-commands");
      if (!commandKeys) return [];
      try {
        return z.array(z.string()).parse(JSON.parse(commandKeys));
      } catch (error) {
        console.error("Error parsing data-commands attribute:", error);
        return [];
      }
    })(),
  }));
}

export function getUniqueCommandKeysfromItems(items: ItemType[]): Set<string> {
  const uniqueCommandKeys: Set<string> = new Set(["none"]);
  for (const item of items) {
    for (const commandKey of item.commands ?? []) {
      uniqueCommandKeys.add(commandKey);
    }
  }
  return uniqueCommandKeys;
}
