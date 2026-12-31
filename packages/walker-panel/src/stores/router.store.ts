import { atom } from "nanostores";

export type Routes =
  | "/404"
  | "/channel"
  | "/menu"
  | "/dev-tool"
  | "/dev-tool/manual-input"
  | "/dev-tool/message"
  | "/dev-tool/item";

export const $currentRoute = atom<Routes>("/channel");

export function navigate(route: Routes) {
  $currentRoute.set(route);
}
