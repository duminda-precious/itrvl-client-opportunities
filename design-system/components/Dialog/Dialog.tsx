import { useEffect, useId, useRef } from 'react'
import type { FormEvent, ReactNode, SyntheticEvent } from 'react'
import { Button } from '../Button/Button.tsx'
import { Icon } from '../Icon/Icon.tsx'
import './Dialog.css'

export type DialogProps = {
  /** Whether the dialog is on screen. */
  open: boolean
  /** The dialog's title. It is also its name for a screen reader. */
  title: string
  /** The name of the close control, for example "Close". The control is a round button with a cross; the name is read by a screen reader and shown as its hover tip. */
  closeLabel: string
  /** Called for the close control and for the Esc key. The screen then sets `open` to false. */
  onClose: () => void
  /** The body: text, Facts, fields or a ChoiceList. */
  children: ReactNode
  /** The buttons, the main one last. */
  actions: ReactNode
  /** Dialog/Failed: the message that the action did not happen. The dialog stays open. */
  error?: ReactNode
  /** Given, the dialog is a form (Dialog/Create): the Enter key and a submit Button call this. */
  onSubmit?: () => void
}

export function Dialog({ open, title, closeLabel, onClose, children, actions, error, onSubmit }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  // The browser's own modal dialog: it keeps focus inside, makes the page
  // behind it inert, and gives focus back to what opened it when it closes.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      // The browser puts focus on the first control. A Button, field or choice
      // marked `autoFocus` takes it instead.
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Esc asks to close; the screen decides, so the two can never disagree.
  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    onClose()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.()
  }

  const content = (
    <>
      <div className="ds-dialog__head">
        <h2 className="ds-dialog__title" id={titleId}>
          {title}
        </h2>
        <Button variant="icon" aria-label={closeLabel} onClick={onClose}>
          <Icon name="close" />
        </Button>
      </div>
      <div className="ds-dialog__body">{children}</div>
      {error ? (
        <p className="ds-dialog__error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="ds-dialog__actions">{actions}</div>
    </>
  )

  return (
    <dialog className="ds-dialog" ref={ref} aria-labelledby={titleId} onCancel={onCancel}>
      {onSubmit ? (
        <form className="ds-dialog__form" noValidate onSubmit={handleSubmit}>
          {content}
        </form>
      ) : (
        content
      )}
    </dialog>
  )
}
