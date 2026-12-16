import { Button } from '../Button/Button.tsx'
import './SaveBar.css'

export type SaveBarProps = {
  /** What the bar says, in one short sentence: "You have unsaved changes". */
  message: string
  /** The words on the button that puts everything back: "Cancel". */
  cancelLabel: string
  /** The words on the main button: "Save". */
  saveLabel: string
  onCancel: () => void
  onSave: () => void
}

/**
 * SaveBar: a bar at the foot of the area that scrolls, shown by the screen
 * while there are changes not yet saved. The screen puts it on the page and
 * takes it away; the bar holds no state.
 */
export function SaveBar({ message, cancelLabel, saveLabel, onCancel, onSave }: SaveBarProps) {
  return (
    <div className="ds-save-bar">
      {/* role="status": a screen reader reads the message when the bar appears,
          without taking focus away from the field being typed in. */}
      <p className="ds-save-bar__message" role="status">
        {message}
      </p>
      <div className="ds-save-bar__actions">
        <Button variant="outline" onClick={onCancel}>
          {cancelLabel}
        </Button>
        {/* Button/Primary/Medium, 34 px, as tall as the outlined Cancel beside
            it. Since 2026-12-17 (spec 007, row C2; ledger F-81): a main button
            that stands beside an outlined button takes the medium size. The
            lead's judgment, not the owner's pick. Was Button/Primary, 44 px. */}
        <Button variant="primary" size="medium" onClick={onSave}>
          {saveLabel}
        </Button>
      </div>
    </div>
  )
}
