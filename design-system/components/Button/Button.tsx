import type { MouseEvent, ReactNode } from 'react'
import './Button.css'

export type ButtonVariant = 'primary' | 'soft' | 'outline' | 'text'

export type ButtonProps = {
  /** Button/Primary, Button/Soft, Button/Outline or Button/Text. */
  variant: ButtonVariant
  /** The label: a short verb that says what happens. */
  children: ReactNode
  /** An outlined line icon. It goes before the label. */
  icon?: ReactNode
  /** The action cannot be used now. The button stays focusable; say why beside it. */
  unavailable?: boolean
  /** Given, the button is a link that leaves the page. */
  href?: string
  type?: 'button' | 'submit'
  onClick?: (event: MouseEvent<HTMLElement>) => void
  autoFocus?: boolean
  id?: string
  className?: string
  'aria-label'?: string
  'aria-describedby'?: string
}

export function Button({
  variant,
  children,
  icon,
  unavailable = false,
  href,
  type = 'button',
  onClick,
  autoFocus,
  id,
  className,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
}: ButtonProps) {
  const classes = ['ds-button', `ds-button--${variant}`, className].filter(Boolean).join(' ')

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (unavailable) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  const content = (
    <>
      {icon ? (
        <span className="ds-button__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="ds-button__label">{children}</span>
    </>
  )

  if (href !== undefined) {
    return (
      <a
        id={id}
        className={classes}
        // An unavailable link has no destination, so it cannot be followed.
        href={unavailable ? undefined : href}
        role={unavailable ? 'link' : undefined}
        tabIndex={unavailable ? 0 : undefined}
        aria-disabled={unavailable ? 'true' : undefined}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        onClick={handleClick}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      id={id}
      className={classes}
      type={type}
      autoFocus={autoFocus}
      data-autofocus={autoFocus ? '' : undefined}
      aria-disabled={unavailable ? 'true' : undefined}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      onClick={handleClick}
    >
      {content}
    </button>
  )
}
