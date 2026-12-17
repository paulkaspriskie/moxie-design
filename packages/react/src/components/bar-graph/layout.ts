/**
 * Bar graph geometry, kept free of any framework so React and the web
 * component draw identical graphs.
 *
 * Keep this file identical in packages/react and packages/web-components.
 */

export interface BarGraphDataset {
  label: string;
  color: string;
  values: number[];
}

export type BarGraphOrientation = 'vertical' | 'horizontal';

/** Width of the SVG viewBox. The SVG scales to fit its container. */
export const BAR_GRAPH_WIDTH = 800;

/** Rendered label size in pixels, kept constant however the SVG scales. */
const LABEL_FONT_SIZE = 14;

export interface BarGraphLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface BarGraphBar {
  key: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  /** Tooltip and accessible name, such as "Revenue, Q1: 120". */
  title: string;
}

export interface BarGraphGroup {
  key: string;
  bars: BarGraphBar[];
  label: {
    text: string;
    x: number;
    y: number;
    anchor: 'middle' | 'end';
    baseline: 'auto' | 'middle';
  };
}

export interface BarGraphLayout {
  width: number;
  height: number;
  fontSize: number;
  baseline: BarGraphLine;
  border: BarGraphLine;
  groups: BarGraphGroup[];
}

export interface BarGraphLayoutOptions {
  labels: string[];
  datasets: BarGraphDataset[];
  height: number;
  orientation: BarGraphOrientation;
  /** Rendered SVG width divided by BAR_GRAPH_WIDTH. */
  scale: number;
}

/**
 * Computes every line, bar and label position for a bar graph.
 * @param {BarGraphLayoutOptions} options the graph's data and size.
 *
 * @returns {BarGraphLayout} positions in viewBox units.
 */
export function getBarGraphLayout({
  labels,
  datasets,
  height,
  orientation,
  scale,
}: BarGraphLayoutOptions): BarGraphLayout {
  const width = BAR_GRAPH_WIDTH;
  const vertical = orientation === 'vertical';

  // Compensate for SVG scaling so labels render at a constant size.
  const fontSize = LABEL_FONT_SIZE / scale;

  const padding = {
    top: 20,
    right: 0,
    bottom: vertical ? 40 / scale : 40,
    left: vertical ? 0 : 100,
  };

  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const allValues = datasets.flatMap((dataset) => dataset.values);
  const maxValue = Math.max(0, ...allValues);
  const minValue = Math.min(0, ...allValues);
  const range = maxValue - minValue || 1;

  const zeroX = padding.left + (Math.abs(minValue) / range) * chartWidth;
  const zeroY = padding.top + (maxValue / range) * chartHeight;

  const groupWidth = (vertical ? chartWidth : chartHeight) / labels.length;
  const barWidth = groupWidth / (datasets.length + 1);

  const getBarLength = (value: number) =>
    (Math.abs(value) / range) * (vertical ? chartHeight : chartWidth);

  const groups = labels.map((label, labelIndex): BarGraphGroup => {
    const groupStart =
      (vertical ? padding.left : padding.top) + labelIndex * groupWidth;

    const bars = datasets.map((dataset, datasetIndex): BarGraphBar => {
      const value = dataset.values[labelIndex] ?? 0;
      const length = getBarLength(value);
      const offset =
        (groupWidth - datasets.length * barWidth) / 2 + datasetIndex * barWidth;
      const common = {
        key: `${dataset.label}-${datasetIndex}`,
        color: dataset.color,
        title: `${dataset.label}, ${label}: ${value}`,
      };

      return vertical
        ? {
            ...common,
            x: groupStart + offset,
            y: value >= 0 ? zeroY - length : zeroY,
            width: barWidth * 0.8,
            height: length,
          }
        : {
            ...common,
            x: value >= 0 ? zeroX : zeroX - length,
            y: groupStart + offset,
            width: length,
            height: barWidth * 0.8,
          };
    });

    return {
      key: `${label}-${labelIndex}`,
      bars,
      label: vertical
        ? {
            text: label,
            x: groupStart + groupWidth / 2,
            y: height - 12 / scale,
            anchor: 'middle',
            baseline: 'auto',
          }
        : {
            text: label,
            x: padding.left - 10,
            y: groupStart + groupWidth / 2,
            anchor: 'end',
            baseline: 'middle',
          },
    };
  });

  return {
    width,
    height,
    fontSize,
    baseline: vertical
      ? { x1: padding.left, y1: zeroY, x2: width - padding.right, y2: zeroY }
      : { x1: zeroX, y1: 0, x2: zeroX, y2: height },
    border: { x1: 0, y1: padding.top, x2: 0, y2: height - padding.bottom },
    groups,
  };
}
