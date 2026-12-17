import { dough } from "banhmi";
import { reactDialogKeys } from "./playground/dialog.mi";

export const ctx = dough({
  name: "walker",
  keys: [
    "playground_react",
    "playground_react_input",
    "playground_react_toast",
    "playground_react_select",
    ...reactDialogKeys,
  ],
  version: "0.1.0",
});
