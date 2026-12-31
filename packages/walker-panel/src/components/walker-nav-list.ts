import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { navigate, type Routes } from "../stores/router.store";
import { unoHost } from "../styles/uno-host";

@customElement("walker-nav-list")
export class WalkerNavList extends LitElement {
  @property({ attribute: false })
  items: { label: string; to: Routes }[] = [];

  render() {
    return html`
      <div class="flex flex-col gap-2">
        ${this.items.map(
          (item) => html`
            <button
              class="w-full text-left font-semibold"
              @click=${() => navigate(item.to)}
            >
              ${item.label}
            </button>
          `,
        )}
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
    "walker-nav-list": WalkerNavList;
  }
}
