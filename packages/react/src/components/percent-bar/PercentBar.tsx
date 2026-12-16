export interface PercentBarSegment {
  label: string;
  value: number;
  color: string;
}

export interface PercentBarProps {
  segments: PercentBarSegment[];
  /** Track height in pixels. */
  height?: number;
  showLabels?: boolean;
}

/**
 * Horizontal bar split into segments sized by their share of the total.
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function PercentBar({
  segments,
  height = 10,
  showLabels = false,
}: PercentBarProps) {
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
