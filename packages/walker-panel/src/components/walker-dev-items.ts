import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";
import { queryItems } from "walker-dom";
import { unoHost } from "../styles/uno-host";

@customElement("walker-dev-items")
export class WalkerDevItems extends LitElement {
  render() {
    return html`
      ${queryItems().map(
        (item) => html`
          <div class="w-full overflow-x-auto scrollbar-none">
            <div class="flex w-max gap-4">
              <div class="font-semibold shrink-0 whitespace-nowrap">
                ${item.id}
              </div>
              <div class="shrink-0 whitespace-nowrap">${item.description}</div>
            </div>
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
    "walker-dev-items": WalkerDevItems;
  }
}
