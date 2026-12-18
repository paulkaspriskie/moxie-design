import { LitElement, css, html, nothing, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import percentBarStyles from '@moxie-design/styles/components/percent-bar.css.js';

import './percent-bar-segment';

interface SegmentData {
  label: string;
  value: number;
  color: string;
}

/**
 * Horizontal bar split into segments sized by their share of the total,
 * given as `<mds-percent-bar-segment>` children. Renders the shared
 * `.mds-percent-bar` markup inside its shadow root.
 */
@customElement('mds-percent-bar')
export class MdsPercentBar extends LitElement {
  static override styles = [
    unsafeCSS(percentBarStyles),
    css`
      :host {
        display: block;
      }
    `,
  ];

  /** Track height in pixels. */
  @property({ type: Number }) height = 10;

  @property({ type: Boolean, attribute: 'show-labels' }) showLabels = false;

  // Re-render when segments are added, removed or changed.
  private segmentObserver = new MutationObserver(() => this.requestUpdate());

  override connectedCallback() {
    super.connectedCallback();
    this.segmentObserver.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['label', 'value', 'color'],
    });
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.segmentObserver.disconnect();
  }

  private get segments(): SegmentData[] {
    return Array.from(
      this.querySelectorAll(':scope > mds-percent-bar-segment'),
      (segment) => ({
        label: segment.getAttribute('label') ?? '',
        value: Number(segment.getAttribute('value')) || 0,
        color: segment.getAttribute('color') ?? '',
      })
    );
  }

  override render() {
    const segments = this.segments;
    const total = segments.reduce((sum, segment) => sum + segment.value, 0);

    if (total <= 0) {
      return nothing;
    }

    const withPercentages = segments.map((segment) => ({
      ...segment,
      percentage: (segment.value / total) * 100,
    }));
    const summary = withPercentages
      .map(({ label, percentage }) => `${label}: ${percentage.toFixed(1)}%`)
      .join(', ');

    return html`
      <div class="mds-percent-bar">
        <div
          class="mds-percent-bar__track"
          style=${styleMap({ height: `${this.height}px` })}
          role="img"
          aria-label=${summary}
        >
          ${withPercentages.map(({ label, color, percentage }) =>
            percentage > 0
              ? html`<div
                  class="mds-percent-bar__segment"
                  style=${styleMap({
                    width: `${percentage}%`,
                    backgroundColor: color,
                  })}
                  title=${`${label}: ${percentage.toFixed(1)}%`}
                ></div>`
              : nothing
          )}
        </div>

        ${
          this.showLabels
            ? html`
                <div class="mds-percent-bar__legend">
                  ${segments.map(
                    ({ label, color }) => html`
                      <div class="mds-percent-bar__legend-item">
                        <span
                          class="mds-percent-bar__legend-color"
                          style=${styleMap({ backgroundColor: color })}
                          aria-hidden="true"
                        ></span>
                        <span>${label}</span>
                      </div>
                    `
                  )}
                </div>
              `
            : nothing
        }
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-percent-bar': MdsPercentBar;
  }
}
