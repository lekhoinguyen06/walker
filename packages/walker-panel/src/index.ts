import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * Walker Panel. Quick drop-in or development panel for Walkers.
 *
 * @slot - This element has a slot
 */
@customElement("walker-panel")
export class WalkerPanel extends LitElement {
  render() {
    return html` <div class="size-4 bg-red-500"></div> `;
  }

  static styles = css`
    :host {
      display: block;
    }

    @unocss-placeholder;
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "walker-panel": WalkerPanel;
  }
}
