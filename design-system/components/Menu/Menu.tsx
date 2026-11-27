import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import '../Button/Button.css'
import './Menu.css'

export type MenuItem = {
  id: string
  label: string
  /** Given, choosing the item follows this link. */
  href?: string
  /** Menu/Item/Unavailable: the item is shown and can be read, but cannot be chosen. */
  unavailable?: boolean
  /** Menu/Item/Current: the item that is chosen now, in a list to pick one from. */
  current?: boolean
  /** A second line: the reason an item is unavailable, or the note on the current one. */
  note?: string
}

export type MenuProps = {
  /** The words on the button: "More", or the Assigned Agent's name. */
  label: ReactNode
  /** The button's full name for a screen reader, when the words alone do not say what it is for. */
  ariaLabel?: string
  /** Menu/Actions is a list of actions. Menu/Pick is a list to pick one from, such as the agents. */
  kind: 'actions' | 'pick'
  /** The look of the button: Button/Outline or Button/Text. */
  trigger: 'outline' | 'text'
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
        onClick={() => setOpen(!open)}
        onKeyDown={onButtonKeyDown}
      >
        <span className="ds-button__label">{label}</span>
        <span className="ds-menu__mark" aria-hidden="true" />
      </button>
      <ul className="ds-menu__list" id={listId} ref={listRef} role="menu" hidden={!open} onKeyDown={onListKeyDown}>
        {items.map((item) => {
          const noteId = item.note ? `${listId}-${item.id}-note` : undefined
          const shared = {
            className: 'ds-menu__item',
            role,
            tabIndex: -1,
            'data-menu-item': '',
            'aria-checked': kind === 'pick' ? Boolean(item.current) : undefined,
            'aria-disabled': item.unavailable ? ('true' as const) : undefined,
            'aria-describedby': noteId,
          }
          const words = (
            <>
              <span className="ds-menu__label">{item.label}</span>
              {item.note ? (
                <span className="ds-menu__note" id={noteId}>
                  {item.note}
                </span>
              ) : null}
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
        })}
      </ul>
    </div>
  )
}
