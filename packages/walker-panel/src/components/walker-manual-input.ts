import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";
import { pushAction } from "walker-dom";
import { unoHost } from "../styles/uno-host";

@customElement("walker-manual-input")
export class WalkerManualInput extends LitElement {
  private handleKeyDown(e: KeyboardEvent) {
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
  }

  render() {
    return html`
      <textarea
        id="walker-panel-manual-input-textarea"
        class="h-16 w-full rounded-none py-1 px-2 outline-none resize-none scrollbar-thin"
        placeholder="Input raw Action JSON"
        rows="1"
        field-sizing-content
        @keydown=${this.handleKeyDown}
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
    "walker-manual-input": WalkerManualInput;
  }
}
