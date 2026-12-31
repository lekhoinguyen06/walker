import { atom } from "nanostores";

export type Tab = "none" | "channel" | "menu";
export const $currentTab = atom<Tab>("none");
