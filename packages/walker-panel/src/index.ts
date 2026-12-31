import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import "./components/walker-button";
import "./components/walker-router";
import { unoHost } from "./styles/uno-host";
import { StoreController } from "@nanostores/lit";
import { $currentRoute } from "./stores/router.store";
import { $walk, click, input, none } from "walker-dom";

const fontHref =
  "https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Cal+Sans&family=Cherry+Bomb+One&family=Intel+One+Mono:ital,wght@0,300..700;1,300..700&display=swap";

function ensureFont() {
  if (document.head.querySelector(`link[href="${fontHref}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = fontHref;
  document.head.append(link);
}

/**
 * Walker Panel. Quick drop-in or development panel for Walkers.
 *
 * @slot - This element has a slot
 */
@customElement("walker-panel")
export class WalkerPanel extends LitElement {
  connectedCallback() {
    super.connectedCallback();
    ensureFont();
  }

  @property()
  private currentRouteController = new StoreController(this, $currentRoute);

  @property()
  private walkController = new StoreController(this, $walk);

  handleLeftButtonClick() {
    $currentRoute.set(
      this.currentRouteController.value === "/channel" ? "/menu" : "/channel",
    );
  }

  handleRightButtonClick() {
    $walk.mutate({
      baseUrl: "http://localhost:6767",
      commands: [
        {
          _tag: "command",
          description:
            "There is nothing to do. Use this Command to communicate with the user.",
          key: "none",
          handler: none,
        },
        {
          _tag: "command",
          key: "click",
          description: "Click on an Item",
          handler: click,
        },
        {
          _tag: "command",
          key: "input",
          description: "Input on an Item",
          handler: input,
        },
      ],
    });
  }

  render() {
    return html`
      <div
        class="fixed bottom-0 left-1/2 -translate-x-1/2 z-999999"
        flex="~ col"
        w="fit"
        h="fit"
        min-w="150"
        sm:max-w="150"
        max-w="screen"
        max-h="screen"
        p="2"
      >
        <div
          flex="~ col"
          bg="white"
          border="~ gray-200"
          shadow="lg"
          rounded="[32px]"
          p="2"
          gap="2"
        >
          <walker-router></walker-router>
          <div
            bg="white"
            border="~ gray-200"
            shadow="lg"
            rounded="[24px]"
            p="2"
          >
            <textarea
              id="walker-panel-textarea"
              placeholder="Let's take a walk"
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
            <div w="full" flex gap="2" items="center" justify="between">
              <walker-button @click=${this.handleLeftButtonClick}>
                +
              </walker-button>
              <div w="full"></div>
              <walker-button @click=${this.handleRightButtonClick}>
                W
              </walker-button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  static styles = [
    unoHost,
    css`
      :host {
        display: block;
        color: black;
      }
      @unocss-placeholder;
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "walker-panel": WalkerPanel;
  }
}
