import { LitElement, css, html, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import segmentedControlStyles from '@moxie-design/styles/components/segmented-control.css.js';
import './segment';

interface SegmentData {
  value: string;
  label: string;
  disabled: boolean;
}

/**
 * A row of mutually exclusive options, given as `<mds-segment>` children.
 * Built on native radio inputs, so arrow keys move the selection and screen
 * readers announce it as a group. Renders the shared `.mds-segmented-control`
 * markup inside its shadow root.
 *
 * Fires `change` (bubbling, crossing shadow roots) with `detail.value` when
 * the user picks a segment; `value` is updated before the event fires.
 */
@customElement('mds-segmented-control')
export class MdsSegmentedControl extends LitElement {
  static override styles = [
    unsafeCSS(segmentedControlStyles),
    css`
      :host {
        display: inline-block;
      }
    `,
  ];

  /** Accessible name for the group, such as "View". */
  @property() label = '';

  /** Selected value. Defaults to the first enabled segment. */
  @property({ reflect: true }) value = '';

  @property({ type: Boolean, reflect: true }) disabled = false;

  // Re-render when segments are added, removed, relabelled or changed.
  private segmentObserver = new MutationObserver(() => this.requestUpdate());

  override connectedCallback() {
    super.connectedCallback();
    this.segmentObserver.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['value', 'disabled'],
    });
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.segmentObserver.disconnect();
  }

  private get segments(): SegmentData[] {
    return Array.from(
      this.querySelectorAll(':scope > mds-segment'),
      (segment) => ({
        value: segment.getAttribute('value') ?? '',
        label: segment.textContent?.trim() ?? '',
        disabled: segment.hasAttribute('disabled'),
      })
    );
  }

  private select(value: string) {
    this.value = value;
    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { value },
        bubbles: true,
        composed: true,
      })
    );
  }

  override render() {
    const segments = this.segments;
    const selectedValue =
      this.value || segments.find((segment) => !segment.disabled)?.value;

    return html`
      <div
        class="mds-segmented-control"
        role="radiogroup"
        aria-label=${this.label}
      >
        ${segments.map(
          (segment) => html`
            <label class="mds-segmented-control__option">
              <input
                class="mds-segmented-control__input"
                type="radio"
                name="segmented-control"
                .value=${segment.value}
                .checked=${segment.value === selectedValue}
                ?disabled=${this.disabled || segment.disabled}
                @change=${() => this.select(segment.value)}
              />
              <span class="mds-segmented-control__label">${segment.label}</span>
            </label>
          `
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-segmented-control': MdsSegmentedControl;
  }
}
