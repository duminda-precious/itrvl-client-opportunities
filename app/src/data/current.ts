// Which sample client the prototype is showing. Read once, when the page loads.

import { emptyClient, sampleClient } from './sample.ts'
import type { SampleClient } from './types.ts'

// The client with no opportunities opens at the address ending ?client=empty
// (spec 002, 2026-12-05). Every other address shows the sample client.
// Moved here from the client page on 2026-12-08, so the client page and the
// Client Details subpage (spec 003) show the same client.
export const currentClient: SampleClient =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('client') === 'empty'
    ? emptyClient
    : sampleClient
