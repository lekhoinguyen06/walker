import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";
import { $message } from "walker-dom";
import { unoHost } from "../styles/uno-host";

@customElement("walker-dev-messages")
export class WalkerDevMessages extends LitElement {
  render() {
    return html`
      ${$message.get().map(
        (message) => html`
          <div class="flex flex-col gap-2">
            <div>${message.source}</div>
            <div>${message.content}</div>
          </div>
        `,
      )}
    `;
  }

  static styles = [
    unoHost,
    css`
      @unocss-placeholder;
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "walker-dev-messages": WalkerDevMessages;
  }
}
