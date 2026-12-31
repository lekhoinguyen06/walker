import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { animate } from "motion";
import { unoHost } from "../styles/uno-host";
import { StoreController } from "@nanostores/lit";
import { $currentTab } from "../stores/tab.store";
import { $action, $message, pushAction, queryItems } from "walker-dom";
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
        return this.renderDevToolManualInput();
      case "dev-tool/message":
        return this.renderDevToolMessage();
      case "dev-tool/item":
        return this.renderDevToolItem();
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

  renderDevToolManualInput() {
    return html`
      <textarea
        id="walker-panel-manual-input-textarea"
        placeholder="Input raw Action JSON"
        rows="1"
        field-sizing-content
        h="16"
        w="full"
        rounded="none"
        py="1"
        px="2"
        scrollbar-thin
        outline="none"
        focus:outline="none"
        resize="none"
        @keydown=${(e: KeyboardEvent) => {
          if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
          e.preventDefault();

          const textarea = e.target as HTMLTextAreaElement;
          const value = textarea.value.trim();
          if (!value) return;

          try {
            pushAction(JSON.parse(value));
            textarea.value = "";
          } catch (error) {
            console.error("Invalid JSON input:", error);
          }
        }}
      ></textarea>
    `;
  }

  renderDevToolMessage() {
    return $message.get().map((message) => {
      return html`
        <div flex="~ col" gap="2">
          <div>${message.source}</div>
          <div>${message.content}</div>
        </div>
      `;
    });
  }

  renderDevToolItem() {
    return queryItems().map((item) => {
      return html`
        <div w-full overflow-x-auto scrollbar-none>
          <div flex w-max gap="4">
            <div font-semibold shrink-0 whitespace-nowrap>${item.id}</div>
            <div shrink-0 whitespace-nowrap>${item.description}</div>
          </div>
        </div>
      `;
    });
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
