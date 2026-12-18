import { Children, isValidElement, type ReactNode } from 'react';

export interface PercentBarSegmentProps {
  label: string;
  value: number;
  color: string;
}

/**
 * One segment of a `<PercentBar>`. It renders nothing itself: the parent
 * reads every segment's value to size the bar.
 */
export const PercentBarSegment: (props: PercentBarSegmentProps) => null = () =>
  null;

export interface PercentBarProps {
  /** Track height in pixels. */
  height?: number;
  showLabels?: boolean;
  /** `<PercentBarSegment>` elements, as direct children. */
  children: ReactNode;
}

/**
 * Horizontal bar split into segments sized by their share of the total,
 * given as `<PercentBarSegment>` children.
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function PercentBar({
  height = 10,
  showLabels = false,
  children,
}: PercentBarProps) {
  const segments = Children.toArray(children).flatMap((child) =>
    isValidElement<PercentBarSegmentProps>(child) &&
    child.type === PercentBarSegment
      ? [child.props]
      : []
  );
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);

  if (total <= 0) {
    return null;
  }

  const withPercentages = segments.map((segment) => ({
    ...segment,
    percentage: (segment.value / total) * 100,
  }));
  const summary = withPercentages
    .map(({ label, percentage }) => `${label}: ${percentage.toFixed(1)}%`)
    .join(', ');

  return (
    <div className="mds-percent-bar">
      <div
        className="mds-percent-bar__track"
        style={{ height }}
        role="img"
        aria-label={summary}
      >
        {withPercentages.map(({ label, color, percentage }, index) =>
          percentage > 0 ? (
            <div
              key={`${label}-${index}`}
              className="mds-percent-bar__segment"
              style={{ width: `${percentage}%`, backgroundColor: color }}
              title={`${label}: ${percentage.toFixed(1)}%`}
            />
          ) : null
        )}
      </div>

      {showLabels && (
        <div className="mds-percent-bar__legend">
          {segments.map(({ label, color }, index) => (
            <div
              key={`${label}-${index}`}
              className="mds-percent-bar__legend-item"
            >
              <span
                className="mds-percent-bar__legend-color"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
