import { css, html, LitElement, type CSSResultGroup } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("walker-panel")
export class WalkerPanel extends LitElement {
  override connectedCallback(): void {
    super.connectedCallback();
    if (!document.querySelector('link[href*="family=Roboto"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Cal+Sans&family=Cherry+Bomb+One&family=Intel+One+Mono:ital,wght@0,300..700;1,300..700&display=swap";
      document.head.appendChild(link);
    }
  }

  static override styles = css`
    :host {
      font-family: "Bagel Fat One", sans-serif;
    }

    .container {
      z-index: 999999;
      box-sizing: border-box;
      width: 100%;
      max-width: 480px;
      position: fixed;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      background-color: white;
      padding: 4px;
      border-radius: 22px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      border: 1px solid #ccc;
      box-shadow:
        0 4px 12px rgba(0, 0, 0, 0.12),
        0 2px 6px rgba(0, 0, 0, 0.08);
    }

    button {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      background-color: white;
      cursor: pointer;
      font-family: inherit;
      color: black;
    }

    button:hover {
      background-color: #f0f0f0;
    }

    textarea {
      resize: none;
      field-sizing: content;
      align-self: stretch;
      max-height: 120px;
      padding: 8px;
      border-radius: 16px;
      border: none;
      background-color: white;
      color: black;
    }

    textarea:focus {
      outline: none;
    }

    .controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .suggest-thumbnail {
      width: 100%;
      background-color: white;
      height: 36px;
      align-self: stretch;
      border-radius: 18px;
    }
  `;

  @property() value = "";
  @property() placeholder = "Let's take a walk";

  private onInput(event: InputEvent) {
    this.value = (event.target as HTMLInputElement).value;
    this.dispatchEvent(
      new CustomEvent("value-change", {
        detail: this.value,
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`<div class="container">
      <textarea
        id="walker-input"
        .value=${this.value}
        placeholder=${this.placeholder}
        @input=${this.onInput}
      ></textarea>
      <div class="controls">
        <button>></button>
        <div class="suggest-thumbnail"></div>
        <button>W</button>
      </div>
    </div>`;
  }
}
