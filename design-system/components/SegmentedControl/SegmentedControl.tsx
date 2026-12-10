import './SegmentedControl.css'

export type SegmentedOption = {
  id: string
  /** The words on the choice. */
  label: string
}

export type SegmentedControlProps = {
  /** What is being chosen, for a screen reader: "Sample client". */
  label: string
  /** Two to four choices. */
  options: SegmentedOption[]
  /** The id of the current choice. One is always current. */
  value: string
  /** Called when another choice is pressed. Not called for the current one. */
  onChange: (id: string) => void
  className?: string
}

export function SegmentedControl({ label, options, value, onChange, className }: SegmentedControlProps) {
  const classes = ['ds-segmented', className].filter(Boolean).join(' ')
  return (
    <div className={classes} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          className="ds-segmented__option"
          type="button"
          aria-pressed={option.id === value}
          onClick={() => {
            if (option.id !== value) onChange(option.id)
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
