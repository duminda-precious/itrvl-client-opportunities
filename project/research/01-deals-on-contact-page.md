# 01. Several deals on one contact's page

**Question:** How do CRMs such as HubSpot and Pipedrive show one contact's several deals on the contact's page, current and past, and what does each deal show at a glance, including a contact who has no deals yet?

**Date looked:** 2026-11-27. Platform: desktop web only. Scope: the client details page only, not the trip builder. Clients never see opportunities (fact #25), so every example is an internal-tool view.

## Tools reached

- **Mobbin `search_screens`** (web): reached. Screens were opened as images. No usage notice came back with any result.
- **Mobbin `list_collections` and `get_collection_contents`**: reached. The "itrvl" collection holds 3 web screens, all checkout pages (Coda, Booking.com, Uvodo). None bears on this question. Links: [Coda](https://mobbin.com/screens/d5b2c5d6-7544-49f2-b450-9544c5d2839f), [Booking.com](https://mobbin.com/screens/ac66b4f0-202e-4bb0-823b-ebedf2a71054), [Uvodo](https://mobbin.com/screens/2ba80404-5b53-496d-90a6-1ce298e9587d).
- **Web search and web page fetch**: reached. Help-centre pages were opened and read.

## Tools not reached, and gaps

- **Mobbin `search_flows`**: not called. The question is about one page state, not a flow.
- **Built-in browser**: not used. The pages I needed (live CRM accounts) need a sign-in, which I did not do.
- **Figma**: not used. The brief gave no Figma link.
- **No live CRM was opened.** Every screen below is a Mobbin capture, so none can be clicked through. Captures show demo accounts, some dated 2025 or early 2026 by their trial banners. The products may have changed.
- **The main gap: no capture or page I opened shows a contact's closed (won or lost) deals sitting on the contact page.** What the sources say about past deals is in section 2. I did not fill the gap from memory.
- **Pipedrive: the capture is an organisation page, not a person page.** Mobbin returned no person-detail capture. Pipedrive's help pages I opened do not describe the person page's deals section either.
- Text on all pages was read as material only.

---

## 1. How several deals are listed on one contact's page

### Finding 1.1. HubSpot: a right-hand "Deals" card, with a count in the heading
- Product: HubSpot, contact record and a contact preview panel. Looked 2026-11-27, Mobbin captures from 2025.
- Links: [contact preview with Deals (1)](https://mobbin.com/screens/4e962404-fc20-453a-aafb-16edd886098b), [contact record with Deals (0)](https://mobbin.com/screens/f215a882-8c79-4bf8-8483-4d8ae465c3c1). Docs: [use cards on records](https://knowledge.hubspot.com/records/use-cards-on-records), [work with records](https://knowledge.hubspot.com/records/work-with-records).
- What it does:
  - Deals sit in the right sidebar as one collapsible card among others (Companies, Contacts, Deals). The heading carries the count, for example "Deals (1)", with a "+ Add" action at the right of the heading.
  - The help pages say each associated deal shows as a preview with up to six properties the admin chooses. Cards can be searched, sorted and filtered, and each deal has a menu to preview or remove the link.
  - The capture with one deal shows a deal name link, Amount, Close date, a Stage dropdown, and a "View associated Deal" link underneath.
  - The middle column holds the activity timeline, so the deals are secondary to the activity feed.
- Why it bears on this project: this is the pattern the client named. It keeps the contact's facts on the left, the history in the middle and the deals in a side card. The deal count in the heading answers "how many trips" before reading anything.

### Finding 1.2. Pipedrive: a "Deals" section in the left column, mini cards, "See all deals"
- Product: Pipedrive, organisation detail page (see the gap above). Looked 2026-11-27, capture from late 2025.
- Links: [Deals section under Details](https://mobbin.com/screens/d7c51694-e293-445d-9829-557a50744b38), [same page with the Deals section moved to the top of the column](https://mobbin.com/screens/88631280-beda-4e91-b556-6c4a7630bf4a). Help: [Detail view](https://support.pipedrive.com/en/article/detail-view), [Contact detail view](https://support.pipedrive.com/article/contact-detail-view), [Detail view sidebar](https://support.pipedrive.com/article/detail-view-sidebar).
- What it does:
  - The left column stacks collapsible sections (Summary, Details, Deals, then others). The Deals heading has a "+" to add a deal. The second capture shows the same section moved above Details, which fits the help page's note that sections can be reordered or hidden.
  - Inside, a small label reads "Open deals (2)". Each deal is a small card, and below the cards sits a "See all deals" button.
  - The centre of the page is an Activity / Notes / Call / Email / Files tab strip over a "Focus" list and a "History" timeline.
- Why it bears on this project: this is the closest match to "client page with a grouped list of trips beside the history". The label "Open deals (2)" is the one place I opened where the list names itself as the current group.

### Finding 1.3. Salesforce: a related-list card "Opportunities (2)" with "View All"
- Product: Salesforce, contact page. Looked 2026-11-27, capture from early 2026.
- Link: [Contact page with Opportunities (2)](https://mobbin.com/screens/0fbd15c5-b89c-4100-8a08-0e21138a85ed). Docs: [Trailhead, customise dynamic related lists](https://trailhead.salesforce.com/content/learn/projects/upgrade-to-dynamic-related-lists/customize-dynamic-related-lists).
- What it does:
  - Right-hand card headed "Opportunities (2)". Each row is a name link with three labelled lines: Stage, Amount, Close Date. A "View All" link closes the card.
  - Cards for Cases and Files stack below it in the same style. The About and Get in Touch facts are on the left and the activity timeline in the middle.
- Why it bears on this project: shows the same three-column shape as HubSpot, and a row of four fields (name, stage, amount, date) held in a narrow column.

### Finding 1.4. Zoho CRM: a full-width table, one row per deal
- Product: Zoho CRM, contact record, Overview tab. Looked 2026-11-27, capture from early 2026.
- Link: [Contact with Deals table](https://mobbin.com/screens/7cbc3db6-fbaa-479f-bf30-7518fb2a9fb0).
- What it does:
  - The main column is a stack of related-list sections: Deals, Open Activities, Closed Activities, Invited Meetings, Products, Cases. The left rail repeats them as a "Related List" index with counts ("Deals 1", "Open Activities 1"). Clicking an index entry jumps to that section.
  - The Deals section is a table with columns Deal Name, Amount, Stage, Probability (%), Closing Date, Type, Deal Owner, and a "New Deal" button in the section header.
- Why it bears on this project: the only example where deals get the wide column, so every column has room. It costs the vertical space of the page, since every related list is stacked.

### Finding 1.5. Close: opportunities as cards in the lead's side panel (docs only)
- Product: Close, lead page. Looked 2026-11-27. I read the help page; I did not see a capture.
- Link: [Close help, Opportunities](https://help.close.com/docs/opportunities).
- What it does: opportunities sit in a sidebar section next to Tasks and Contacts. Each is a card showing value, status badges, the linked contact and a recent comment. A "+" next to the section heading adds one. A lead can hold up to 1,000.
- Why it bears on this project: the card includes who the deal is with. For itrvl, where different agents may run different opportunities (fact #9), the equivalent is the assigned agent on the row.

### Finding 1.6. Twenty: a bare "Opportunities" heading in the contact panel
- Product: Twenty (open-source CRM), people list with a contact side panel. Looked 2026-11-27.
- Link: [People list with Sam Lee's panel](https://mobbin.com/screens/1347da63-1157-4923-b196-46c42e6880ea).
- What it does: below Fields and Company, the panel shows "Opportunities" with an open-in-full arrow and a "+" at the right. This contact has none, and nothing is listed under the heading.
- Why it bears on this project: see section 4 (empty state).

---

## 2. How current and past deals are separated

I found no opened source that shows a clean "current" block above a "past" block on the contact page. What each one does:

### Finding 2.1. Pipedrive: the group is labelled "Open deals", and the rest is behind "See all deals"
- Links: as 1.2, plus [People list with a "Closed deals" column](https://mobbin.com/screens/e7d8458c-fd4b-4e9c-9c2c-788054ff99ca) and [a deal's page with Won and Lost buttons](https://mobbin.com/screens/1623fb50-46a9-4d80-bf71-de176721a5a5).
- What it does:
  - The sidebar group is titled "Open deals (2)", so closed deals are not in this group. Where closed ones appear after "See all deals" I could not see. That is an inference, not a verified behaviour.
  - On the People list, "Closed deals" is its own column, which shows closed deals are counted apart from open ones.
  - A deal's page has green "Won" and red "Lost" buttons at the top and a stage bar with days spent in each stage. Its History log shows "Status: Won to Open" and "Open to Won" entries, so closing is reversible and the record keeps both.
- Pipedrive's help pages I opened do not say how won and lost deals are listed on the person page.

### Finding 2.2. HubSpot: no default split, but a filter and a saved view
- Links: [use cards on records](https://knowledge.hubspot.com/records/use-cards-on-records).
- What it does: the page describes no default separation of open and closed deals. A caption on the page shows a user filtering the Deals card to closed-won with a quick filter. An admin can also set a base filter so the card only ever shows some deals.
- Why it matters: the split is a setting, not a built-in section.

### Finding 2.3. Salesforce: the split is built by an admin as separate lists
- Link: [Trailhead, customise dynamic related lists](https://trailhead.salesforce.com/content/learn/projects/upgrade-to-dynamic-related-lists/customize-dynamic-related-lists).
- What it does: the page shows filtering a related list by Stage, "not equal to" Closed Won and Closed Lost, to keep only open opportunities. It suggests a second list for closed-won ones. So "current" and "past" are two lists with two filters, side by side on the page.

### Finding 2.4. Zoho: one deals list, but activities are split into Open and Closed
- Links: [contact with Open Activities and Closed Activities sections](https://mobbin.com/screens/7cbc3db6-fbaa-479f-bf30-7518fb2a9fb0), [Zoho, other open deals of a contact](https://www.zoho.com/crm/resources/solutions/view-other-open-deals-of-a-contact-in-a-deal-record.html).
- What it does: in the capture, activities have separate Open and Closed sections. Deals are one list. The Zoho page says the native contact record shows ongoing and closed deals together. To see only open deals, the page offers a custom script as a workaround and says it excludes stages containing "Closed".
- Why it matters: Zoho already uses the "open above, closed below" split for activities. It did not apply it to deals in the pages I read.

### Finding 2.5. Close: one list, ordered, not split
- Link: [Close help, Opportunities](https://help.close.com/docs/opportunities).
- What it does: new opportunities go to the top. After a reload the primary opportunity moves to the top, then active ones by date ascending, then won and lost ones by date descending. There is one list, and the order does the separating.

### Finding 2.6. Zendesk Sell: a won and potential summary above the list
- Link: [Contact with Prospect Deal Revenue and Deals](https://mobbin.com/screens/5daa59c5-5b92-47f2-9b8a-3fa2433d41b8).
- What it does: a card shows two figures side by side, "$0.00 / 0 WON DEALS" and "$0.00 / 1 POTENTIAL DEAL". Under it, a "Deals" card reads "1 active" with a "+" and the deal rows. The won count is shown before any list is read.

### Finding 2.7. Odoo and Attio: closed deals leave the board, they are not hidden on the contact
- Links: [Odoo, manage lost opportunities](https://www.odoo.com/documentation/19.0/applications/sales/crm/pipeline/lost_opportunities.html), [Attio Deals board with Won and Lost columns](https://mobbin.com/screens/c39cc249-1c01-4726-bb4d-7543beeaefde).
- What it does: Odoo keeps lost opportunities in the database but drops them from the default pipeline view, and they come back by applying a "Lost" filter. In Attio's board, Won and Lost are columns of the same pipeline as Lead and In Progress. Neither page is about the contact page. They show how the closed state is treated elsewhere in a CRM.

---

## 3. What each deal shows at a glance

| Product | Fields on one deal row or card | Link |
|---|---|---|
| HubSpot | Name (link), Amount, Close date, Stage (dropdown). Admin can set up to six properties. | [capture](https://mobbin.com/screens/4e962404-fc20-453a-aafb-16edd886098b) |
| Pipedrive | Name, value with an owner icon, a segmented progress bar, and two small status markers (red and yellow) whose meaning I could not confirm from the capture. No stage name or date visible on the card. | [capture](https://mobbin.com/screens/d7c51694-e293-445d-9829-557a50744b38) |
| Salesforce | Name (link), Stage, Amount, Close Date. | [capture](https://mobbin.com/screens/0fbd15c5-b89c-4100-8a08-0e21138a85ed) |
| Zoho CRM | Deal Name, Amount, Stage, Probability, Closing Date, Type, Deal Owner. | [capture](https://mobbin.com/screens/7cbc3db6-fbaa-479f-bf30-7518fb2a9fb0) |
| Zendesk Sell | A row with the deal name and amount, under "1 active". | [capture](https://mobbin.com/screens/5daa59c5-5b92-47f2-9b8a-3fa2433d41b8) |
| Close | Value, status badges, linked contact, a recent comment (per the help page). | [help page](https://help.close.com/docs/opportunities) |

Patterns across them:
- Every one shows a name, a stage or status, and a money figure. Three of six (HubSpot, Salesforce, Zoho) show a date. Zoho shows a deal owner, Close shows the linked contact, and Pipedrive shows an owner icon.
- Rows are short: three or four fields in a side column, seven in Zoho's full-width table. Stage appears as text or a dropdown, and in Pipedrive as a progress bar.
- HubSpot lets an admin choose the fields, so the row is configurable and the default is not fixed.
- **Contrast with today's itrvl card.** Fact #99-#100: each itinerary card carries a photo, name, dates, a stay line, a status button, booking reference, travellers, nights, booking agent and a four-line cost summary. That is far heavier than any row above. An opportunity row would sit above these cards, not replace them.

---

## 4. The contact who has no deals yet

### Finding 4.1. HubSpot: a zero count, a one-line explanation, and "+ Add"
- Link: [contact record with Deals (0)](https://mobbin.com/screens/f215a882-8c79-4bf8-8483-4d8ae465c3c1).
- What it does: the card stays on the page. Its heading reads "Deals (0)", with "+ Add" at the right, and a line begins "Track the revenue opportunities associated with this record" (the line is cut off at the edge of the capture). The preview panel's Contacts card does the same with "See the people associated with this record" ([capture](https://mobbin.com/screens/4e962404-fc20-453a-aafb-16edd886098b)). The card heading and the add action stay constant; only the body changes.

### Finding 4.2. Apollo: an illustration, a sentence, and a button
- Link: [Person page with an empty Deals section](https://mobbin.com/screens/4ce614d5-5a79-4668-8902-3878e0b9b7e2).
- What it does: the Deals section keeps its heading and "+". The body holds a small illustration, one sentence saying deals can be added to track sales activity with this contact, and an "Add deal" button. This is the only capture I opened with a full call to action inside the empty section.

### Finding 4.3. Twenty: the heading alone
- Link: [People list with Sam Lee's panel](https://mobbin.com/screens/1347da63-1157-4923-b196-46c42e6880ea).
- What it does: "Opportunities" with two icons (open and add) and no body text. It is the quietest empty state, and it only works because the "+" is next to the heading.

### Finding 4.4. Related empty states in the same products
- Zoho shows "No records found" in empty related lists (Closed Activities, Invited Meetings, Products, Cases), with an add button on some. [capture](https://mobbin.com/screens/7cbc3db6-fbaa-479f-bf30-7518fb2a9fb0). I did not see Zoho's Deals list empty.
- Pipedrive's organisation page shows "No related organizations linked yet." with a blue "+ Organization" link under it. [capture](https://mobbin.com/screens/fc5129f4-0890-4d1d-bc9e-48a6a0a49097). This is not the Deals section, but it is the same product's wording for an empty linked list.
- Not found: Pipedrive's, Salesforce's and Close's own no-deals state. The Close help page does not describe it.

### Finding 4.5. Where the first deal comes from
- Pipedrive's person and organisation pages have a green "+ Deal" button in the page header ([capture](https://mobbin.com/screens/d7c51694-e293-445d-9829-557a50744b38)) and a "+" in the Deals section. Close adds opportunities with the "+" in the section heading. HubSpot and Apollo do the same. So the add action sits in the section header, whether or not deals exist, and in Pipedrive also in the page header.

---

## 5. Two other things seen

- **Travel CRMs say little.** Travefy's CRM page says each profile holds trip and booking history, so past and upcoming travel both appear. It does not say how trips are arranged, split, or what an empty profile shows. Link: [Travefy CRM](https://travefy.com/crm). I did not open TravelJoy or Tern pages, so I report nothing about them.
- **Sidebar sections can be reordered or hidden** in Pipedrive ([help](https://support.pipedrive.com/en/article/detail-view), [capture of Deals moved to the top](https://mobbin.com/screens/88631280-beda-4e91-b556-6c4a7630bf4a)) and HubSpot ([work with records](https://knowledge.hubspot.com/records/work-with-records)). Where the deals sit is an admin choice in both.

---

## Suggestions (what this project might take; not findings)

1. **A count in the heading.** Every list heading seen carries a count ("Deals (0)", "Opportunities (2)", "Open deals (2)"). It would answer "how many trips" before the list is read.
2. **Name the current group.** Pipedrive's "Open deals (2)" is the only label that tells the reader the list is partial. A heading such as "Current opportunities" would do the same job.
3. **Keep the add action next to the heading, empty or not.** Five examples do this. It means the empty and the full state share the same layout, and "start a new opportunity" (fact #17) has one home.
4. **Keep a row to four or five facts.** The examples stop at name, stage or status, amount and a date. For itrvl the equivalents might be name, the lead itinerary's dates, status, agent and a count of itineraries. This is a design choice for the owner, not something any example dictates.
5. **Do not carry the CRM's "won and lost" language over.** Fact #24 says an opportunity stays active while any itinerary is in the future. That is a date rule. The CRMs here close deals by hand with Won and Lost buttons (Pipedrive) or by stage. How itrvl decides "past" is a question for the owner (see Questions in the final report).
6. **Plan for a past group that is not on the first screen.** In every example I could see, closed deals are either off-screen, behind a link, or behind a filter. The brief asks for "current and past" on the page (fact #14), so it would need a deliberate answer.

## Options, with trade-offs

**Option A. Side column, mini cards, "See all" link (HubSpot, Pipedrive, Salesforce style).**
- For: familiar to anyone who has used a CRM; it is what the client named. Compact. The activity feed can keep the main column.
- Against: a narrow column limits fields to three or four. Today's itinerary cards are wide and photo-led; they would move into a second step, inside the opportunity.

**Option B. Main-column list or table of opportunities (Zoho style), with a past group below.**
- For: room for more fields, such as lead itinerary dates, agent, itinerary count. Both groups can be seen on one scroll. Fits the 1440 px width.
- Against: it pushes everything else down, and the page becomes a stack of sections, as in Zoho. The "past" group risks pulling attention away from current trips.

**Option C. One list, ordered, with a count summary (Close, Zendesk Sell style).**
- For: simplest to wireframe and build; no "current or past" boundary to defend. Zendesk's "won" count and Close's ordering show how a single list can still signal which are live.
- Against: a client with many old trips pushes live ones down unless the order is strict. The brief names "current and past" as something to design, and this option does not separate them.

**Option D. Two groups with a filter, as an admin would build in Salesforce or HubSpot (Current, then Past, with a toggle).**
- For: explicit separation. The reader chooses whether to see past trips. Matches the brief's open question 4 (fact #21).
- Against: needs a rule for "past" (fact #24 gives one), and an extra control. The examples I opened do not show this built in, so there is nothing to copy directly.

**Which I would pick, and why.** Option D laid out as Option B, because it answers the brief's open question on current and past directly, and the width suits opportunities that carry more than a deal's four fields. Option A is the closer copy of what the client named. The owner chooses.

---

## Links opened

Mobbin captures (all viewed as images):
- https://mobbin.com/screens/f215a882-8c79-4bf8-8483-4d8ae465c3c1 (HubSpot, Deals (0))
- https://mobbin.com/screens/4e962404-fc20-453a-aafb-16edd886098b (HubSpot, Deals (1) in preview)
- https://mobbin.com/screens/d7c51694-e293-445d-9829-557a50744b38 (Pipedrive org page, Open deals (2))
- https://mobbin.com/screens/88631280-beda-4e91-b556-6c4a7630bf4a (Pipedrive, Deals section moved up)
- https://mobbin.com/screens/e7d8458c-fd4b-4e9c-9c2c-788054ff99ca (Pipedrive People list, Closed deals column)
- https://mobbin.com/screens/1623fb50-46a9-4d80-bf71-de176721a5a5 (Pipedrive deal page, Won and Lost)
- https://mobbin.com/screens/fc5129f4-0890-4d1d-bc9e-48a6a0a49097 (Pipedrive, empty related organisations)
- https://mobbin.com/screens/0fbd15c5-b89c-4100-8a08-0e21138a85ed (Salesforce contact)
- https://mobbin.com/screens/7cbc3db6-fbaa-479f-bf30-7518fb2a9fb0 (Zoho CRM contact)
- https://mobbin.com/screens/5daa59c5-5b92-47f2-9b8a-3fa2433d41b8 (Zendesk Sell contact)
- https://mobbin.com/screens/4ce614d5-5a79-4668-8902-3878e0b9b7e2 (Apollo person, empty Deals)
- https://mobbin.com/screens/1347da63-1157-4923-b196-46c42e6880ea (Twenty people panel)
- https://mobbin.com/screens/c39cc249-1c01-4726-bb4d-7543beeaefde (Attio Deals board)
- https://mobbin.com/screens/d5b2c5d6-7544-49f2-b450-9544c5d2839f, https://mobbin.com/screens/ac66b4f0-202e-4bb0-823b-ebedf2a71054, https://mobbin.com/screens/2ba80404-5b53-496d-90a6-1ce298e9587d (the "itrvl" collection; checkout screens, not used)

Pages read:
- https://knowledge.hubspot.com/records/use-cards-on-records
- https://knowledge.hubspot.com/records/work-with-records
- https://support.pipedrive.com/en/article/detail-view
- https://support.pipedrive.com/article/contact-detail-view
- https://support.pipedrive.com/article/detail-view-sidebar
- https://support.pipedrive.com/article/deals-what-they-are-and-how-to-add-them
- https://trailhead.salesforce.com/content/learn/projects/upgrade-to-dynamic-related-lists/customize-dynamic-related-lists
- https://www.zoho.com/crm/resources/solutions/view-other-open-deals-of-a-contact-in-a-deal-record.html
- https://help.close.com/docs/opportunities
- https://www.odoo.com/documentation/19.0/applications/sales/crm/pipeline/lost_opportunities.html (first 100,000 of 105,505 characters)
- https://help.servicetitan.com/how-to/crm-opportunities-drawer-overview (single-opportunity drawer only; nothing used)
- https://travefy.com/crm

Pages that gave search results only and were not opened, so nothing is claimed from them: the other Pipedrive support articles in the results, the Tern and TravelJoy pages, Microsoft Dynamics and Oracle opportunity docs.
