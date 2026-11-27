import { Button } from '@ds/components/Button/Button.tsx'
import { ChoiceList } from '@ds/components/Dialog/ChoiceList.tsx'
import { Dialog } from '@ds/components/Dialog/Dialog.tsx'
import { Facts } from '@ds/components/Facts/Facts.tsx'
import { ReadOnlyField, SelectField, TextField } from '@ds/components/Field/Field.tsx'
import type { Itinerary, Opportunity } from '../../data/types.ts'
import { formatDates, formatSellPrice } from './format.ts'
import { words } from './words.ts'

/** "12 Mar to 25 Mar 2027, Sell Price $39,950" */
function datesAndPrice(itinerary: Itinerary): string {
  return `${formatDates(itinerary.start, itinerary.end)}, ${formatSellPrice(itinerary.sellPrice)}`
}

// Each dialog stays on the page and is opened by giving it something to ask
// about. That way the browser gives focus back to the button that opened it.

export type MakeLeadDialogProps = {
  /** What is being asked. Null while the dialog is closed. */
  ask: { opportunity: Opportunity; itinerary: Itinerary; leadNow?: Itinerary } | null
  onCancel: () => void
  onConfirm: () => void
}

/** Make this the lead: a short confirmation (wireframe v2, page 08). */
export function MakeLeadDialog({ ask, onCancel, onConfirm }: MakeLeadDialogProps) {
  return (
    <Dialog
      open={ask !== null}
      title={ask ? words.makeLeadTitle(ask.itinerary.name) : ''}
      closeLabel={words.close}
      onClose={onCancel}
      actions={
        <>
          <Button variant="outline" onClick={onCancel}>
            {words.cancel}
          </Button>
          <Button variant="primary" autoFocus onClick={onConfirm}>
            {words.makeLeadConfirm}
          </Button>
        </>
      }
    >
      {ask ? (
        <>
          <Facts
            layout="table"
            items={[
              {
                label: words.newLead,
                value: (
                  <>
                    <span className="ds-facts__strong">{ask.itinerary.name}</span>
                    <br />
                    {datesAndPrice(ask.itinerary)}
                  </>
                ),
              },
              ...(ask.leadNow
                ? [
                    {
                      label: words.leadNow,
                      value: (
                        <>
                          <span className="ds-facts__strong">{ask.leadNow.name}</span>
                          <br />
                          {words.staysActive}
                        </>
                      ),
                    },
                  ]
                : []),
            ]}
          />
          <p>{words.rowWillFollow(ask.opportunity.name)}</p>
        </>
      ) : null}
    </Dialog>
  )
}

export type LeadInactiveDialogProps = {
  ask: { lead: Itinerary; choices: Itinerary[]; newLeadId: string } | null
  onChoose: (itineraryId: string) => void
  onCancel: () => void
  onConfirm: () => void
}

/** Make inactive pressed on the lead: which itinerary becomes the lead (wireframe v2, page 11). */
export function LeadInactiveDialog({ ask, onChoose, onCancel, onConfirm }: LeadInactiveDialogProps) {
  return (
    <Dialog
      open={ask !== null}
      title={ask ? words.makeInactiveTitle(ask.lead.name) : ''}
      closeLabel={words.close}
      onClose={onCancel}
      actions={
        <>
          <Button variant="outline" onClick={onCancel}>
            {words.cancel}
          </Button>
          <Button variant="primary" onClick={onConfirm}>
            {words.makeInactiveConfirm}
          </Button>
        </>
      }
    >
      {ask ? (
        <>
          <p>
            <span className="cp-strong">{ask.lead.name}</span>
            {words.isTheLead}
          </p>
          <ChoiceList
            legend={words.newLead}
            value={ask.newLeadId}
            onChange={onChoose}
            autoFocus
            choices={ask.choices.map((itinerary) => ({
              id: itinerary.id,
              title: itinerary.name,
              detail: datesAndPrice(itinerary),
            }))}
          />
        </>
      ) : null}
    </Dialog>
  )
}

export type NewOpportunityDialogProps = {
  /** The form as typed so far. Null while the dialog is closed. */
  form: { name: string; agent: string } | null
  agents: string[]
  clientName: string
  onChange: (form: { name: string; agent: string }) => void
  onCancel: () => void
  onCreate: () => void
}

/** New Opportunity: name, Assigned Agent, and the client shown read-only (wireframe v2, page 13). */
export function NewOpportunityDialog({
  form,
  agents,
  clientName,
  onChange,
  onCancel,
  onCreate,
}: NewOpportunityDialogProps) {
  const nameIsEmpty = form !== null && form.name.trim() === ''
  return (
    <Dialog
      open={form !== null}
      title={words.newOpportunityTitle}
      closeLabel={words.close}
      onClose={onCancel}
      onSubmit={onCreate}
      actions={
        <>
          <Button variant="outline" onClick={onCancel}>
            {words.cancel}
          </Button>
          <Button variant="primary" type="submit" unavailable={nameIsEmpty}>
            {words.create}
          </Button>
        </>
      }
    >
      {form ? (
        <>
          <TextField
            label={words.opportunityName}
            size="large"
            value={form.name}
            onChange={(name) => onChange({ ...form, name })}
            error={nameIsEmpty ? words.nameNeeded : undefined}
            autoFocus
          />
          <SelectField
            label={words.assignedAgent}
            value={form.agent}
            options={agents.map((agent) => ({ value: agent, label: agent }))}
            onChange={(agent) => onChange({ ...form, agent })}
          />
          <ReadOnlyField label={words.client}>{clientName}</ReadOnlyField>
        </>
      ) : null}
    </Dialog>
  )
}
