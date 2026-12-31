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
      <div flex="~ col" p="2">
        ${
          this.currentTabController.value === "channel"
            ? this.renderChannel()
            : this.renderMenu()
        }
        <slot />
      </div>
    `;
  }

  renderMenu() {
    return html`
      <div flex="~ col" gap="2">
        <button text-left>Command</button>
        <button text-left>Setting</button>
        <button text-left>User Guide</button>
        <button text-left>Development Tool</button>
      </div>
    `;
  }

  renderChannel() {
    return html`
      <div flex="~ col" gap="2">
        <div>Good morning, from Walker.</div>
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
