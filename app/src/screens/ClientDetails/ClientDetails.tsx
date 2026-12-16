import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { Ref } from 'react'
import { Button } from '@ds/components/Button/Button.tsx'
import { Dialog } from '@ds/components/Dialog/Dialog.tsx'
import { CheckboxGroup, DateField, TextAreaField, TextField } from '@ds/components/Field/Field.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'
import { Notice } from '@ds/components/Notice/Notice.tsx'
import { Panel } from '@ds/components/Panel/Panel.tsx'
import { SaveBar } from '@ds/components/SaveBar/SaveBar.tsx'
import type { Client, ClientDetails as Details } from '../../data/types.ts'
import { words } from './words.ts'
import './ClientDetails.css'

// The Client Details subpage (spec 003): the client's own information, every
// field editable at once, under the top bar and a way back to the client page.
//
// The subpage holds what is being typed. What was last saved belongs to the
// app, which passes it in as `saved`: the header here, the client page's
// header and the top bar all read the saved values, so they change on Save
// and not while typing. Leaving the subpage throws away what was typed and
// not saved, which is why leaving asks first (row 4).

/** What the app can ask of the subpage from outside it. */
export type ClientDetailsHandle = {
  /** Asked before the top bar's block or the browser's Back leaves the
      subpage. True: nothing is unsaved, leave now. False: there are unsaved
      changes, and the question "Discard your changes?" is now on screen. */
  mayLeave: () => boolean
}

export type ClientDetailsProps = {
  /** The name, email and Assigned Agent in the header, as last saved. */
  client: Client
  /** The values as last saved. */
  saved: Details
  /** Save was pressed and the values passed the one check. */
  onSave: (values: Details) => void
  /** Go back to the client page. Called only when nothing unsaved would be
      lost, or the person chose to discard it. */
  onLeave: () => void
  ref?: Ref<ClientDetailsHandle>
}

const BACK_ID = 'cd-back'

/** The three Communication Preferences, in the order drawn. */
const COMMUNICATION = [
  { value: 'email', label: words.communicationEmail },
  { value: 'phone', label: words.communicationPhoneCall },
  { value: 'video', label: words.communicationVideoCall },
]

/** Shaped like an email: something, an @, something, a dot, something, and no spaces. */
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Whether any value differs from the saved one. The ticked boxes are
    compared as a set, so the order they were ticked in does not count. */
function differs(now: Details, saved: Details): boolean {
  return (Object.keys(saved) as (keyof Details)[]).some((key) => {
    const a = now[key]
    const b = saved[key]
    if (Array.isArray(a) && Array.isArray(b)) return a.length !== b.length || a.some((each) => !b.includes(each))
    return a !== b
  })
}

/** How long a notice stays, from the token --duration-notice-stay (in ms). */
function noticeStay(): number {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duration-notice-stay'))
}

export function ClientDetails({ client, saved, onSave, onLeave, ref }: ClientDetailsProps) {
  const [draft, setDraft] = useState<Details>(saved)
  // Set by Save when the Email Address is not shaped like one; cleared when it is typed in again.
  const [emailWrong, setEmailWrong] = useState(false)
  // The question "Discard your changes?" is on screen.
  const [asking, setAsking] = useState(false)
  // "Changes saved." is on screen: its number, so a hold never passes to the next one.
  const [savedNotice, setSavedNotice] = useState<number | null>(null)
  const [pointerOn, setPointerOn] = useState<number | null>(null)
  const [focusIn, setFocusIn] = useState<number | null>(null)
  const noticeCount = useRef(0)

  const emailRef = useRef<HTMLInputElement>(null)
  // The field that was last changed. Save, Cancel and the notice's close
  // button leave the page when pressed; focus goes back here.
  const lastEdited = useRef<Element | null>(null)

  const changed = differs(draft, saved)

  // ---- Editing -------------------------------------------------------

  const set =
    <K extends keyof Details>(key: K) =>
    (value: Details[K]) => {
      lastEdited.current = document.activeElement
      // The unsaved bar is coming back: "Changes saved." is no longer true, and would sit over the bar's end.
      setSavedNotice(null)
      if (key === 'email') setEmailWrong(false)
      setDraft((now) => ({ ...now, [key]: value }))
    }

  /** Focus goes back to the field last changed, or to the back control when
      there is none. The page is scrolled to it only when the press came from
      the keyboard: a press with the pointer leaves the page where it is. */
  const returnFocus = () => {
    const byKeyboard = document.activeElement?.matches(':focus-visible') ?? false
    const field = lastEdited.current
    const target =
      field instanceof HTMLElement && field.isConnected && field !== document.body
        ? field
        : document.getElementById(BACK_ID)
    target?.focus({ preventScroll: !byKeyboard })
  }

  // ---- Saving (rows 5 to 7) --------------------------------------------

  const save = () => {
    // The one check: an Email Address that is filled in must be shaped like
    // one. Nothing is required, so an empty one passes.
    const email = draft.email.trim()
    if (email !== '' && !EMAIL_SHAPE.test(email)) {
      setEmailWrong(true)
      // The field may be far up the page from the bar: focus brings it into view.
      emailRef.current?.focus()
      return
    }
    onSave(draft)
    noticeCount.current += 1
    setSavedNotice(noticeCount.current)
    returnFocus()
  }

  const cancel = () => {
    setDraft(saved)
    setEmailWrong(false)
    returnFocus()
  }

  // "Changes saved." leaves by itself after --duration-notice-stay, unless
  // the pointer is on it or focus is in it; then the wait starts again.
  const noticeHeld = savedNotice !== null && (pointerOn === savedNotice || focusIn === savedNotice)
  useEffect(() => {
    if (savedNotice === null || noticeHeld) return
    const stay = noticeStay()
    if (!Number.isFinite(stay)) return
    const timer = window.setTimeout(() => setSavedNotice(null), stay)
    return () => window.clearTimeout(timer)
  }, [savedNotice, noticeHeld])

  const closeNotice = () => {
    setSavedNotice(null)
    returnFocus()
  }

  // ---- Leaving (rows 3 and 4) -------------------------------------------

  const mayLeave = () => {
    if (!changed) return true
    setAsking(true)
    return false
  }

  useImperativeHandle(ref, () => ({ mayLeave }))

  const back = () => {
    if (mayLeave()) onLeave()
  }

  const discard = () => {
    setAsking(false)
    onLeave()
  }

  // ---- The page ------------------------------------------------------

  return (
    <main className="cd-page">
      <div className="cd-top">
        {/* Focus arrives here when the subpage opens: the first thing on it, and the way back. */}
        <div className="cd-back">
          <Button variant="text" id={BACK_ID} autoFocus icon={<Icon name="chevron-left" />} onClick={back}>
            {words.backToOpportunities}
          </Button>
        </div>
        {/* The client's header as on the client page, without its Client Details button. */}
        <header className="cd-client">
          <h1 className="cd-client__name">{client.name}</h1>
          <div className="cd-client__line">
            <p className="cd-client__email">{client.email}</p>
            <p className="cd-client__agent">
              <span className="cd-client__caption">{words.assignedAgent}</span>
              <span className="cd-client__value">{client.assignedAgent}</span>
            </p>
          </div>
        </header>
      </div>

      {/* `noValidate`: the browser's own bubble on the email is not wanted; the
          error is in words under the field. No button here submits, and Enter
          in a field does not save. */}
      <form className="cd-form" noValidate onSubmit={(event) => event.preventDefault()}>
        <Panel title={words.generalInformation} level={2}>
          <div className="cd-section">
            <div className="cd-fields">
              <TextField label={words.title} size="medium" value={draft.title} onChange={set('title')} />
              <TextField label={words.firstName} size="medium" value={draft.firstName} onChange={set('firstName')} />
              <TextField label={words.lastName} size="medium" value={draft.lastName} onChange={set('lastName')} />
              <TextField
                label={words.preferredName}
                size="medium"
                value={draft.preferredName}
                onChange={set('preferredName')}
              />
              <TextField label={words.phoneNumber} size="medium" type="tel" value={draft.phone} onChange={set('phone')} />
              <TextField
                ref={emailRef}
                label={words.emailAddress}
                size="medium"
                type="email"
                value={draft.email}
                onChange={set('email')}
                error={emailWrong ? words.emailNotShaped : undefined}
              />
              {/* A row of its own: three boxes side by side, not one more field in the row. */}
              <div className="cd-fields__row">
                <CheckboxGroup
                  label={words.communicationPreferences}
                  options={COMMUNICATION}
                  value={draft.communication}
                  onChange={set('communication')}
                />
              </div>
            </div>
            <div className="cd-fields cd-fields--long">
              <TextAreaField label={words.address} value={draft.address} onChange={set('address')} />
              <TextAreaField label={words.travelerMobility} value={draft.mobility} onChange={set('mobility')} />
              <TextAreaField label={words.clientGoals} value={draft.goals} onChange={set('goals')} />
              <TextAreaField label={words.internalNotes} value={draft.internalNotes} onChange={set('internalNotes')} />
            </div>
          </div>
        </Panel>

        <Panel title={words.emergencyContactInformation} level={2}>
          <div className="cd-fields">
            <TextField
              label={words.emergencyContactName}
              size="medium"
              value={draft.emergencyName}
              onChange={set('emergencyName')}
            />
            <TextField
              label={words.emergencyContactPhone}
              size="medium"
              type="tel"
              value={draft.emergencyPhone}
              onChange={set('emergencyPhone')}
            />
            <TextField
              label={words.relationship}
              size="medium"
              value={draft.emergencyRelationship}
              onChange={set('emergencyRelationship')}
            />
          </div>
        </Panel>

        <Panel title={words.passportInformation} level={2}>
          <div className="cd-fields">
            <TextField
              label={words.passportFullName}
              size="medium"
              value={draft.passportName}
              onChange={set('passportName')}
            />
            <DateField label={words.dateOfBirth} value={draft.dateOfBirth} onChange={set('dateOfBirth')} />
            <DateField label={words.passportIssueDate} value={draft.passportIssued} onChange={set('passportIssued')} />
            <TextField
              label={words.passportNumber}
              size="medium"
              value={draft.passportNumber}
              onChange={set('passportNumber')}
            />
            <TextField
              label={words.passportCountryOfIssue}
              size="medium"
              value={draft.passportCountry}
              onChange={set('passportCountry')}
            />
            <DateField label={words.passportExpiryDate} value={draft.passportExpiry} onChange={set('passportExpiry')} />
          </div>
        </Panel>

        <Panel title={words.dietAndMedical} level={2}>
          <div className="cd-fields cd-fields--long">
            <TextAreaField label={words.healthInformation} value={draft.health} onChange={set('health')} />
            <TextAreaField label={words.foodPreferences} value={draft.food} onChange={set('food')} />
            <TextAreaField label={words.drinkPreferences} value={draft.drink} onChange={set('drink')} />
            <TextAreaField
              label={words.otherRequirements}
              value={draft.otherRequirements}
              onChange={set('otherRequirements')}
            />
          </div>
        </Panel>

        <Panel title={words.travelInsurance} level={2}>
          <div className="cd-section">
            <div className="cd-fields">
              <TextField
                label={words.insuranceProvider}
                size="medium"
                value={draft.insuranceProvider}
                onChange={set('insuranceProvider')}
              />
              <TextField
                label={words.insurancePhoneNumber}
                size="medium"
                type="tel"
                value={draft.insurancePhone}
                onChange={set('insurancePhone')}
              />
              <TextField
                label={words.policyNumber}
                size="medium"
                value={draft.insurancePolicy}
                onChange={set('insurancePolicy')}
              />
            </div>
            <div className="cd-fields cd-fields--long">
              <TextAreaField label={words.otherNotes} value={draft.insuranceNotes} onChange={set('insuranceNotes')} />
            </div>
          </div>
        </Panel>

        {/* The unsaved bar: on the page only while something differs from what
            is saved. The last direct child of the box that holds the sections,
            so it sticks to the foot of the page while the form scrolls. */}
        {changed ? (
          <SaveBar
            message={words.unsavedChanges}
            cancelLabel={words.cancel}
            saveLabel={words.save}
            onCancel={cancel}
            onSave={save}
          />
        ) : null}
      </form>

      {/* "Changes saved.", at the bottom left of the window. Focus is not moved
          to it. The box around it only listens for the pointer and focus, so
          the notice does not leave while it is being read or used. */}
      {savedNotice !== null ? (
        <div
          className="cd-notice"
          onPointerEnter={() => setPointerOn(savedNotice)}
          onPointerLeave={() => setPointerOn(null)}
          onFocus={() => setFocusIn(savedNotice)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusIn(null)
          }}
        >
          <Notice key={savedNotice} onClose={closeNotice} closeLabel={words.close}>
            {words.changesSaved}
          </Notice>
        </div>
      ) : null}

      {/* The question before unsaved changes are lost. It stays on the page and
          is opened by `asking`, so the browser gives focus back to the control
          that was pressed when the person keeps editing. Focus opens on Keep
          Editing: Enter or Space pressed by habit does not throw the work away.
          Esc and the close button keep editing too. */}
      <Dialog
        open={asking}
        title={words.discardTitle}
        closeLabel={words.close}
        onClose={() => setAsking(false)}
        actions={
          <>
            <Button variant="outline" autoFocus onClick={() => setAsking(false)}>
              {words.keepEditing}
            </Button>
            <Button variant="primary" size="medium" onClick={discard}>
              {words.discardChanges}
            </Button>
          </>
        }
      >
        {null}
      </Dialog>
    </main>
  )
}
