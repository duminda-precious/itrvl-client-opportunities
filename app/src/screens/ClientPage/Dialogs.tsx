import { Button } from '@ds/components/Button/Button.tsx'
import { Dialog } from '@ds/components/Dialog/Dialog.tsx'
import { ReadOnlyField, SelectField, TextField } from '@ds/components/Field/Field.tsx'
import type { ConfirmedRow } from './changelog.ts'
import { formatMoney } from './format.ts'
import { words } from './words.ts'

// The dialog stays on the page and is opened by giving it a name to edit.
// That way the browser gives focus back to the button that opened it.
// Making an itinerary the lead, or inactive, no longer asks first (spec 002):
// it happens at once, with a notice and Undo. Cancelling an itinerary asks
// first (spec 009): there is no way back from it.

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

export type CancelItineraryDialogProps = {
  /** The row of the changelog whose Cancel Itinerary was pressed: the
      itinerary, and what cancelling it does. Null while the window is closed. */
  row: ConfirmedRow | null
  /** Go Back, the cross and the Esc key: nothing changes. */
  onBack: () => void
  /** The red button: the itinerary is cancelled. */
  onCancelItinerary: () => void
}

/** "Cancel this itinerary?" (spec 009, section 2): the window that asks
    before an itinerary is cancelled from the changelog. From the top: which
    itinerary, by its name, dates, nights and Booking Reference, as on the row
    that was pressed; what it costs; what happens to the one that is left;
    and that there is no way back. Focus starts on Go Back. The fee stands in
    a band of its own, so it is seen before the red button is pressed.
    The window is drawn by the changelog, and its body is styled in
    Changelog.css ("The confirm window"). */
export function CancelItineraryDialog({ row, onBack, onCancelItinerary }: CancelItineraryDialogProps) {
  const plan = row?.cancel
  // The space that ends the join is left outside, so the line can break there.
  const join = words.logJoin.trimEnd()
  return (
    <Dialog
      open={row !== null && plan !== undefined}
      title={words.cancelTitle}
      closeLabel={words.close}
      onClose={onBack}
      actions={
        <>
          <Button variant="outline" autoFocus onClick={onBack}>
            {words.goBack}
          </Button>
          <Button variant="destructive" size="medium" onClick={onCancelItinerary}>
            {words.cancelItinerary}
          </Button>
        </>
      }
    >
      {row && plan ? (
        <>
          <div className="cp-cancel__itinerary">
            <p className="cp-cancel__name">{row.name}</p>
            <p className="cp-cancel__facts">
              <span className="cp-unbroken">
                {row.dates}
                {join}
              </span>{' '}
              <span className="cp-unbroken">
                {row.nights}
                {row.bookingReference !== undefined ? join : null}
              </span>{' '}
              {row.bookingReference !== undefined ? (
                <span className="cp-unbroken">
                  <span className="cp-hidden">{words.bookingReference} </span>
                  {row.bookingReference}
                </span>
              ) : null}
            </p>
          </div>
          {plan.fee !== undefined ? (
            <p className="cp-cancel__fee">
              <span>{words.cancellationFee}</span> <span className="cp-cancel__amount">{formatMoney(plan.fee)}</span>
            </p>
          ) : (
            <p className="cp-cancel__fee">{words.noFee}</p>
          )}
          {/* The one that is the lead afterwards, when it is one of those
              left on the card; then, on a line of its own, that it cannot be
              taken back. */}
          <div className="cp-cancel__after">
            {plan.lead ? (
              <p>
                <strong>{plan.lead.name}</strong>
                {plan.lead.becomes ? words.becomesLead : words.staysLead}
              </p>
            ) : null}
            <p>{words.cantBringBack}</p>
          </div>
        </>
      ) : null}
    </Dialog>
  )
}
