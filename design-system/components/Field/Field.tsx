import { useId } from 'react'
import type { ReactNode, Ref } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import './Field.css'

export type TextFieldProps = {
  /** The field's name. Always given; `hideLabel` only hides it from sight. */
  label: string
  /** Hides the label from sight when the place of the field already says what it is. A screen reader still reads it. */
  hideLabel?: boolean
  value: string
  onChange: (value: string) => void
  /** Field/Text/Medium, or Field/Text/Large for a name that is the main line. */
  size: 'medium' | 'large'
  /** The error message, in words. Given, the field is marked as wrong. */
  error?: string
  disabled?: boolean
  autoFocus?: boolean
  ref?: Ref<HTMLInputElement>
  /** What kind of text it is: an email address or a phone number. Left out, plain text. It changes the keyboard a phone shows, not the look. */
  type?: 'text' | 'email' | 'tel'
  /** The keyboard a phone shows, where `type` alone does not say it (for example 'numeric'). */
  inputMode?: 'text' | 'email' | 'tel' | 'numeric' | 'decimal' | 'url' | 'search' | 'none'
}

export function TextField({
  label,
  hideLabel = false,
  value,
  onChange,
  size,
  error,
  disabled = false,
  autoFocus,
  ref,
  type = 'text',
  inputMode,
}: TextFieldProps) {
  const id = useId()
  const messageId = `${id}-message`
  return (
    <div className={`ds-field ds-field--${size}`}>
      {hideLabel ? null : (
        <label className="ds-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        className="ds-field__control"
        id={id}
        ref={ref}
        type={type}
        inputMode={inputMode}
        value={value}
        disabled={disabled}
        autoFocus={autoFocus}
        data-autofocus={autoFocus ? '' : undefined}
        autoComplete="off"
        aria-label={hideLabel ? label : undefined}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? messageId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p className="ds-field__message" id={messageId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export type SelectOption = { value: string; label: string }

export type SelectFieldProps = {
  label: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  disabled?: boolean
}

export function SelectField({ label, value, options, onChange, disabled = false }: SelectFieldProps) {
  const id = useId()
  return (
    <div className="ds-field ds-field--medium">
      <label className="ds-field__label" htmlFor={id}>
        {label}
      </label>
      <select
        className="ds-field__control"
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export type ReadOnlyFieldProps = {
  label: string
  /** The value, which cannot be changed here. */
  children: ReactNode
}

export function ReadOnlyField({ label, children }: ReadOnlyFieldProps) {
  return (
    <div className="ds-field ds-field--medium">
      <span className="ds-field__label">{label}</span>
      <p className="ds-field__value">{children}</p>
    </div>
  )
}

export type TextAreaFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  /** How many lines tall the box is drawn. Longer text scrolls inside it. */
  rows?: number
  /** The error message, in words. Given, the field is marked as wrong. */
  error?: string
  disabled?: boolean
}

/** Field/TextArea: several lines of text, in the look of Field/Text/Medium. */
export function TextAreaField({ label, value, onChange, rows = 3, error, disabled = false }: TextAreaFieldProps) {
  const id = useId()
  const messageId = `${id}-message`
  return (
    <div className="ds-field ds-field--medium">
      <label className="ds-field__label" htmlFor={id}>
        {label}
      </label>
      <textarea
        className="ds-field__control ds-field__control--area"
        id={id}
        rows={rows}
        value={value}
        disabled={disabled}
        autoComplete="off"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? messageId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p className="ds-field__message" id={messageId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export type DateFieldProps = {
  label: string
  /** The date as year-month-day, "2031-04-17", or "" for none. */
  value: string
  /** Called with the date as year-month-day, or "" when it is cleared. */
  onChange: (value: string) => void
  /** The error message, in words. Given, the field is marked as wrong. */
  error?: string
  disabled?: boolean
}

/** Field/Date: one date, in the look of Field/Text/Medium. The browser's own date input: how the date is written and the calendar it opens are the browser's. */
export function DateField({ label, value, onChange, error, disabled = false }: DateFieldProps) {
  const id = useId()
  const messageId = `${id}-message`
  return (
    <div className="ds-field ds-field--medium">
      <label className="ds-field__label" htmlFor={id}>
        {label}
      </label>
      <input
        className="ds-field__control"
        id={id}
        type="date"
        value={value}
        disabled={disabled}
        autoComplete="off"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? messageId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p className="ds-field__message" id={messageId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export type CheckboxOption = { value: string; label: string }

export type CheckboxGroupProps = {
  /** The name of the group, for example "Communication Preferences". */
  label: string
  /** The boxes, in order: what each stands for and the words beside it. */
  options: CheckboxOption[]
  /** The values of the boxes that are ticked. */
  value: string[]
  /** Called with the ticked values, in the order of `options`. */
  onChange: (value: string[]) => void
  disabled?: boolean
}

/** Field/CheckboxGroup: a named group of boxes, any number of which can be ticked. */
export function CheckboxGroup({ label, options, value, onChange, disabled = false }: CheckboxGroupProps) {
  const toggle = (optionValue: string, checked: boolean) => {
    onChange(
      options
        .map((option) => option.value)
        .filter((each) => (each === optionValue ? checked : value.includes(each))),
    )
  }
  return (
    <fieldset className="ds-checks" disabled={disabled}>
      <legend className="ds-field__label ds-checks__legend">{label}</legend>
      <div className="ds-checks__options">
        {options.map((option) => (
          <label className="ds-checks__option" key={option.value}>
            <span className="ds-checks__box">
              <input
                className="ds-checks__input"
                type="checkbox"
                checked={value.includes(option.value)}
                onChange={(event) => toggle(option.value, event.target.checked)}
              />
              <Icon name="check" />
            </span>
            <span className="ds-checks__words">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
