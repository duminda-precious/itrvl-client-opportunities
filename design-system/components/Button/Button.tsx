import type { MouseEvent, ReactNode } from 'react'
import './Button.css'

/** Button/Primary, Button/Soft, Button/Outline, Button/Text, Button/Icon, Button/Inline or Button/Destructive.
    Button/Inline (since 2026-12-16; spec 006, Revision 1, row R3) is a button inside a line of
    text: no fill, no edge, the line's own type and colour, underlined. Put it in the sentence;
    it takes no `icon`.
    Button/Destructive (since 2026-12-23; spec 009, "The confirm window") is a main button in the
    kit's Danger red, for the last button of a confirm that cannot be taken back. It has one size,
    so it is always written with `size="medium"`. */
export type ButtonVariant = 'primary' | 'soft' | 'outline' | 'text' | 'icon' | 'inline' | 'destructive'

/** Only Button/Primary and Button/Text have a second size. Left out, every button has the one size the kit gives it.
    Button/Destructive has the medium size only, and must name it. */
type ButtonLook =
  | {
      /** Button/Primary or Button/Text: the two variants that can take `size`. */
      variant: 'primary' | 'text'
      /** The outlined button's height, 34 px, for a button that sits beside 34 px buttons.
          Button/Primary/Medium: as tall as the outlined button, with its side padding and text size too. For a main action in a dense list (owner, 2026-12-14; spec 005, row R19) and, since 2026-12-17, for any main button that stands beside an outlined one: a dialog's pair, the save bar (the lead's judgment; spec 007, row C2; ledger F-81). Left out, the kit's main button, 44 px tall: for a main button that stands alone.
          Button/Text/Medium: as tall as the outlined button and nothing else of it; its side padding, words and corners are Button/Text's own. For a text button beside an Outline or a medium Primary, so its hover fill is as tall as theirs (owner, 2026-12-17; ledger F-80; spec 005, Revision 6, row R22). Left out, the kit's text button, 32 px tall. */
      size?: 'medium'
    }
  | {
      /** Button/Destructive/Medium: a main button in the kit's Danger red with white words, for an action that cannot be taken back. The last button of a confirm window, beside an outlined one that backs out (spec 009; approved by the owner, 2026-12-23). Only there. */
      variant: 'destructive'
      /** Always given: 34 px tall, the height, side padding and text size of Button/Primary/Medium and of the outlined button beside it. There is no 44 px red button, so leaving it out is a type error. */
      size: 'medium'
    }
  | {
      /** Button/Soft, Button/Outline, Button/Icon or Button/Inline: one size each, so no `size`. */
      variant: Exclude<ButtonVariant, 'primary' | 'text' | 'destructive'>
      size?: undefined
    }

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
