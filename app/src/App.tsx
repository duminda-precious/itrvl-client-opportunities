import { useEffect, useRef, useState } from 'react'
import { TopBar } from '@ds/components/TopBar/TopBar.tsx'
import type { TopBarControl } from '@ds/components/TopBar/TopBar.tsx'
import { currentClient } from './data/current.ts'
import type { Client, ClientDetails as Details } from './data/types.ts'
import { ClientDetails } from './screens/ClientDetails/ClientDetails.tsx'
import type { ClientDetailsHandle } from './screens/ClientDetails/ClientDetails.tsx'
import { ClientPage } from './screens/ClientPage/ClientPage.tsx'
import { words } from './screens/ClientPage/words.ts'

// The prototype is two pages for one client: the client page with its
// opportunities, and its subpage Client Details (spec 003). The top bar is
// above both and stays where it is when one gives way to the other.
//
// Which page shows is read from the end of the address: "#client-details" is
// the subpage, anything else the client page. So the browser's Back returns
// from the subpage (spec 003, row 1).
//
// The client page stays on the page, hidden, while the subpage shows: it
// comes back as it was left, with the same opportunity chosen (row 3). The
// subpage is made new each time it opens, from the values last saved.

type Page = 'opportunities' | 'details'

const DETAILS_END = '#client-details'

const pageNow = (): Page => (window.location.hash === DETAILS_END ? 'details' : 'opportunities')

/** This address without its end after "#": the client page's. The part after "?" (which client) is kept. */
const opportunitiesAddress = () => window.location.pathname + window.location.search

/** The name in the header and the top bar: the saved First Name and Last Name. */
const fullName = (details: Details) => [details.firstName.trim(), details.lastName.trim()].filter(Boolean).join(' ')

export default function App() {
  const [page, setPage] = useState<Page>(pageNow)
  // The client's details as last saved. Kept for as long as the page is open;
  // a reload starts over from the sample content (spec 003, row 6).
  const [details, setDetails] = useState<Details>(currentClient.details)
  // The client's Assigned Agent as last saved in the client page's Change
  // Assigned Agent window (spec 004, row 2b). Kept here, beside the details,
  // so both pages' headers show the same agent; a reload starts over.
  const [assignedAgent, setAssignedAgent] = useState(currentClient.client.assignedAgent)
  const subpage = useRef<ClientDetailsHandle>(null)
  // The control that opened the subpage. Focus goes back to it on return.
  const opener = useRef<Element | null>(null)

  // The header on both pages, the New Opportunity window and the top bar
  // follow the saved First Name, Last Name and Email Address (row 6).
  // The changelog calls the client by the saved First Name (spec 008).
  const client: Client = {
    name: fullName(details),
    firstName: details.firstName.trim(),
    email: details.email,
    assignedAgent,
  }

  const openDetails = () => {
    opener.current = document.activeElement
    window.history.pushState(null, '', opportunitiesAddress() + DETAILS_END)
    setPage('details')
  }

  /** Back to the client page. A new step in the browser's history, as a link
      would make. Only called once nothing unsaved would be lost. */
  const leaveDetails = () => {
    window.history.pushState(null, '', opportunitiesAddress())
    setPage('opportunities')
  }

  // The browser's Back and Forward, and an address typed by hand. If Back
  // would leave the subpage with unsaved changes, the address is put back and
  // the subpage asks first (row 4).
  useEffect(() => {
    const onAddressChange = () => {
      const next = pageNow()
      if (next === 'opportunities' && subpage.current && !subpage.current.mayLeave()) {
        window.history.pushState(null, '', opportunitiesAddress() + DETAILS_END)
        return
      }
      setPage(next)
    }
    window.addEventListener('hashchange', onAddressChange)
    return () => window.removeEventListener('hashchange', onAddressChange)
  }, [])

  // Back on the client page: focus returns to the control that opened the subpage.
  useEffect(() => {
    if (page !== 'opportunities') return
    const from = opener.current
    opener.current = null
    if (from instanceof HTMLElement && from.isConnected) from.focus()
  }, [page])

  // The orange Client Details block opens the subpage (row 1). Pressed on the
  // subpage it goes back, after asking when there are unsaved changes
  // (row 4). The bar's other controls stay placeholders: pressed, they do nothing.
  const onTopBarPress = (control: TopBarControl) => {
    if (control !== 'details') return
    if (page === 'opportunities') openDetails()
    else if (subpage.current?.mayLeave() ?? true) leaveDetails()
  }

  return (
    <>
      {/* Today's top bar, drawn as a placeholder (spec 002, rows 12a to 12e):
          edge to edge, before each page's `main` and outside its side padding. */}
      <TopBar
        logo={<img src="/sample/itrvl-logo-white.png" alt={words.logoAlt} />}
        clientLabel={words.topBarClient(client.name)}
        onPress={onTopBarPress}
      />
      {/* A plain holder carries `hidden`: the client page lays itself out and
          would not hide by itself. */}
      <div hidden={page === 'details'}>
        <ClientPage
          client={client}
          away={page === 'details'}
          onOpenDetails={openDetails}
          onAssignAgent={setAssignedAgent}
        />
      </div>
      {page === 'details' ? (
        <ClientDetails ref={subpage} client={client} saved={details} onSave={setDetails} onLeave={leaveDetails} />
      ) : null}
    </>
  )
}
