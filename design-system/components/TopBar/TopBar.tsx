import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import './TopBar.css'

/** The five controls in the bar, from left to right. */
export type TopBarControl = 'menu' | 'masquerade' | 'search' | 'client' | 'details'

/** The bar's fixed words. `menu` and `search` are the names of the two icon-only buttons. */
export type TopBarWords = {
  menu: string
  masquerade: string
  search: string
  details: string
}

// The words of the client's present-day bar (owner's capture of 2026-12-08).
// "Client Details" is drawn in capitals by the style file, not typed in capitals.
const WORDS: TopBarWords = {
  menu: 'Navigation menu',
  masquerade: 'Masquerade',
  search: 'Search',
  details: 'Client Details',
}

export type TopBarProps = {
  /** The logo, at the left after the menu button. The page passes an `img` with its `alt`; it is drawn 40 px high. */
  logo: ReactNode
  /** The words of the client button, for example "Client: Claire Whitman". */
  clientLabel: string
  /** Called with the control's name when one is pressed. Left out, every control can be pressed and does nothing. */
  onPress?: (control: TopBarControl) => void
  /** Other wording for the bar's fixed words. Left out, they are today's. */
  words?: Partial<TopBarWords>
  className?: string
}

/**
 * TopBar: the client's present-day top bar, drawn as a placeholder
 * (owner, 2026-12-08; spec 002, rows 12a to 12e). A `header` across the full
 * width. Every control is a real button that can be focused and pressed; it
 * does nothing unless the page passes `onPress`.
 */
export function TopBar({ logo, clientLabel, onPress, words, className }: TopBarProps) {
  const classes = ['ds-top-bar', className].filter(Boolean).join(' ')
  const w = { ...WORDS, ...words }
  const press = (control: TopBarControl) => () => onPress?.(control)

  return (
    <header className={classes}>
      <div className="ds-top-bar__start">
        <button
          className="ds-top-bar__control ds-top-bar__control--menu"
          type="button"
          aria-label={w.menu}
          title={w.menu}
          onClick={press('menu')}
        >
          <Icon name="menu" />
        </button>
        <span className="ds-top-bar__logo">{logo}</span>
      </div>
      <div className="ds-top-bar__end">
        <button className="ds-top-bar__control" type="button" onClick={press('masquerade')}>
          <Icon name="masks" />
          <span className="ds-top-bar__words">{w.masquerade}</span>
        </button>
        <button
          className="ds-top-bar__control ds-top-bar__control--search"
          type="button"
          aria-label={w.search}
          title={w.search}
          onClick={press('search')}
        >
          <Icon name="search" />
        </button>
        <button className="ds-top-bar__control ds-top-bar__control--client" type="button" onClick={press('client')}>
          <span className="ds-top-bar__words">{clientLabel}</span>
        </button>
      </div>
      <button className="ds-top-bar__details" type="button" onClick={press('details')}>
        <Icon name="people" />
        <span className="ds-top-bar__details-words">{w.details}</span>
      </button>
    </header>
  )
}
