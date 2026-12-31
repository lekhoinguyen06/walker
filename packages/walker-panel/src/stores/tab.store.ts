import { atom } from "nanostores";

export type Tab =
  | "/channel"
  | "/menu"
  | "/dev-tool/manual-input"
  | "dev-tool/message"
  | "dev-tool/item";
export const $currentTab = atom<Tab>("/channel");
