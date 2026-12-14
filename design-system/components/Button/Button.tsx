import type { MouseEvent, ReactNode } from 'react'
import './Button.css'

export type ButtonVariant = 'primary' | 'soft' | 'outline' | 'text' | 'icon'

/** Only Button/Primary has a second size. Left out, every button has the one size the kit gives it. */
type ButtonLook =
  | {
      /** Button/Primary, Button/Soft, Button/Outline, Button/Text or Button/Icon. */
      variant: 'primary'
      /** Button/Primary/Medium: as tall as the outlined button, with its side padding and text size. For a main action inside a dense list, beside small buttons (owner, 2026-12-14; spec 005, row R19). Left out, the kit's main button, 44 px tall. */
      size?: 'medium'
    }
  | { variant: Exclude<ButtonVariant, 'primary'>; size?: undefined }

export type ButtonProps = ButtonLook & {
  /** The label: a short verb that says what happens. For Button/Icon, the Icon itself; give `aria-label` too. */
  children: ReactNode
  /** An Icon. It goes before the label. Not for Button/Icon. */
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
  /** The button's name for a screen reader. Always needed for Button/Icon. */
  'aria-label'?: string
  /** The browser's own hover tip. Button/Icon shows its `aria-label` as the tip when this is left out; pass `title=""` for no tip. Other variants have a tip only when this is given. */
  title?: string
  'aria-describedby'?: string
  /** For a button that folds something open and shut. */
  'aria-expanded'?: boolean
  'aria-controls'?: string
  /** For a button that switches something on and off: `true` while it is on. Not passed to a link. */
  'aria-pressed'?: boolean
}

export function Button({
  variant,
  size,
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
  title,
  'aria-describedby': ariaDescribedBy,
  'aria-expanded': ariaExpanded,
  'aria-controls': ariaControls,
  'aria-pressed': ariaPressed,
}: ButtonProps) {
  const classes = ['ds-button', `ds-button--${variant}`, size ? `ds-button--${size}` : '', className]
    .filter(Boolean)
    .join(' ')
  // An icon alone does not say what it does: Button/Icon shows its name as the browser's
  // hover tip unless the page gives a tip of its own (spec 002, UX round 1 of 2026-12-08, row 8).
  const tip = title ?? (variant === 'icon' ? ariaLabel : undefined)

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (unavailable) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  const content =
    variant === 'icon' ? (
      <span className="ds-button__icon" aria-hidden="true">
        {children}
      </span>
    ) : (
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
        title={tip}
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
      title={tip}
      aria-describedby={ariaDescribedBy}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      aria-pressed={ariaPressed}
      onClick={handleClick}
    >
      {content}
    </button>
  )
}
