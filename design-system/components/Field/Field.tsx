import { useId } from 'react'
import type { ReactNode, Ref } from 'react'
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
        type="text"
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
