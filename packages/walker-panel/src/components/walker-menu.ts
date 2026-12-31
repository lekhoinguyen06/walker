import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { unoHost } from "../styles/uno-host";
import { $currentTab } from "../stores/tab.store";

type MenuPaths = "/" | "/command" | "/setting" | "/user-guide" | "/dev-tool";

@customElement("walker-menu")
export class WalkerButton extends LitElement {
  @property({ type: String })
  currentPath: MenuPaths = "/";

  render() {
    return html` <div flex="~ col" gap="2">${this.renderContent()}</div> `;
  }

  handleMenuItemClick(path: MenuPaths) {
    this.currentPath = path;
  }

  renderContent() {
    switch (this.currentPath) {
      case "/":
        return this.renderRootPath();
      case "/dev-tool":
        return this.renderDevToolPath();
      default:
        return html`<button
          flex
          items-center
          gap="2"
          @click=${() => this.handleMenuItemClick("/")}
        >
          <span font-brand><</span>
          <span>Return</span>
        </button>`;
    }
  }

  renderRootPath() {
    return html`
      <button
        text-left
        font-semibold
        @click=${() => this.handleMenuItemClick("/command")}
      >
        Command
      </button>
      <button
        text-left
        font-semibold
        @click=${() => this.handleMenuItemClick("/setting")}
      >
        Setting
      </button>
      <button
        text-left
        font-semibold
        @click=${() => this.handleMenuItemClick("/user-guide")}
      >
        User Guide
      </button>
      <button
        text-left
        font-semibold
        @click=${() => this.handleMenuItemClick("/dev-tool")}
      >
        Development Tool
      </button>
    `;
  }

  renderDevToolPath() {
    return html`
      <button
        text-left
        font-semibold
        @click=${() => $currentTab.set("/dev-tool/manual-input")}
      >
        Manual Input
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
    "walker-menu": WalkerButton;
  }
}
