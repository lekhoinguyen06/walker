import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";
import { unoHost } from "../styles/uno-host";

@customElement("walker-router")
export class WalkerButton extends LitElement {
  render() {
    return html`
      <div>
        <slot />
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
    "walker-router": WalkerButton;
  }
}
