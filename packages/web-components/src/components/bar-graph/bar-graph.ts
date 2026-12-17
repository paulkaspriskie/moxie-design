import { LitElement, css, html, svg, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import barGraphStyles from '@moxie-design/styles/components/bar-graph.css.js';
import {
  BAR_GRAPH_WIDTH,
  getBarGraphLayout,
  type BarGraphDataset,
  type BarGraphOrientation,
} from './layout';

export type { BarGraphDataset, BarGraphOrientation };

/**
 * Grouped bar graph drawn as a responsive SVG, with a legend.
 * Renders the shared `.mds-bar-graph` markup inside its shadow root.
 *
 * Set `labels` and `datasets` as properties (`el.datasets = [...]`), or as
 * JSON attributes in plain HTML.
 */
@customElement('mds-bar-graph')
export class MdsBarGraph extends LitElement {
  static override styles = [
    unsafeCSS(barGraphStyles),
    css`
      :host {
        display: block;
        min-width: 0;
      }
    `,
  ];

  /** One label per group of bars (a category on the axis). */
  @property({ type: Array }) labels: string[] = [];

  /** One dataset per bar in each group; `values` line up with `labels`. */
  @property({ type: Array }) datasets: BarGraphDataset[] = [];

  /** Height of the SVG viewBox. Width is fixed at 800 and scales to fit. */
  @property({ type: Number }) height = 300;

  @property({ reflect: true }) orientation: BarGraphOrientation = 'vertical';

  /** Rendered SVG width divided by the viewBox width. */
  @state() private scale = 1;

  // Track the rendered SVG width to compensate for text scaling.
  private resizeObserver = new ResizeObserver(([entry]) => {
    const renderedWidth = entry?.contentRect.width ?? 0;

    if (renderedWidth > 0) {
      this.scale = renderedWidth / BAR_GRAPH_WIDTH;
    }
  });

  override connectedCallback() {
    super.connectedCallback();

    // Re-observe when the element is moved in the DOM after its first render.
    if (this.hasUpdated) this.observeSvg();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.resizeObserver.disconnect();
  }

  override firstUpdated() {
    this.observeSvg();
  }

  private observeSvg() {
    const svgElement = this.renderRoot.querySelector('svg');

    if (svgElement) this.resizeObserver.observe(svgElement);
  }

  override render() {
    const layout = getBarGraphLayout({
      labels: this.labels,
      datasets: this.datasets,
      height: this.height,
      orientation: this.orientation,
      scale: this.scale,
    });
    const line = (
      className: string,
      { x1, y1, x2, y2 }: typeof layout.border
    ) =>
      svg`<line class=${className} x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>`;

    return html`
      <div class="mds-bar-graph mds-bar-graph--${this.orientation}">
        <svg
          viewBox="0 0 ${layout.width} ${layout.height}"
          role="img"
          aria-label="Bar graph"
        >
          ${line('mds-bar-graph__baseline', layout.baseline)}
          ${line('mds-bar-graph__border', layout.border)}
          ${layout.groups.map(
            ({ bars, label }) => svg`
              <g>
                ${bars.map(
                  (bar) => svg`
                    <rect
                      x=${bar.x}
                      y=${bar.y}
                      width=${bar.width}
                      height=${bar.height}
                      fill=${bar.color}
                      rx="2"
                    >
                      <title>${bar.title}</title>
                    </rect>
                  `
                )}
                <text
                  x=${label.x}
                  y=${label.y}
                  text-anchor=${label.anchor}
                  dominant-baseline=${label.baseline}
                  class="mds-bar-graph__label"
                  style=${styleMap({ fontSize: `${layout.fontSize}px` })}
                >
                  ${label.text}
                </text>
              </g>
            `
          )}
        </svg>

        <div class="mds-bar-graph__legend">
          ${this.datasets.map(
            ({ label, color }) => html`
              <div class="mds-bar-graph__legend-item">
                <span
                  class="mds-bar-graph__legend-color"
                  style=${styleMap({ backgroundColor: color })}
                  aria-hidden="true"
                ></span>
                <span>${label}</span>
              </div>
            `
          )}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mds-bar-graph': MdsBarGraph;
  }
}
