# 05. A changelog people can scan and act on

**Question:** how should the changelog show what happened to a client's itineraries, so a travel designer who is not confident with software understands it at a glance and can do the next task from it?

**Asked by:** the owner, 2026-12-14 (ledger F-69). Two researchers worked side by side; this is the lead's combined record of both reports. Looked on 2026-12-14.

## Tools reached

Mobbin (web screens, looked at as stills), web search, web pages opened.

## Tools not reached, and gaps

- No live product was opened. Every product example is a Mobbin still or a help page, so nothing here shows how a product behaves after a button is pressed.
- **No travel tool was found that lets the agent act from a log entry.** The owner's idea has no direct travel example to copy. It is backed by sales and project tools, not by travel ones.
- **No published source is about travel designers.** "Not the most tech-savvy" is the client's description, untested.
- Tourwriter, Safari Portal, Moonstride, Axus approvals, Sabre and Amadeus agent desktops, PandaDoc, Proposify, Qwilr, Airbnb host, Stripe events, Atlassian guidance: nothing usable opened.
- Travefy's "Trip Activity" article gave 404 and TravelJoy's help article 403; neither is described.
- How a product marks the place it jumps to: no product example opened.
- No source gives a smallest text size, or a number for "how many buttons is too many".

**Checked again by the lead:** Pipedrive's Focus above History (a [second still](https://mobbin.com/screens/f1957f2a-0ec3-4d4f-af5f-ce4ae089ea89) shows the same layout); Tern's approval page; the MOJ timeline page; NN/g on icons. The exact Contra still was not found again by search, so it is listed as support, not relied on.

## Findings

### 1. What needs doing is kept apart from what happened

| Example | What it does |
|---|---|
| [Pipedrive](https://mobbin.com/screens/1623fb50-46a9-4d80-bf71-de176721a5a5) | Two zones: "Focus" (what to do) above "History" (what happened) |
| [Salesforce](https://mobbin.com/screens/86f40455-9350-479e-87ad-c669a546b14b) | "Upcoming & Overdue" first, then the months |
| [Contra](https://mobbin.com/screens/5f2ace4d-850b-4397-ac6d-626aee1d5cc7) | A bordered block with one dark button, "Review and sign", above a plain activity list |
| [Remote](https://mobbin.com/screens/5e916e4a-4c86-4c06-a455-9a8d1785603d) | "Things to do (4)" as its own list |
| [MOJ timeline](https://design-patterns.service.justice.gov.uk/components/timeline/) (UK government) | Says outright: do not use a timeline as a task list |
| [NN/g, notifications](https://www.nngroup.com/articles/indicators-validations-notifications/) | How loud a thing is should match whether the person has to act |

### 2. A good entry is short, with one heavy line

- [MOJ timeline](https://design-patterns.service.justice.gov.uk/components/timeline/): a short title, the date and time, who, a short description. Newest first.
- [Shopify orders](https://mobbin.com/screens/a55fe048-1d64-46c8-9a5a-26fbcafe2111): grouped under "Today", one sentence each, time at the right edge, a small outlined button only where there is something to open.
- [Wise](https://mobbin.com/screens/ea2fde3e-8b3e-4ef8-92d9-ea5dc9e51fda): only the newest step is heavy and holds buttons.
- [Xero](https://mobbin.com/screens/002c8c1f-505c-4bbf-a2de-54ac2578e2d7), as a warning: a dozen near-identical lines, and nothing stands out. Today's changelog has the same fault.
- Days as headings ("Today", "Yesterday", then a date): Shopify, [Clay](https://mobbin.com/screens/0f31e5ac-af67-4c52-979a-ef0c69a38684), [Attio](https://mobbin.com/screens/297adfeb-8312-496b-8acf-41839a6cf775), [Zoho](https://mobbin.com/screens/e1a5b857-6011-49b4-87a8-5e8f0ae53cf2).

### 3. Changes: the short version first, the table on request

- [Attio](https://mobbin.com/screens/297adfeb-8312-496b-8acf-41839a6cf775) and [Twenty](https://mobbin.com/screens/9393b3fd-e5f3-40d3-87fd-dcfa9b4b3a66): one sentence, then "old → new" rows when opened.
- [Jira](https://mobbin.com/screens/4ecaec7d-b384-4747-b30e-8735992c5ecf), Pipedrive, [Plane](https://mobbin.com/screens/2be3d4e1-ebd8-42c7-bd36-86d20567c191): "old → new", one per line.
- [Pinterest ads](https://mobbin.com/screens/7c8e8fec-1554-4b00-b0bb-d4a06b7cc589), as a warning: raw Before and After columns.
- No feed opened used a struck-through old value.

### 4. Going to the thing, and buttons

- Wording seen: a verb and the thing's noun ("View thread", "View email", "View profile").
- One button per entry is usual. Filled dark buttons stay out of the history.
- MOJ: when the same link words repeat, a screen reader needs the name of the thing as well.

### 5. Words and evidence for people not confident with software

- [NN/g, lower-literacy readers](https://www.nngroup.com/articles/writing-for-lower-literacy-users/): the main point first, one column, plain words. Rewriting a health site raised task success from 46% to 82%, and confident readers did better too.
- [NN/g, icons](https://www.nngroup.com/articles/icon-usability/): an icon needs a visible word beside it.
- [NN/g, progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/): show the few important things, hide the rest one level down, never more than two levels.
- [NN/g, button words](https://www.nngroup.com/articles/ui-copy/): start with a verb, two to four words, name the thing.
- [NN/g, confirmation](https://www.nngroup.com/articles/confirmation-dialog/): offer Undo; keep "are you sure?" for serious steps.
- [Baymard, order states](https://baymard.com/research-articles/cancellation-requested-order-state): vague or out-of-date status words confused 42% of users; a message that fades can be missed, so leave a lasting record too.
- [GitLab, dates](https://design.gitlab.com/content/date-and-time): real dates in a log, not "3 weeks ago".

### 6. Travel tools

- [Tern](https://help.tern.travel/en/articles/9512045-how-will-i-know-if-a-client-approves-or-makes-changes-to-a-proposal), [Travefy](https://intercom.help/travefy/en/articles/10581124-trip-vs-proposal-vs-itinerary) and [TravelJoy](https://blog.traveljoy.com/post/save-time-and-stay-organized-with-these-13-new-updates) all say **"approved"** for the client's yes. This project says "confirmed", as the owner, the client and the status on the card do.
- All of them tell the agent by email first. The log is the record.
- Travefy turns an approved proposal into the itinerary by itself. This project must not: the client's rule is that the lead never changes on its own.

### 7. The name "Changelog"

It is a [software word](https://en.wikipedia.org/wiki/Changelog). No comparable everyday tool opened uses it. Seen instead: "Activity" (Contra, Basecamp), "History" (Productboard), "Past Activity" (Tern), "Timeline" (Fabric).

## The options

- **A. A "To Do" block on top, the dated history under it.** Buttons that change something sit only in the block. Trade-off: one more part in the panel, on the days there is something to do.
- **B. One list, with the entries that need action drawn heavier and pinned.** Trade-off: one place to look, but pinned entries break the order of the days.
- **C. One quiet list, a button only on the newest entry of each itinerary.** Trade-off: the calmest, but an older question still waiting is easy to miss.

Both researchers and the lead would pick **A**. It is what `project/specs/005-changelog.md` builds, because the owner asked for the research and the update in one go. The owner can overrule it.

## The rationale: from evidence to design

| What the designer needs | Evidence | What the changelog does |
|---|---|---|
| "Is there anything I must do?" | 1: to do apart from history | A "To Do" block at the top, only when there is something. The folded strip says "1 to do" |
| "What happened?" | 2, 5: main point first; icon and word | Each entry opens with what happened ("Proposal created"), in the heaviest type, with a small icon beside it |
| "To which itinerary?" | 2: name the object | The itinerary's name on its own line, never buried in a sentence |
| "When?" | 2, 5: day groups, real dates | Days as headings; the time small, at the right |
| "What is different?" | 3: short version first | One line in plain words ("2 nights longer · $7,080.00 more"); "See Changes" opens the rows, the same rows as on the card |
| "Show me" | 4: verb and noun | "Go to Itinerary" or "Go to Proposal" scrolls to the card and puts a ring round it |
| "The client said yes. Now what?" | 1, 5; the client's own rule, "Ask the agent whether to make an itinerary the lead when … it is confirmed" | The To Do names the confirmed itinerary and the one that is the lead now, and offers "Make This the Lead", "Go to Itinerary" and "Not Now" |
| "Did it work? Can I undo it?" | 5: Undo, and a lasting record | The page shows the new lead, the notice offers Undo, and the history keeps "Made the lead" |

## Questions this could not answer

1. Does a travel designer understand "Changelog"? "Lead"? Nobody has asked one.
2. Would they rather the panel starts open?
3. Is five minutes with one or two real travel designers possible? It would settle more than further reading.
