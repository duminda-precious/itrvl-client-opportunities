import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import '../Button/Button.css'
import './Menu.css'

export type MenuItem = {
  id: string
  label: string
  /** An Icon, drawn before the label. */
  icon?: ReactNode
  /** Given, choosing the item follows this link. */
  href?: string
  /** Menu/Item/Destructive: an action that removes something. It is drawn in red, and the menu puts it last, under a divider. */
  destructive?: boolean
  /** Menu/Item/Unavailable: the item is shown and can be read, but cannot be chosen. */
  unavailable?: boolean
  /** Menu/Item/Current: the item that is chosen now, in a list to pick one from. */
  current?: boolean
  /** A second line: the reason an item is unavailable, or the note on the current one. */
  note?: string
}

export type MenuProps = {
  /** What is on the button. For `outline` and `text`: the words, such as "More". For `icon`: an Icon, such as the three dots. */
  label: ReactNode
  /** The button's full name for a screen reader. Always needed with `trigger="icon"`, where it is also the button's hover tip. */
  ariaLabel?: string
  /** Menu/Actions is a list of actions. Menu/Pick is a list to pick one from. */
  kind: 'actions' | 'pick'
  /** The look of the button: Button/Outline or Button/Text with words and a small arrow, or Button/Icon, round, with no arrow. */
  trigger: 'outline' | 'text' | 'icon'
  /** Which edge of the button the list lines up with. */
  align: 'start' | 'end'
  items: MenuItem[]
  onSelect?: (id: string) => void
  className?: string
}

export function Menu({ label, ariaLabel, kind, trigger, align, items, onSelect, className }: MenuProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()

  const itemElements = () =>
    Array.from(listRef.current?.querySelectorAll<HTMLElement>('[data-menu-item]') ?? [])

  const close = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) buttonRef.current?.focus()
  }

  // Opening moves focus to the first item. A press outside the menu closes it.
  useEffect(() => {
    if (!open) return
    itemElements()[0]?.focus()
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const move = (step: number | 'first' | 'last') => {
    const elements = itemElements()
    if (elements.length === 0) return
    const at = elements.indexOf(document.activeElement as HTMLElement)
    let next = 0
    if (step === 'first') next = 0
    else if (step === 'last') next = elements.length - 1
    else next = (at + step + elements.length) % elements.length
    elements[next]?.focus()
  }

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        move(1)
        break
      case 'ArrowUp':
        event.preventDefault()
        move(-1)
        break
      case 'Home':
        event.preventDefault()
        move('first')
        break
      case 'End':
        event.preventDefault()
        move('last')
        break
      case 'Escape':
        event.preventDefault()
        event.stopPropagation()
        close(true)
        break
      case 'Tab':
        setOpen(false)
        break
      default:
        break
    }
  }

  const onButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' && !open) {
      event.preventDefault()
      setOpen(true)
    }
  }

  const choose = (item: MenuItem) => {
    if (item.unavailable || item.current) return
    onSelect?.(item.id)
    close(true)
  }

  const classes = ['ds-menu', `ds-menu--${align}`, className].filter(Boolean).join(' ')
  const role = kind === 'pick' ? 'menuitemradio' : 'menuitem'

  // The kit's rule: a destructive item is last, under a divider.
  const ordinary = items.filter((item) => !item.destructive)
  const destructive = items.filter((item) => item.destructive)

  const renderItem = (item: MenuItem) => {
    const noteId = item.note ? `${listId}-${item.id}-note` : undefined
    const shared = {
      className: item.destructive ? 'ds-menu__item ds-menu__item--destructive' : 'ds-menu__item',
      role,
      tabIndex: -1,
      'data-menu-item': '',
      'aria-checked': kind === 'pick' ? Boolean(item.current) : undefined,
      'aria-disabled': item.unavailable ? ('true' as const) : undefined,
      'aria-describedby': noteId,
    }
    const words = (
      <>
        {item.icon ? (
          <span className="ds-menu__icon" aria-hidden="true">
            {item.icon}
          </span>
        ) : null}
        <span className="ds-menu__words">
          <span className="ds-menu__label">{item.label}</span>
          {item.note ? (
            <span className="ds-menu__note" id={noteId}>
              {item.note}
            </span>
          ) : null}
        </span>
      </>
    )
    return (
      <li key={item.id} role="none">
        {item.href !== undefined && !item.unavailable && !item.current ? (
          <a {...shared} href={item.href} onClick={() => choose(item)}>
            {words}
          </a>
        ) : (
          <button {...shared} type="button" onClick={() => choose(item)}>
            {words}
          </button>
        )}
      </li>
    )
  }

  return (
    <div className={classes} ref={rootRef}>
      <button
        ref={buttonRef}
        className={`ds-button ds-button--${trigger}`}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        // An icon alone does not say what it does: the round button shows its name as the
        // browser's hover tip, as Button/Icon does (spec 002, UX round 1 of 2026-12-08, row 8).
        title={trigger === 'icon' ? ariaLabel : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={onButtonKeyDown}
      >
        {trigger === 'icon' ? (
          <span className="ds-button__icon" aria-hidden="true">
            {label}
          </span>
        ) : (
          <>
            <span className="ds-button__label">{label}</span>
            <span className="ds-menu__mark" aria-hidden="true">
              <Icon name="chevron-down" />
            </span>
          </>
        )}
      </button>
      <ul className="ds-menu__list" id={listId} ref={listRef} role="menu" hidden={!open} onKeyDown={onListKeyDown}>
        {ordinary.map(renderItem)}
        {ordinary.length > 0 && destructive.length > 0 ? <li className="ds-menu__divider" role="separator" /> : null}
        {destructive.map(renderItem)}
      </ul>
    </div>
  )
}
