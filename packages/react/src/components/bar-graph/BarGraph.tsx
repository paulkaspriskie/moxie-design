import { useEffect, useRef, useState } from 'react';
import {
  BAR_GRAPH_WIDTH,
  getBarGraphLayout,
  type BarGraphDataset,
  type BarGraphOrientation,
} from './layout';

export type { BarGraphDataset, BarGraphOrientation };

export interface BarGraphProps {
  /** One label per group of bars (a category on the axis). */
  labels: string[];
  /** One dataset per bar in each group; `values` line up with `labels`. */
  datasets: BarGraphDataset[];
  /** Height of the SVG viewBox. Width is fixed at 800 and scales to fit. */
  height?: number;
  orientation?: BarGraphOrientation;
}

/**
 * Grouped bar graph drawn as a responsive SVG, with a legend.
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function BarGraph({
  labels,
  datasets,
  height = 300,
  orientation = 'vertical',
}: BarGraphProps) {
  // Track the rendered SVG width to compensate for text scaling.
  const svgRef = useRef<SVGSVGElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const svg = svgRef.current;

    if (!svg) return;

    const updateScale = () => {
      const renderedWidth = svg.getBoundingClientRect().width;

      if (renderedWidth > 0) {
        setScale(renderedWidth / BAR_GRAPH_WIDTH);
      }
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);

    observer.observe(svg);

    return () => observer.disconnect();
  }, []);

  const layout = getBarGraphLayout({
    labels,
    datasets,
    height,
    orientation,
    scale,
  });

  return (
    <div className={`mds-bar-graph mds-bar-graph--${orientation}`}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        role="img"
        aria-label="Bar graph"
      >
        <line className="mds-bar-graph__baseline" {...layout.baseline} />
        <line className="mds-bar-graph__border" {...layout.border} />

        {layout.groups.map(({ key, bars, label }) => (
          <g key={key}>
            {bars.map((bar) => (
              <rect
                key={bar.key}
                x={bar.x}
                y={bar.y}
                width={bar.width}
                height={bar.height}
                fill={bar.color}
                rx={2}
              >
                <title>{bar.title}</title>
              </rect>
            ))}

            <text
              x={label.x}
              y={label.y}
              textAnchor={label.anchor}
              dominantBaseline={label.baseline}
              className="mds-bar-graph__label"
              style={{ fontSize: `${layout.fontSize}px` }}
            >
              {label.text}
            </text>
          </g>
        ))}
      </svg>

      <div className="mds-bar-graph__legend">
        {datasets.map(({ label, color }, index) => (
          <div key={`${label}-${index}`} className="mds-bar-graph__legend-item">
            <span
              className="mds-bar-graph__legend-color"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
