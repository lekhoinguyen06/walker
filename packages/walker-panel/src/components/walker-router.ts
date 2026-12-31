import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { animate } from "motion";
import { unoHost } from "../styles/uno-host";
import { StoreController } from "@nanostores/lit";
import { $currentRoute, type Routes } from "../stores/router.store";
import "./walker-nav-list";
import "./walker-manual-input";
import "./walker-dev-items";
import "./walker-dev-messages";

@customElement("walker-router")
export class WalkerButton extends LitElement {
  @property()
  private currentRouteController = new StoreController(this, $currentRoute);

  @query("#frame")
  private frame!: HTMLDivElement;

  @query("#content")
  private content!: HTMLDivElement;

  private prevRoute = $currentRoute.get();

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
    const route = this.currentRouteController.value;
    if (route === this.prevRoute) return;
    this.prevRoute = route;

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
          ${this.renderRoute()}
          <slot />
        </div>
      </div>
    `;
  }

  renderRoute() {
    switch (this.currentRouteController.value) {
      case "/404":
        return html`<div>404. Route does not exist.</div>`;
      case "/channel":
        return html`<div>Good morning, from Walker.</div>`;
      case "/menu":
        return html`
          <walker-nav-list
            .items=${
              [
                { label: "Command", to: "/404" },
                { label: "Setting", to: "/404" },
                { label: "User Guide", to: "/404" },
                { label: "Development Tool", to: "/dev-tool" },
              ] as { label: string; to: Routes }[]
            }
          />
        `;
      case "/dev-tool":
        return html` <walker-nav-list
          .items=${
            [
              { label: "Manual Input", to: "/dev-tool/manual-input" },
              { label: "Message", to: "/dev-tool/message" },
              { label: "Item", to: "/dev-tool/item" },
            ] as { label: string; to: Routes }[]
          }
        />`;
      case "/dev-tool/manual-input":
        return html`<walker-manual-input />`;
      case "/dev-tool/message":
        return html`<walker-dev-messages />`;
      case "/dev-tool/item":
        return html`<walker-dev-items />`;
      default:
        return html`<div>404. Route does not exist.</div>`;
    }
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
