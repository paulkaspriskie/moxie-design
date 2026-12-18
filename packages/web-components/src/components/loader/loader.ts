import { LitElement, css, html, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import loaderStyles from '@moxie-design/styles/components/loader.css.js';

/**
 * Three pulsing dots that show something is loading.
 * Renders the shared `.mds-loader` markup inside its shadow root. The dots
 * use currentColor, which inherits through the shadow root from the page.
 */
@customElement('mds-loader')
export class MdsLoader extends LitElement {
  static override styles = [
    unsafeCSS(loaderStyles),
    css`
      :host {
        display: inline-block;
      }

      :host([centered]) {
        display: block;
      }
    `,
  ];

  /** Width and height of the dots graphic, in pixels. */
  @property({ type: Number }) size = 24;

  /** Accessible name announced to screen readers. */
  @property() label = 'Loading';

  /** Fill the container and center the dots, for loading a whole section. */
  @property({ type: Boolean, reflect: true }) centered = false;

  override render() {
    const classes = {
      'mds-loader': true,
      'mds-loader--centered': this.centered,
    };

    return html`
      <span class=${classMap(classes)} role="status" aria-label=${this.label}>
        <svg
          class="mds-loader__icon"
          width=${this.size}
          height=${this.size}
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <circle class="mds-loader__dot" cx="4" cy="12" r="3"></circle>
          <circle class="mds-loader__dot" cx="12" cy="12" r="3"></circle>
          <circle class="mds-loader__dot" cx="20" cy="12" r="3"></circle>
        </svg>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-loader': MdsLoader;
  }
}
