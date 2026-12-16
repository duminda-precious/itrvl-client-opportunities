import { Button } from '@ds/components/Button/Button.tsx'
import { Dialog } from '@ds/components/Dialog/Dialog.tsx'
import { ReadOnlyField, SelectField, TextField } from '@ds/components/Field/Field.tsx'
import { words } from './words.ts'

// The dialog stays on the page and is opened by giving it a name to edit.
// That way the browser gives focus back to the button that opened it.
// Making an itinerary the lead, or inactive, no longer asks first (spec 002):
// it happens at once, with a notice and Undo.

export type NewOpportunityDialogProps = {
  /** The name as typed so far. Null while the dialog is closed. */
  name: string | null
  clientName: string
  onChange: (name: string) => void
  onCancel: () => void
  onCreate: () => void
}

/** New Opportunity: the name, and the client shown as fixed text. */
export function NewOpportunityDialog({ name, clientName, onChange, onCancel, onCreate }: NewOpportunityDialogProps) {
  const nameIsEmpty = name !== null && name.trim() === ''
  return (
    <Dialog
      open={name !== null}
      title={words.newOpportunityTitle}
      closeLabel={words.close}
      onClose={onCancel}
      onSubmit={onCreate}
      actions={
        <>
          <Button variant="outline" onClick={onCancel}>
            {words.cancel}
          </Button>
          <Button variant="primary" size="medium" type="submit" unavailable={nameIsEmpty}>
            {words.create}
          </Button>
        </>
      }
    >
      {name !== null ? (
        <>
          <TextField
            label={words.opportunityName}
            size="large"
            value={name}
            onChange={onChange}
            error={nameIsEmpty ? words.nameNeeded : undefined}
            autoFocus
          />
          <ReadOnlyField label={words.client}>{clientName}</ReadOnlyField>
        </>
      ) : null}
    </Dialog>
  )
}

export type ChangeAgentDialogProps = {
  /** The agent picked so far. Null while the dialog is closed. */
  picked: string | null
  /** The client's Assigned Agent now. */
  current: string
  /** The agents that can be picked. SAMPLE names. */
  agents: string[]
  onChange: (agent: string) => void
  onCancel: () => void
  onSave: () => void
}

/** Change Assigned Agent (spec 004, row 2b): one dropdown of agents, Cancel
    and Save. Save is off until an agent other than the client's own is
    picked. Cancel, the cross and the Esc key all close it and change nothing. */
export function ChangeAgentDialog({ picked, current, agents, onChange, onCancel, onSave }: ChangeAgentDialogProps) {
  // The agent the client has now is always one of the choices, so the
  // dropdown opens on it.
  const choices = agents.includes(current) ? agents : [current, ...agents]
  return (
    <Dialog
      open={picked !== null}
      title={words.changeAgentTitle}
      closeLabel={words.close}
      onClose={onCancel}
      onSubmit={onSave}
      actions={
        <>
          <Button variant="outline" onClick={onCancel}>
            {words.cancel}
          </Button>
          <Button variant="primary" size="medium" type="submit" unavailable={picked === current}>
            {words.save}
          </Button>
        </>
      }
    >
      {picked !== null ? (
        <SelectField
          label={words.agentField}
          value={picked}
          options={choices.map((agent) => ({ value: agent, label: agent }))}
          onChange={onChange}
        />
      ) : null}
    </Dialog>
  )
}
