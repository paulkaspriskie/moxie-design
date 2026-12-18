import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useId,
  useState,
  type ReactNode,
} from 'react';

interface SegmentedControlContextValue {
  name: string;
  selectedValue: string | undefined;
  disabled: boolean;
  select: (value: string) => void;
}

const SegmentedControlContext =
  createContext<SegmentedControlContextValue | null>(null);

export interface SegmentedControlProps {
  /** Accessible name for the group, such as "View". */
  label: string;
  /** Selected value, for a controlled component. Use with `onChange`. */
  value?: string;
  /**
   * Initially selected value, for an uncontrolled component. Defaults to the
   * first enabled `<Segment>` that is a direct child.
   */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Radio group name; generated when omitted. */
  name?: string;
  disabled?: boolean;
  className?: string;
  /** `<Segment>` elements. */
  children: ReactNode;
}

/**
 * A row of mutually exclusive options, given as `<Segment>` children. Built on
 * native radio inputs, so arrow keys move the selection and screen readers
 * announce it as a group. Styles come from @moxie-design/styles, which the
 * app loads globally.
 */
export function SegmentedControl({
  label,
  value,
  defaultValue,
  onChange,
  name,
  disabled = false,
  className,
  children,
}: SegmentedControlProps) {
  const generatedName = useId();
  const [internalValue, setInternalValue] = useState(
    () => defaultValue ?? getFirstEnabledValue(children)
  );
  const isControlled = value !== undefined;

  const select = (nextValue: string) => {
    if (!isControlled) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  const classes = ['mds-segmented-control', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="radiogroup" aria-label={label}>
      <SegmentedControlContext.Provider
        value={{
          name: name ?? generatedName,
          selectedValue: isControlled ? value : internalValue,
          disabled,
          select,
        }}
      >
        {children}
      </SegmentedControlContext.Provider>
    </div>
  );
}

export interface SegmentProps {
  value: string;
  disabled?: boolean;
  /** The segment's label. */
  children: ReactNode;
}

/** One option of a `<SegmentedControl>`. */
export function Segment({ value, disabled = false, children }: SegmentProps) {
  const context = useContext(SegmentedControlContext);

  if (!context) {
    throw new Error('<Segment> must be used inside <SegmentedControl>.');
  }

  return (
    <label className="mds-segmented-control__option">
      <input
        className="mds-segmented-control__input"
        type="radio"
        name={context.name}
        value={value}
        checked={value === context.selectedValue}
        disabled={context.disabled || disabled}
        onChange={() => context.select(value)}
      />
      <span className="mds-segmented-control__label">{children}</span>
    </label>
  );
}

/**
 * Finds the value of the first enabled `<Segment>` among direct children.
 * @param {ReactNode} children the `<SegmentedControl>` children.
 *
 * @returns {string | undefined} that segment's value, if there is one.
 */
function getFirstEnabledValue(children: ReactNode) {
  for (const child of Children.toArray(children)) {
    if (
      isValidElement<SegmentProps>(child) &&
      child.type === Segment &&
      !child.props.disabled
    ) {
      return child.props.value;
    }
  }

  return undefined;
}
