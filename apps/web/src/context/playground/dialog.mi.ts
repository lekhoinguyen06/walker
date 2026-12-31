import { ctx } from "../banhmi";

export const reactDialog = ctx.bake({
  key: "walker-playground_react_dialog",
  ubiquitous: "Walker React Playground Dialog Demonstration",
  description: "This is a Shadcnui Dialog component.",
  clause: {
    NoDataSpeficied:
      "IF(User does not provide any specific data to fill in the dialog)\nDO(Fill in the fields with RANDOM(person) RANDOM(contry))",
  },
});

export const reactDialogTrigger = ctx.bake({
  key: "walker-playground_react_dialog-trigger",
  ubiquitous: "Walker React Playground Dialog Trigger",
  description: 'Click to open the REF("walker-playground_react_dialog").',
  declaration: {
    actions: ["click", "playgroud-dialog"],
  },
});

export const reactDialogNameField = ctx.bake({
  key: "walker-playground_react_dialog-name-field",
  ubiquitous: "Walker React Playground Dialog Name Field",
  description: 'Enter your name in the REF("walker-playground_react_dialog").',
  declaration: {
    actions: ["input"],
  },
});

export const reactDialogUsernameField = ctx.bake({
  key: "walker-playground_react_dialog-username-field",
  ubiquitous: "Walker React Playground Dialog Username Field",
  description:
    'Enter your username in the REF("walker-playground_react_dialog").',
  declaration: {
    actions: ["input"],
  },
});

export const reactDialogSubmitButton = ctx.bake({
  key: "walker-playground_react_dialog-submit-button",
  ubiquitous: "Walker React Playground Dialog Submit Button",
  description:
    'Click to submit the form in the REF("walker-playground_react_dialog").',
  declaration: {
    actions: ["click"],
  },
});

export const reactDialogCancelButton = ctx.bake({
  key: "walker-playground_react_dialog-cancel-button",
  ubiquitous: "Walker React Playground Dialog Cancel Button",
  description:
    'Click to cancel the form in the REF("walker-playground_react_dialog").',
  declaration: {
    actions: ["click"],
  },
});
