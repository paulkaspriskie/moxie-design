export interface LoaderProps {
  /** Width and height of the dots graphic, in pixels. */
  size?: number;
  /** Accessible name announced to screen readers. */
  label?: string;
  /** Fill the container and center the dots, for loading a whole section. */
  centered?: boolean;
  className?: string;
}

/**
 * Three pulsing dots that show something is loading.
 * Styles come from @moxie-design/styles, which the app loads globally.
 */
export function Loader({
  size = 24,
  label = 'Loading',
  centered = false,
  className,
}: LoaderProps) {
  const classes = ['mds-loader', centered && 'mds-loader--centered', className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} role="status" aria-label={label}>
      <svg
        className="mds-loader__icon"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="mds-loader__dot" cx="4" cy="12" r="3" />
        <circle className="mds-loader__dot" cx="12" cy="12" r="3" />
        <circle className="mds-loader__dot" cx="20" cy="12" r="3" />
      </svg>
    </span>
  );
}
