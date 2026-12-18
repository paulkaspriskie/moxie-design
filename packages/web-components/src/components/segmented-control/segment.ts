import { LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * One option of an `<mds-segmented-control>`; its text content is the label.
 *
 * Like `<option>` in a `<select>`, it renders nothing itself: the parent reads
 * its segments and draws them, so all radios share one group and the native
 * arrow-key behavior works.
 */
@customElement('mds-segment')
export class MdsSegment extends LitElement {
  @property({ reflect: true }) value = '';

  @property({ type: Boolean, reflect: true }) disabled = false;
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-segment': MdsSegment;
  }
}
