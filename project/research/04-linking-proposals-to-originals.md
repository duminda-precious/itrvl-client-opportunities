# 04. Linking a proposal to the itinerary it came from, when the cards can be in any order

**Question:** How do products show that one item was made from another item, when the two can sit anywhere in the same list and several originals each have their own derived items, so that a non-technical person understands it at a glance?

**Date looked:** 2026-12-14. Platform: desktop web. Read as an internal-tool view for travel designers (not tech-savvy, client F-41, 2026-12-10). Earlier reports `01-deals-on-contact-page.md` and `02-primary-among-versions.md` are not repeated. Report 02 already covers "Primary" labels and "Set as primary" actions, so this report only touches the lead/favourite pairing briefly (section 9).

**The project's side of the question** (F-14, F-19, F-22, F-33, F-39, F-41, F-55, F-57, F-66, F-67, F-68; decisions 2026-12-05 to 2026-12-10; `ItineraryList.tsx`; `types.ts`):
- A proposal is a full itinerary of its own (own picture, dates, stays, team, cost summary, own eye). The link to its original is "only visual" (F-33). In the data it is one field, `parentId`, and the proposal comes straight after its parent in the order.
- Today a proposal card is drawn directly under its original, and a line in the gap left of the cards joins the two. A proposal's handle takes it only to the top (to become the lead); dropped anywhere else it goes back under its original. Dragging the original moves its proposals with it.
- Since 2026-12-14 (F-66, F-67, F-68): the agent orders cards freely; the top card is the favourite; the lead is a separate mark on any card; proposals can come from any confirmed itinerary, so there can be several originals with several proposals each. The line "breaks down" in that case.
- **Not settled:** whether a proposal may be moved away from its original, or always travels with it. This report judges each pattern under both.

## Tools reached

- **Mobbin `search_screens` (web):** reached. Every Mobbin screen described below was opened as an image.
- **Mobbin `search_flows` (web):** reached (two queries, "Jira clone issue" and "duplicate a project or document"). The flow screens used are named below.
- **Web search and page fetch:** reached. Pages named below were opened; what a page said is reported, nothing from a search-result summary alone.
- No usage notice (`ai_usage_notice`) came back with any Mobbin result.

## Tools not reached, and gaps

- **Figma and the built-in browser:** not used. The brief gave no Figma link, and no public page needed a live browser.
- **These pages did not open, so nothing is claimed from them:** Safari Portal help pages (both returned "Unauthorized"); Asana's subtasks help article (the body did not load); Jobber's quote-options article (404); Atlassian's `link-issues` page under the `jira-cloud-platform` address (404; the `jira-software-cloud` address did open); a Salesforce CPQ "original quote" related list (not found); a Material Design "color alone" page (not found); the NN/g trees or lists material (no NN/g article on trees came up); a 2017 study of ways of drawing hierarchy (the file opened as unreadable data).
- **Safari Portal, Ezus, Axus and Wetu's own version/revision features:** only Wetu's "copy" page opened. Ezus and Axus were not searched beyond the first query and are not described.
- **No direct study was found of how non-technical people read connecting lines or branch pictures.** The only evidence in this report on that is indirect (section 8). That gap matters, since F-41 rests on it.
- **Hover highlighting of related items, and colour or letter pairs of items:** I found no shipped example I could open. Guidance on colour is in section 8; hover is a gap. A search returned general advice that hover cues also need a focus cue; I did not open those pages, so it is not used.
- **Featured mark plus current/active mark on one list (brief item 9):** I did not find a clean example on Mobbin. Partial evidence only (section 9).
- **Mobbin captures are still images** of sample data, date not shown, and products change. I did not watch a drag happen anywhere. Text on every page was read as material only.

---

## Examples

### 1. A written reference on the item (the item says what it came from)

**1.1 Jira (clone): both items name each other, and the original lists every clone**
- Links: [Jira flow "Duplicating a task"](https://mobbin.com/flows/9d9a27f5-cd17-451a-9d4f-187ce9fb7536?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [the original, showing "is cloned by" with two clones](https://mobbin.com/screens/04a0d7c6-4191-4964-900f-96d05f55c73c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [the clone, showing "clones" the original](https://mobbin.com/screens/8c62f591-194a-4e6d-a033-c096fe7886a5?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [the toast after cloning](https://mobbin.com/screens/27d54dcd-f2be-454f-90cb-118e0bbecb0f?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Web: [Jira link types](https://support.atlassian.com/jira-software-cloud/docs/link-issues/). Looked 2026-12-14.
- Finding: the clone is a normal item whose title starts with "CLONE -". On the clone's page a "Linked work items" block says "clones" and shows the original with its key, title and status; the original is struck through there because it is done. On the original the same block says "is cloned by" and lists each clone with key, title and status (the flow screen shows two clones on one original). A toast right after cloning says the clone will be linked to the original. The help page says each link type is a pair of wordings so the link reads correctly from either side.
- Limit: the link lives inside the item's detail page, not in the list. I saw no list screen that shows it.
- Bears on the project: this is the plainest two-way written link seen: same words on both sides, status shown beside the name, several derived items listed on one original. It does not need the two to be near each other.

**1.2 Linear: in a flat list, the child carries its parent's name; inside the parent the children are listed with a count**
- Links: [Linear issue list, child items show "child > parent" and sit in a different status group from the parent](https://mobbin.com/screens/c61980d9-a5a7-4ccf-aac8-b3ba125e299a?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [project list, same pattern in the Done group](https://mobbin.com/screens/ef923b0e-9a40-4fdd-80f2-f3aafb4f36ce?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [the parent's page with "Sub-issues 0/4"](https://mobbin.com/screens/16e4d0c7-bf36-4daa-98f5-d3d31882cfec?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Web: [Linear docs, parent and sub-issues](https://linear.app/docs/parent-and-sub-issues). Looked 2026-12-14.
- Finding: in the list the child sits wherever the list's grouping puts it, and its row reads "child title > parent title" in a lighter weight. A parent in Todo has a small "0/4" progress count; its children appear in Backlog, far below. Nothing is drawn between them. On the parent's own page the children are a short list. The docs say sub-issues can be hidden or shown in a view and filtered (only top-level, only parents, only children).
- Bears on the project: the closest match to "the two can be anywhere". The relationship survives any order because it is carried in words on the child, plus a count on the parent.

**1.3 Oasis (travel-agent tool): "Copy of" name, a Version column, and one "Confirmed" trip per lead**
- Link: [Oasis help, managing trip versions](https://myoasisapp.freshdesk.com/support/solutions/articles/31000178219-managing-trip-versions-in-oasis). Looked 2026-12-14 (help page, no screen).
- Finding: a lead booking has a Trips tab listing every trip under it, so all versions are seen together. A copy is a separate trip, its name starts "Copy of...", and a Version column (numbers, dates or tags, chosen by the team) tells copies apart. Only one trip on a lead can be marked Confirmed; the rest "stay attached for reference". The page does not say how the Confirmed one is shown in the list.
- Bears on the project: a travel product where versions are grouped by a parent record and told apart by a plain Version word. The grouping is the lead booking, not a line.

**1.4 Tourwriter, Wetu, Safari Portal-style copies: the copy is an independent itinerary; nothing marks it as derived**
- Links: [Tourwriter, duplicate itineraries](https://learn.tourwriter.com/portal/en/kb/articles/duplicate-itineraries-suppliers-and-more), [Wetu, duplicate or copy an itinerary](https://knowledge.wetu.com/how-can-i-duplicate-or-copy-an-existing-itinerary). Looked 2026-12-14.
- Finding (Tourwriter): the copy's name starts "Copy of", you can overtype it, and the new itinerary appears at the top of the list with status reset to Proposal. The page mentions no continuing link to the original. (Wetu): the copy keeps the original's name and details; only the link and mobile code differ; the page does not say whether it stays linked. Safari Portal's page needs a sign-in and is not described.
- Bears on the project: the common travel-tool practice is a copy that stands alone. The client's rule (a proposal is traceable to its original) goes further than these tools do, so there is no travel-tool pattern to copy for the link itself.

**1.5 Craft, Descript, Framer, Jira dashboards: "Copy of" or "(Copy)" in the name, no other mark**
- Links: [Craft flow "Duplicating a document"](https://mobbin.com/flows/b6b2f354-a5a2-4850-9be6-c32adf6531e3?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [Descript flow "Duplicating a project"](https://mobbin.com/flows/4fa4e33b-d064-45c2-9f92-2de9ebcdb01e?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [Framer flow "Duplicating a project"](https://mobbin.com/flows/f3f5f090-210e-4ed4-a333-f8338e3f71e5?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [Jira flow "Duplicating a dashboard"](https://mobbin.com/flows/84616007-75bf-43aa-b380-a2a446f9bd2b?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Looked 2026-12-14.
- Finding: in Craft the new row reads "Copy of" and lands at the top of the list; in Descript it reads "... (Copy)" and sits in the list as a plain row beside the original; Framer names it "Untitled (copy)"; Jira's dialog proposes "Copy of Default dashboard". None draws a line or groups the copy.
- Bears on the project: the everyday way to say "made from" is a few words in the name. It is also the easiest thing for a non-technical person to read. Its weakness: it is the name, so it can be edited away.

### 2. A count or list on the original, and links in both directions

Covered in 1.1 (the original lists its clones with status) and 1.2 (a progress count on the parent), plus:

**2.1 QuickBooks Online: the link is shown from the newer item, and the original's status changes**
- Link: [QuickBooks help, progress invoices](https://quickbooks.intuit.com/learn-support/en-us/help-article/invoicing/set-send-progress-invoices-quickbooks-online/L0Ymm6WjR_US_en_US). Looked 2026-12-14 (help page; the Mobbin QuickBooks captures that came back did not show an estimate, so no screen is cited).
- Finding: an invoice made from an estimate has a "Linked transactions" section that names the estimate and opens it, with a Remove action to cut the link. The page does not say whether the estimate lists its invoices; it says a report can show estimates with their connected invoices. When an estimate is invoiced in full, its status becomes "Converted".
- Bears on the project: a two-way link is possible but the page shows it from one side only. The status word on the original ("Converted") is a way for the original to carry the story without a line.

**2.2 Figma branches: the branch names its main file; the main file's branch list is a separate window**
- Links: [Figma help, view and manage branches](https://help.figma.com/hc/en-us/articles/360063144053), [Figma help, review branch changes](https://help.figma.com/hc/en-us/articles/5693123873687). Looked 2026-12-14.
- Finding: inside a branch the top-left shows "File name / Branch name". A Branches window lists Active, Archived and Yours. The help page does not say how branches show in the file list. A search summary said a count appears under the file name; I did not open a page that says so, so it is not claimed.
- Bears on the project: a derived item that names its parent in a breadcrumb, with its siblings held in a separate list.

### 3. Containers: nested, stacked, tabbed, folded

**3.1 Asana: subtasks nested and indented under the parent, with a count and a fold arrow; a copy is a separate row**
- Link: [Asana list with subtasks nested under "Prepare Demo Materials"](https://mobbin.com/screens/d60f8a47-ce1e-40a5-95f6-7dcbe6acc2eb?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Looked 2026-12-14.
- Finding: the parent row has a fold arrow and a small subtask count; the open parent shows its subtasks indented below it. Further down, in another status group, the capture shows rows named "[Duplicate] ..." and "Duplicate of ..." as ordinary separate rows, greyed. (These look like sample data; I take them only as a naming habit.)
- Bears on the project: the "part of" pattern: children travel with the parent and fold into it. Proposals are not parts of an itinerary in the same sense; they are whole itineraries (F-33).

**3.2 ClickUp: grouped by status, a parent with a fold arrow and a subtask count**
- Link: [ClickUp list grouped by status; "Complete Dashboard Feature Screens" has a fold arrow and a count](https://mobbin.com/screens/ca307740-b31b-45b3-aa3b-19881a968a5b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Looked 2026-12-14.
- Finding: same as Asana: the parent folds its children; the count is small and sits on the row. Another capture ([ClickUp task page, Subtasks 0/7](https://mobbin.com/screens/0cb2c600-17a6-44bd-a722-a66a50b5aba7?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)) lists children as a table inside the parent.

**3.3 Triploft (travel-agent tool): several proposals for one trip as tabs, one marked Itinerary**
- Link: [Triploft help, add and manage proposal options](https://intercom.help/triploft-inc/en/articles/15362396-add-and-manage-proposal-options). Looked 2026-12-14 (help page, no screen).
- Finding: all alternatives belong to one trip. Each shows as a tab with an icon and a status word (Proposal, Itinerary, Archived). Only one can be the Itinerary: the one the client chose. A card under the tabs summarises that one. A three-dot menu on each tab duplicates or archives it. The page does not describe reordering.
- Bears on the project: tabs keep one trip's alternatives together and keep "the one that counts" separate from the order. They would hide all but one full itinerary card at a time, which the owner's "full itinerary in its own right" works against.

**3.4 Cloudscape table with nested resources: children inside the parent, sorted only within it**
- Link: [Cloudscape pattern, table with nested resources](https://cloudscape.design/patterns/resource-management/view/table-with-nested-resources/). Looked 2026-12-14.
- Finding: children appear indented under their parent when the parent is opened; each level sorts on its own (parents among parents, children within their parent); a matching child keeps its parent visible; very deep nesting is discouraged. Acting on a parent that also affects its children should be confirmed with the scope stated.
- Bears on the project: this is the design-system answer to "children travel with the parent and cannot be sorted away". It is the free-or-travel question answered one way: they travel.

**3.5 Gmail conversations: related messages gathered into one row**
- Link: [Gmail help, group emails into conversations](https://support.google.com/mail/answer/5900?hl=en). Looked 2026-12-14.
- Finding: replies are gathered into one conversation, newest at the bottom; a conversation splits off when the subject changes or it passes 100 messages. The page says nothing about how the count looks in the inbox list or whether one message can be pulled out, so those parts are not described. No Mobbin capture of Gmail itself came back.
- Bears on the project: shows "travels together" with one row for many items. The rule of when a thread splits is a useful reminder that a grouping needs a break-out rule.

### 4. Domain: quotes and change orders

**4.1 Houzz Pro: a change order is made from an approved estimate; the new document shows planned beside updated**
- Link: [Houzz Pro help, creating and sending change orders](https://pro.houzz.com/pro-help/r/creating-and-sending-change-orders). Looked 2026-12-14 (help page).
- Finding: you open the approved estimate, tick the lines that change, and choose Create Change Order. The change order shows, per line, a "planned" row (taken from the approved estimate, locked) and an "updated" row (editable, edited values highlighted in yellow). The change order bills only the difference. Change orders are found in a Change Orders list in the project's left menu. The page does not say whether the estimate shows the change orders made from it.
- Bears on the project: the strongest match for "a changed version of an already agreed thing". The product keeps the change orders in their own list and shows the link inside the document as planned versus updated, not as a line between list rows.

**4.2 Buildertrend: change orders are tied to the budget, not drawn against the original in the help text**
- Link: [Buildertrend help, change order overview](https://buildertrend.com/help-article/change-order-overview/). Looked 2026-12-14.
- Finding: the page says nothing about showing a change order against the original contract or estimate in the interface. It covers cost codes, a job price summary, an optional invoice on approval, and approval by email or the client portal. This is a gap, not a pattern.

**4.3 Salesforce CPQ amendments: a new quote and opportunity are named after the contract; the contract keeps the history**
- Link: [Trailhead, change an existing contract with Salesforce CPQ](https://trailhead.salesforce.com/content/learn/modules/contract-amendments-with-salesforce-cpq/change-an-existing-contract). Looked 2026-12-14 (training text, no screen).
- Finding: clicking Amend creates an amendment quote and an amendment opportunity, named "Amendment for contract" with the contract number. The original contract is not replaced; changes show on the contract's subscriptions list, and replaced lines get a terminated date.
- Bears on the project: the link is carried by the name (contract number inside the name) and by one parent record that keeps the whole history. The amendments are not sorted beside the contract.

**4.4 Tern: versions are made at publish and the activity log is read-only**
- Link: [Tern help, trip versioning](https://help.tern.travel/en/articles/8114228-trip-versioning-on-itineraries). Looked 2026-12-14.
- Finding: a version is made each time you publish to a client; the article does not say where versions are listed, how they are labelled, or how an agent compares them. Tern's separate duplicate-trip feature (a search result I did not open) is not described.
- Bears on the project: Tern's versions are a client-facing history, not a set of proposals on a list, so it shows no pattern to copy. Noted so it is not mistaken for one.

**4.5 Travefy: one Trip holds several itineraries and proposals; Copy has three destinations**
- Link: [Travefy help, trips overview](https://intercom.help/travefy/en/articles/10029659-trips-overview). Looked 2026-12-14.
- Finding: a Trip has a name, status, label and owner. The Copy button offers a new trip, an existing trip, or a duplicate inside the same trip, which implies one trip holds several. The article does not say how items inside a trip are ordered or labelled, or whether a duplicate is marked as a copy.

### 5. Side-by-side comparison

- Figma branch review ([help](https://help.figma.com/hc/en-us/articles/5693123873687)): changes listed by page; selecting one opens a comparison of branch against main, side by side or as an overlay, with arrows to step through. Houzz (4.1): planned and updated rows together. Confluence page history ([Mobbin capture](https://mobbin.com/screens/77180b0e-6b84-4e30-803f-de6961d99349?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)): versions listed as "Current (v. 3)", "v. 2", "v. 1" with a "Compare selected versions" button that allows only two at a time.
- Bears on the project: the project already has "Changes from [parent]" folding at the foot of the proposal card (decisions 2026-12-08). These examples put comparison inside the item or behind a button, not in the list layout. That part of the problem is already answered; the open part is only how the list says "this came from that".

### 6. Colour, number or letter pairs: no shipped example opened

I found no product I could open that pairs an original and its copy with a shared colour or letter. What I did open is the rule that bears on it (section 8). Jira (1.1) pairs by a key such as KAN-19 and Oasis (1.3) by a Version field; both are words, not colours.

### 7. Highlight related items on hover or focus: no example opened

None found (see gaps). Atlassian's drag guidance (section 8) uses a background highlight on the receiving container, only when items can move between containers.

---

## 8. Guidance, and what it says about lines, colours and containers

- **WCAG 1.4.1, use of colour** ([W3C Understanding page](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)): colour cannot be the only way to show information or to tell one element from another; add a shape, icon, pattern or text. Colour coding is still fine when another cue repeats it. Two colours with at least 3:1 contrast can count as the second cue, but where a person must tell one colour from another (green against red) an extra cue is still needed. [Carbon](https://carbondesignsystem.com/guidelines/accessibility/color) says the same in one line and suggests checking with a colour-blind simulator; it does not say what to pair.
- **Proximity** ([NN/g](https://www.nngroup.com/articles/gestalt-proximity/)): nearby items are read as related even when they look different; space is the main tool for saying what belongs together; distant items are easily missed; a layout that changes size can separate items that belong together. The article does not mention lists or cards.
- **Common region** ([NN/g video page](https://www.nngroup.com/videos/common-region-gestalt/)): items inside a shared boundary are read as a group that shares something. The page does not say when it fails.
- **Nested rows** (3.4, Cloudscape): children indented under the parent; each level sorted on its own; deep nesting discouraged.
- **Dragging** ([Atlassian, drag and drop guidelines](https://atlassian.design/components/pragmatic-drag-and-drop/design-guidelines)): show a visible handle when dragging is a main action; a 2 px line with a dot marks where an item will land, in the gap between stacked items; for trees, a border around the target shows "combine into it"; a background highlight on the receiving container only when items can move between containers; put a move action in the item's menu as a keyboard alternative; after the drop, flash the moved item briefly.
- **What I could not find:** evidence on how non-technical people read connecting lines or branch pictures. NN/g's pages on proximity and common region say nothing about connector lines. The only indirect support for F-41 in this report is that none of the examples above used a connecting line between list items; each used words, a count, a fold or a grouping. That is an absence in what I opened, not a finding that lines fail.

## 9. Featured mark and current mark on one list (brief)

- **Triploft** (3.3): the order of the tabs is the agent's, and a status word (Itinerary) marks the chosen one. **Oasis** (1.3): one trip per lead is "Confirmed"; the others stay in the Trips tab. In both, the "one that counts" is a word-and-icon status and position is separate.
- Report 02's examples (Upwork "Primary" group, HubSpot "Primary" label) already cover the word label. I found no product on Mobbin that shows a "featured/pinned" mark and a "current/default" mark together on one list; a search for it returned unrelated pages. This stays open.

---

## The seven situations, judged

How I read the evidence for each pattern. This table is my judgment from the findings above, not a finding. "Holds" means a person can still tell which card came from which without being told; "strained" means it works only with help; "fails" means it does not do the job.

Patterns: **P1** line outside the cards (today). **P2** the original's name written on the proposal, as a link. **P3** a count and a list of proposals on the original, as a link. **P4** P2 and P3 together, same words both ways. **P5** proposals folded inside the original's card. **P6** a frame or heading around an original and its proposals. **P7** a shared colour, letter or number on both. **P8** the partner card is outlined when the card is hovered or focused.

| | (a) one original, one proposal, side by side | (b) one original, four proposals | (c) two or three originals, each with proposals | (d) original far off screen from its proposal | (e) lead is third and has proposals; favourite on top is another | (f) original cancelled or inactive, or the proposal has become the lead | (g) near-identical names |
|---|---|---|---|---|---|---|---|
| **P1 line** | Holds | Strained: four joins on one edge | Strained: lines for several groups run side by side in the gap | Fails: a line cannot cross the cards between | Strained: line shows pairing but says nothing about which is the lead | Strained: a line to a faded or cancelled card still reads; a proposal-turned-lead has no good place for it | Holds: does not depend on names, but only if the two are adjacent |
| **P2 name on proposal** | Holds | Holds | Holds | Holds (Linear 1.2) | Holds | Strained: needs wording for "original cancelled" and "was a proposal of" | Strained: reads as a cut-off name; needs more than the name (dates or reference) |
| **P3 count on original** | Holds | Holds (says "4") but not which cards, so strained without a jump | Holds | Strained: count alone does not find them; needs a jump | Holds | Strained: what counts, open ones only? | Holds |
| **P4 words both ways** | Holds | Holds | Holds | Holds (Jira 1.1) | Holds | Strained: wording only | Strained: as P2 |
| **P5 folded inside the original's card** | Holds | Strained: four full cards inside one card is very tall; the fold helps | Holds | Not applicable if proposals travel; cannot be used if they are free | Holds | Strained: a proposal that becomes the lead has to leave the card | Holds |
| **P6 frame or heading around the group** | Holds | Holds | Holds | Not applicable if they travel; cannot be used if free | Strained: the frame competes with the lead mark | Strained: the group splits when a proposal becomes the lead | Holds: independent of names |
| **P7 shared colour, letter, number** | Strained: heavy for two cards | Strained: a code on every card | Strained: one code per original; with colour alone it fails 1.4.1; "code-style" risk (F-41) | Strained: works at a distance only if the person remembers it | Holds | Holds | Holds |
| **P8 hover or focus outline of the partner** | Holds as an extra | Holds as an extra | Holds as an extra | Strained: the partner is off screen, so the outline is not seen | Holds as an extra | Holds as an extra | Holds as an extra |

Reading across: no single pattern holds in all seven. P1 fails (d), which is the owner's point. P4 holds in all but the two cases that depend on wording, (f) and (g). P5 and P6 solve (d) only by forbidding it.

### The same patterns under each of the two open rules

| | If a proposal always travels with its original | If a proposal may be moved away |
|---|---|---|
| **P1 line** | Works, as today, in the adjacent cases only | Fails: the line cannot join cards that are apart |
| **P2 to P4 words** | Works; the words repeat what the position already says | Works; this is the only family that does not need adjacency |
| **P5 folded inside** | Works; it is the natural form | Not possible: a card cannot be both inside and elsewhere |
| **P6 frame or heading** | Works | Not possible without breaking the frame |
| **P7 codes** | Works but adds little | Works; carries the link at a distance |
| **P8 outline** | Little use (they are adjacent) | Useful when both are on screen |

Evidence on the two rules, from the examples: where the derived item is a whole item in its own right (Jira clone, Craft, Descript, Tourwriter, Oasis), it is free and the link is written. Where the derived item is part of the original (Asana, ClickUp, Cloudscape, subtasks), it travels and folds inside. Linear does both: the child is under its parent on the parent's page, and loose with the parent's name in a flat list. A proposal is a whole itinerary, so by this evidence it sits with the first group; the owner's instruction that it "moves with its parent" (decision 2026-12-08) sits with the second. Both are in use; neither is proven right for this project.

---

## Options

Each option is a way to show the link. Each is judged under both rules where it can be. Draft wording is plain language and uses the sample names (SAMPLE content) only to show the idea; the owner decides the words.

### Option 1. Words both ways, no line (P4, with P8 as an extra)
- **Original's card:** a small chip next to the name: "2 proposals". Pressing it scrolls to the first one and outlines it briefly; a second press goes to the next.
- **Proposal's card:** one line above the name: "Proposal of Japan for Christmas", a link that scrolls to the original and outlines it.
- **When a card is dragged:** each card moves alone, to any place. The words follow it, so nothing needs redrawing. (If the owner decides proposals travel, the original drags as a block with its proposals, as today.)
- **Draft wording for the edge cases:** original cancelled: "Proposal of Japan for Christmas (cancelled)". A proposal that has become the lead: "Was a proposal of Japan for Christmas". Near-identical names: show the full name, and add the dates after it only when two names start the same.
- **Trade-offs:** holds in every case in the table except where wording is needed; works under both rules; no code-style picture. The agent must read a line of text to see the link, which is slower than seeing a line; it needs the scroll-and-outline to do the work a line did. Names that are almost the same need extra words.
- **Backed by:** Jira (1.1), Linear (1.2), Oasis (1.3), Craft and Descript (1.5), Houzz (4.1), Salesforce (4.3).

### Option 2. Words, and the proposals stay directly under their original, set apart by a small heading (P4 plus P6-light)
- **Original's card:** unchanged, with "2 proposals".
- **Proposal's card:** sits under its original with a slim heading band above the first one: "Proposals of Japan for Christmas". The line outside the cards goes.
- **When a card is dragged:** the original drags with its proposals as one block. A proposal's handle does not move it out of the group; its only way out is the "Make this the lead" action, after which it leaves the group and shows "Was a proposal of...".
- **Trade-offs:** reads at once when adjacent and says the group is a group (proximity and common region, section 8); keeps the "travels" rule; no scroll needed. It fixes the owner's own wording ("under that, at the same level"). It does not allow a proposal to be apart (d never occurs). Several groups of four stack tall. A lead in the middle of the list sits inside a heading-less card while its proposals carry a heading, which needs a look.
- **Backed by:** Cloudscape (3.4), Asana and ClickUp (3.1, 3.2), Oasis (1.3), NN/g (section 8).

### Option 3. Proposals folded inside the original's card (P5)
- **Original's card:** a foot strip, as the cost summary now folds: "2 proposals" with an arrow. Opened, the proposal cards appear inside it.
- **Proposal's card:** the same card, shown inside; its fold heading "Changes from Japan for Christmas" stays.
- **When a card is dragged:** only the original has a handle; it takes its proposals with it. A proposal leaves only by "Make this the lead".
- **Trade-offs:** nothing outside the card, nothing to misread; the list gets shorter when folded. But a full proposal card inside a full card is very tall (the page already shows one or two cards per screen), a favourite or lead among proposals would be hidden inside another card, and a proposal that becomes the lead has to be pulled out. It also loses the owner's decision that a proposal is an independent itinerary (F-33).
- **Backed by:** Asana, ClickUp (3.1, 3.2), Cloudscape (3.4), Triploft (3.3, as tabs).

### Option 4. Words plus a shared pair mark (P4 plus P7)
- **Original's card:** "2 proposals" plus a small number badge, for example "No. 2".
- **Proposal's card:** "Proposal of Japan for Christmas" plus the same badge, "No. 2".
- **When a card is dragged:** each card moves alone; the badge carries the pairing at a distance.
- **Trade-offs:** makes a pair visible when two or three originals are on screen at once and helps with (g), since the badge does not depend on the name. But it adds a number to read on every card, it is the code-style mark the client called a risk (F-41), and colour alone cannot be the badge (WCAG 1.4.1). I found no shipped example of a shared badge between an item and its copy.
- **Backed by:** Jira keys (1.1), Oasis's Version field (1.3), WCAG 1.4.1 (section 8). No example of the badge itself.

### Combinations
Option 1 can be combined with Option 2's heading if the owner decides that proposals always travel. Option 1 with a number badge (Option 4) would answer near-identical names but adds the code-style mark.

## Which I would pick, and why

I would pick **Option 1**. It is the only one that holds in all seven situations except where wording needs care, (f) and (g), and it works whichever way the owner settles whether a proposal can be moved away: nothing in it depends on the cards being next to each other. The two products that handle the same problem most directly, Jira and Linear, use the same idea (the same words on both items, a count on the one with children), and neither draws a line. It also avoids a branch or code-style picture, which the client asked to avoid. Its weak point is the one I could not find evidence on: how fast a non-technical agent reads a line of words against a picture. That is worth a short test with real agents once a version exists. If the owner decides proposals always travel, I would add Option 2's heading, since adjacency is then free to use. The owner chooses.

## Open questions this report could not answer (for the lead to put to the owner)

1. May a proposal be dragged away from its original, or does it always travel with it? The evidence does not decide this; Options 2 and 3 need "always travels", Option 4 and the "free" form of Option 1 need "may move".
2. What should happen to the proposals when their original is cancelled or made inactive: stay, fade, or say so?
3. When a proposal becomes the lead, should its card keep saying "Was a proposal of X"?
4. Should the count on the original count open proposals only, or all, including one that has become the lead?
