import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { animate } from "motion";
import { unoHost } from "../styles/uno-host";
import { StoreController } from "@nanostores/lit";
import { $currentTab } from "../stores/tab.store";
import "./walker-menu";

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
          ${this.renderTab()}
          <slot />
        </div>
      </div>
    `;
  }

  renderTab() {
    switch (this.currentTabController.value) {
      case "/channel":
        return this.renderChannel();
      case "/menu":
        return this.renderMenu();
      case "/dev-tool/manual-input":
        return this.renderManualInput();
      default:
        return html`<div>Unknown tab: ${this.currentTabController.value}</div>`;
    }
  }

  renderMenu() {
    return html` <walker-menu></walker-menu>`;
  }

  renderChannel() {
    return html`
      <div flex="~ col" gap="2">
        <div>Good morning, from Walker.</div>
      </div>
    `;
  }

  renderManualInput() {
    return html`
      <textarea
        id="walker-panel-manual-input-textarea"
        placeholder="Input raw Action JSON"
        rows="1"
        field-sizing-content
        min-h="8"
        max-h="16"
        w="full"
        rounded="none"
        py="1"
        px="2"
        scrollbar-thin
        outline="none"
        focus:outline="none"
        resize="none"
      ></textarea>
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
