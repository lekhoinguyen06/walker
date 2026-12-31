import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { unoHost } from "../styles/uno-host";
import { StoreController } from "@nanostores/lit";
import { $currentTab } from "../stores/tab.store";

@customElement("walker-router")
export class WalkerButton extends LitElement {
  @property()
  private currentTabController = new StoreController(this, $currentTab);

  render() {
    return html`
      <div>
        <span>${this.currentTabController.value}</span>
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
