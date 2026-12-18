import { LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * One segment of an `<mds-percent-bar>`. It renders nothing itself: the parent
 * reads every segment's value to size the bar.
 */
@customElement('mds-percent-bar-segment')
export class MdsPercentBarSegment extends LitElement {
  @property({ reflect: true }) label = '';

  @property({ type: Number, reflect: true }) value = 0;

  @property({ reflect: true }) color = '';
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-percent-bar-segment': MdsPercentBarSegment;
  }
}
