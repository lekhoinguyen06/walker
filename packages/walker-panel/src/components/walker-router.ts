import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { animate } from "motion";
import { unoHost } from "../styles/uno-host";
import { StoreController } from "@nanostores/lit";
import { $currentTab } from "../stores/tab.store";

@customElement("walker-router")
export class WalkerButton extends LitElement {
  @property()
  private currentTabController = new StoreController(this, $currentTab);

  @query("#frame")
  private frame!: HTMLDivElement;

  @query("#content")
  private content!: HTMLDivElement;

  private prevTab = $currentTab.get();

  private resizeObserver = new ResizeObserver(([entry]) => {
    animate(
      this.frame,
      { height: `${entry.borderBoxSize[0].blockSize}px` },
      { type: "spring", duration: 0.3, bounce: 0 },
    );
  });

  firstUpdated() {
    this.resizeObserver.observe(this.content);
  }

  updated() {
    const tab = this.currentTabController.value;
    if (tab === this.prevTab) return;
    this.prevTab = tab;

    animate(
      this.content,
      { opacity: [0, 1], filter: ["blur(4px)", "blur(0px)"] },
      { duration: 0.3, type: "spring", bounce: 0 },
    );
  }

  render() {
    return html`
      <div id="frame" overflow="hidden">
        <div id="content" flex="~ col" p="2">
          ${
            this.currentTabController.value === "channel"
              ? this.renderChannel()
              : this.renderMenu()
          }
          <slot />
        </div>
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
