import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";
import { unoHost } from "../styles/uno-host";

@customElement("walker-menu")
export class WalkerButton extends LitElement {
  render() {
    return html`
      <div flex="~ col" gap="2">
        <button text-left>Command</button>
        <button text-left>Setting</button>
        <button text-left>User Guide</button>
        <button text-left>Development Tool</button>
      </div>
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
    "walker-menu": WalkerButton;
  }
}
