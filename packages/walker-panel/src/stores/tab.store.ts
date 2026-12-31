import { atom } from "nanostores";

export type Tab = "channel" | "menu";
export const $currentTab = atom<Tab>("channel");
