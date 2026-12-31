import { atom } from "nanostores";

export type Tab = "/channel" | "/menu" | "/dev-tool/manual-input";
export const $currentTab = atom<Tab>("/channel");
