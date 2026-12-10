Status: built
Flow step: Map 01 step 1.8 (Client Details and back), as changed by the decisions of 2026-11-28 (a separate page) and 2026-12-08 (a subpage with a back button)
Wireframe: none drawn. Reference: the client's production capture "5 Production screens/2 Client page - details tab.html" (facts 91 to 96). The owner asked for the screen to be built from it directly (F-37); see O-91

# Spec 003: Client Details

The client's own information, on a subpage of the client page. Ledger F-37. Decision of 2026-12-08. The content is today's (facts 92 to 95); the look is this project's design system. The capture is a reference, not the spec: this spec departs from it where it says so.

## Getting there and back

| # | What | How |
|---|---|---|
| 1 | Open | Pressing "Client Details" in the client header, or the orange "Client Details" block in the top bar, opens the subpage. Both stop being placeholders. The address changes so the browser's Back also returns (a hash or query is enough) |
| 2 | Frame | The top bar stays. Below it, at the top left, a back control "Back to Opportunities" with a left arrow; under it the client's name as the page heading, with the email and Assigned Agent line as on the client page. The header's own "Client Details" button is not shown on this subpage |
| 3 | Back | "Back to Opportunities" returns to the client page as it was left (same opportunity chosen) |
| 4 | Back with unsaved changes | A Dialog asks "Discard your changes?" with "Keep Editing" and "Discard Changes". The same when the top bar's block or the browser's Back would leave. Departs from the capture, which shows no such question |

## The form

One page that scrolls, each section in its own outlined box (as Recent Activity's box: outline, `--radius-outer`, no fill), stacked in this order, each with a serif heading. Fields in two or three columns where the window allows, one column when narrow. Every field is editable at once (as today). Labels above the fields, in Title Case as listed.

| Section | Fields, in order |
|---|---|
| General Information | Title · First Name · Last Name · Preferred Name · Phone Number · Email Address · Communication Preferences (three checkboxes: Email, Phone Call, Video Call) · Address (multi-line) · Traveler Mobility (multi-line) · Client Goals (multi-line) · Internal Notes (multi-line) |
| Emergency Contact Information | Emergency Contact Name · Emergency Contact Phone · Relationship |
| Passport Information | Full Name as Seen on Passport · Date of Birth (date) · Passport Issue Date (date) · Passport Number · Passport Country of Issue · Passport Expiry Date (date) |
| Diet and Medical | Health Information / Allergies · Food Preferences · Drink Preferences · Other Specific Requirements / Preferences (all multi-line) |
| Travel Insurance | Insurance Provider · Phone Number · Policy Number · Other Notes (multi-line) |

No field is marked required: the capture marks none. Email Address shows an error in words when it is not shaped like an email, on Save. Nothing else is validated.

## Saving

| # | What | How |
|---|---|---|
| 5 | Unsaved bar | When any value differs from the saved one, a bar appears reading "You have unsaved changes" with "Cancel" and "Save". It stays in view while the form scrolls (at the foot of the window). Departs from the capture, where the bar is always shown with both buttons disabled |
| 6 | Save | Keeps the values for as long as the page is open (lost on reload; this is a prototype), hides the bar, and shows a Notice "Changes saved." The client's name and email in the header, and "Client: [name]" in the top bar, follow the saved First Name, Last Name and Email Address |
| 7 | Cancel | Puts every field back to its saved value and hides the bar. No question asked |

## Content

SAMPLE values for Claire Whitman in every section, including a made-up passport and insurance policy, so the page reads as real. The empty client (James Okafor) has only name and email filled.

## Out of scope

Who may see or edit passport and medical information; real saving; field rules beyond the email's shape; the top bar's other controls; anything on the opportunities page.

## Done looks like

- Both "Client Details" controls open the subpage; "Back to Opportunities" and the browser's Back return.
- All five sections and every field above are present, in order, with SAMPLE values.
- Editing shows the bar; Save and Cancel behave as rows 5 to 7; leaving with unsaved changes asks first.
- Keyboard: every field and control reachable in order, labels read with their fields, focus visible.
- Fits 1280 × 800 and 1440 × 900 without sideways scroll.
