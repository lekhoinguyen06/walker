import { css, html, LitElement, type CSSResultGroup } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("walker-panel")
export class WalkerPanel extends LitElement {
  static override styles = css`
    .container {
      width: 100%;
      max-width: 480px;
      position: fixed;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      background-color: white;
      padding: 8px;
      border-radius: 26px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      border: 1px solid #ccc;
    }

    button {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid #ccc;
      background-color: black;
      color: white;
      cursor: pointer;
    }

    textarea {
      resize: none;
      field-sizing: content;
      align-self: stretch;
      max-height: 120px;
      padding: 8px;
      border-radius: 16px;
      border: 1px solid #ccc;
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
      <div>
        <button>W</button>
      </div>
    </div>`;
  }
}
