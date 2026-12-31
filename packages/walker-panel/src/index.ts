import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";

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
        <div bg="white" border="~ gray-200" shadow="lg" rounded="[32px]" p="2">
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
              <button
                font="brand"
                size="8"
                shrink="0"
                bg="white"
                hover:bg="gray-100"
                rounded="[18px]"
              >
                +
              </button>
              <div w="full"></div>
              <button
                font="brand"
                size="8"
                shrink="0"
                bg="white"
                hover:bg="gray-100"
                rounded="[18px]"
              >
                W
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      --un-bg-opacity: 100%;
      --un-border-opacity: 100%;
      --un-shadow: 0 0 #0000;
      --un-shadow-color: initial;
      --un-inset-shadow: 0 0 #0000;
      --un-inset-ring-shadow: 0 0 #0000;
      --un-ring-offset-shadow: 0 0 #0000;
      --un-ring-shadow: 0 0 #0000;
      --un-translate-x: 0;
      --un-translate-y: 0;
      --un-translate-z: 0;
      color: black;
    }
    @unocss-placeholder;
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "walker-panel": WalkerPanel;
  }
}
