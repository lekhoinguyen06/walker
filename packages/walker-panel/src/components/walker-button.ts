import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";
import { unoHost } from "../styles/uno-host";

@customElement("walker-button")
export class WalkerButton extends LitElement {
  render() {
    return html`
      <button
        font="brand"
        size="9"
        shrink="0"
        bg="white"
        hover:bg="gray-100"
        rounded="[18px]"
      >
        <slot></slot>
      </button>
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
    "walker-button": WalkerButton;
  }
}
