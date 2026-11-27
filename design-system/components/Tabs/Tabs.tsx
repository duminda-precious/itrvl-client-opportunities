import './Tabs.css'

export type TabItem = {
  id: string
  /** Title Case, as the short style sheet asks for tabs. */
  label: string
  /** Given, the tab is a link to another page. Left out, it is a button and `onSelect` is called. */
  href?: string
}

export type TabsProps = {
  /** What the tabs are, for a screen reader: for example "Client sections". */
  label: string
  items: TabItem[]
  /** The id of the tab whose section is on screen. */
  currentId: string
  onSelect?: (id: string) => void
  className?: string
}

export function Tabs({ label, items, currentId, onSelect, className }: TabsProps) {
  const classes = ['ds-tabs', className].filter(Boolean).join(' ')
  return (
    <nav className={classes} aria-label={label}>
      <ul className="ds-tabs__list">
        {items.map((item) => {
          const current = item.id === currentId ? 'page' : undefined
          return (
            <li key={item.id}>
              {item.href !== undefined ? (
                <a className="ds-tabs__tab" href={item.href} aria-current={current}>
                  {item.label}
                </a>
              ) : (
                <button
                  className="ds-tabs__tab"
                  type="button"
                  aria-current={current}
                  onClick={() => onSelect?.(item.id)}
                >
                  {item.label}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
