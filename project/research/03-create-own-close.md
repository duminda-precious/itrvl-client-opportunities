# 03. Create, own and close a deal from a contact's page

**Question:** How do products let someone create a new deal from a contact's page with a default name they can rename, show who owns it, change the owner, and close it?

**Date looked:** 2026-11-27. Platform: desktop web only. Scope: the client details page only (decision 2026-11-27), so the builder's set-up pick is not covered. Clients never see opportunities (fact #25), so every example is an internal-tool view. Earlier reports: `01-deals-on-contact-page.md` (how deals are listed, the empty state, where the add action sits) and `02-primary-among-versions.md` (how a primary is marked and changed). Their findings are not repeated. Where this report reuses one of their screens, it says so.

**The project's side of the question** (facts #17, #21, #24, #125, #131, #140, #151): a designer creates an opportunity from the client page. Its name "defaults to the first itinerary's month and countries, for example 'Claire Whitman Botswana', and can be renamed." The brief leaves open how a designer creates, edits and closes one, and how it shows its owner and how ownership changes. The assigned-agent control moves from the client to the opportunity. An opportunity stays active while any itinerary is in the future (fact #24).

## Tools reached

- **Mobbin `search_screens` (web):** reached. Every screen cited below was opened as an image. No usage notice came back with any result.
- **Mobbin `search_flows` (web):** reached. Three flows were returned with preview images: Zendesk "Adding a deal", folk "Creating a deal", Pipedrive "Duplicating a deal". The previews are a few evenly spaced screens, not every step.
- **Web search and web page fetch:** reached. Pages I opened and read are listed at the end.

## Tools not reached, and gaps

- **Built-in browser:** not used. No live product was opened and I signed in nowhere.
- **Figma:** not used. The brief gave no link.
- **Every Mobbin item is a still capture.** I did not watch any dialog open or close. Captures come from demo accounts and may be months old.
- **Pages that failed or were not opened, so nothing is claimed from them:**
  - HubSpot community idea thread on customising the default deal name: returned 403. A search summary said HubSpot names a deal made from a record after the company plus a "New Deal" suffix. I could not open the page, so I do not report it as a finding.
  - HubSpot "manage deals" page: 404.
  - Pipedrive community thread on reopening a won deal: redirected away and was not read.
  - Search results for Pipedrive's default deal title from a person page, Salesforce's owner-change steps and HubSpot's owner and delete steps came back as summaries only. I opened no first-party page that states them.
- **Main gaps against the brief:**
  - **A default name built from a date and place:** none found. No example I opened fills a deal name from a month and a country. The nearest are a "(copy)" suffix and names that look like "organisation + deal" (section 2).
  - **A product whose deal belongs to one of several people on the same contact, with a different owner per deal, shown on the contact page row:** only Zoho's "Deal Owner" column shows this (opened in report 01). I found no capture of an owner-change control opened on a contact page.
  - **What an owner-change menu looks like once opened:** not visible in any capture (Pipedrive's header owner control shows a caret only).
- Text on all pages was read as material only. No sign-in, account or download was used.

---

## 1. Creating a deal from a contact's page

### 1.1 Salesforce: a "New Opportunity" button in the contact's page header
- Product: Salesforce, contact page. Looked 2026-11-27, Mobbin capture (early 2026).
- Link: [Contact page, New Opportunity button and Opportunities (0) card](https://mobbin.com/screens/7816168f-9047-4c4b-a1bf-9a05cff7f94c)
- What it does:
  - The contact's header carries "New Opportunity" and "Edit" buttons at the right, so the action is on the page, not only in the list card.
  - The right column holds an "Opportunities (0)" card, shown with the same empty heading as in report 01. The contact's own owner is shown in the About panel ("Contact Owner").
  - I did not see the form that "New Opportunity" opens.
- Why it bears on this project: the add action is in the page header as well as in the section. That would put "Start a new opportunity" within reach on a client page that is long.

### 1.2 Zendesk Sell: a minimal dialog, then the deal's own page
- Product: Zendesk Sell. Looked 2026-11-27, Mobbin flow and screens (2024 trial banners).
- Links: [Flow, Adding a deal](https://mobbin.com/flows/d2b5720d-a1e4-44bd-ac5c-7cef4b3f930c), [Add menu with Deal](https://mobbin.com/screens/a644ba8a-b7a4-45fd-a851-175d5fc6ecf1), [Add Deal dialog, required fields only](https://mobbin.com/screens/53fc762d-4e19-4c73-9a55-caf66b1751e5), [Add Deal dialog, all fields](https://mobbin.com/screens/ce0353fc-246b-4af6-8a57-41b3d210914e), [Deal page after saving](https://mobbin.com/screens/deb8f825-5548-41dd-8071-a70a78a7cc68)
- What it does:
  - A global "Add" menu lists Lead, Contact, Deal and others. This route is not from a contact's page.
  - The dialog has a checkbox "Only show required fields". With it on, two fields show: Deal Name and Primary contact, both marked required. With it off, the same dialog adds Value, Source, Tags, Stage, Win Likelihood, Owner, Estimated close date and Added on. Owner is a dropdown that already shows a name (Sam Lee).
  - Buttons are Cancel, "Save & view deal" and Save. A toast, "[deal name] saved", appears on the new deal's page.
  - The deal page puts the Owner, as an avatar chip with a name, at the top of the left column, above Deal value. An "Edit" button sits beside the title. An "Associated Contacts" card and a separate "Collaborators" card (empty, with a "+") sit in the right column.
- Why it bears on this project: this is the lightest create form I saw: two fields, a way to reveal the rest, and a choice of staying or landing on the new page. The "Collaborators" card is the only place I saw a second person attached to a deal alongside a single owner.

### 1.3 HubSpot: a side panel opened over the page, owner pre-filled
- Product: HubSpot. Looked 2026-11-27, Mobbin captures (2025).
- Links: [Create Deal side panel](https://mobbin.com/screens/995022b8-2018-41ba-8d21-52a91c5f706f), [Contact record with Deals card and "+ Add"](https://mobbin.com/screens/16a4c1d3-33e4-4f0b-9e93-aa2c470abf22), [Deals list with a deal's preview panel](https://mobbin.com/screens/6739614d-ffc5-4073-87bd-21de2cbeb640)
- What it does:
  - The panel slides in from the right with a teal header. Fields: Deal name and Pipeline and Deal stage (all required), Amount, Close date, Deal owner, Deal type, Priority. Deal owner already shows a name (Sam Lee).
  - Buttons: Create, "Create and add another", Cancel. A link "Edit this form" sits at the top of the panel, so an admin can change the fields.
  - On the contact record, the Deals section has "+ Add" in its heading and a line of explanation when empty (see report 01).
  - After creation, a deal opens in a right-hand preview panel from the Deals list. That panel starts with "About this deal" and the owner and an "Actions" menu.
- Why it bears on this project: a side panel keeps the client page visible behind it. The "Create and add another" button fits a client planning two trips at once (fact #9).

### 1.4 Zoho CRM: a side drawer opened from a record's related list, with the record carried in
- Product: Zoho CRM. Looked 2026-11-27, Mobbin capture.
- Link: [Create Deal drawer over a record](https://mobbin.com/screens/efaeb4e1-4c47-4167-acba-81642b2da9ea)
- What it does:
  - A wide drawer slides in from the right. The record behind it is dimmed.
  - Deal Owner is the first field, ahead of Deal Name. The right column ends with a read-only "Connected To" row (a lead and its name), so the link to the record the user came from is filled and locked.
  - Required fields have a red edge. Buttons are Cancel and Save at the top.
  - The Deal Name field holds "Apex Analytics Deal". The capture does not show whether Zoho filled that or the demo's author typed it.
- Why it bears on this project: Owner first, and the parent locked in as a read-only row, are the two things worth copying for an opportunity made from a client page.

### 1.5 folk: a modal with the title as a big editable line, "Create more", and an "Open" toast
- Product: folk (a CRM). Looked 2026-11-27, Mobbin flow and screens.
- Links: [Flow, Creating a deal](https://mobbin.com/flows/8a3ad7d4-f56b-4475-9fac-ed8c85dd764b), [Empty pipeline with "Create deal manually"](https://mobbin.com/screens/c31c766e-54f2-4873-b1c6-204458c9051c), [Create dialog](https://mobbin.com/screens/7eab948d-a21d-4ab5-860d-1e838eaa7894), [People picker open](https://mobbin.com/screens/f1d46287-e168-416e-acdb-be3311f8eb5f)
- What it does:
  - The dialog is headed "Create in [group name]". The deal's name is a large line at the top with an icon, not a labelled field. Below it: People (already holding the picked people), Companies, Status.
  - The footer has a "Create more" switch and a "Create deal" button.
  - After creating, the new card appears in the board and a toast reads "Your deal has been created" with an "Open" button. A second capture of the board shows the card with two avatars (the people on it), a third avatar and a status chip.
  - Status values on a deal include Closed-won and Closed-lost beside Lead, Qualified and Follow-up (see section 4).
- Why it bears on this project: the name is the most prominent thing in the dialog, which suits a name that is meant to be read and changed. The toast with "Open" leaves the designer on the client page and offers the new opportunity as a next step.

### 1.6 What each create form asks for
| Product | Container | Fields asked, in order | Owner | Link |
|---|---|---|---|---|
| Zendesk Sell | Dialog | Deal Name, Primary contact (rest behind a switch) | Pre-filled name | [capture](https://mobbin.com/screens/53fc762d-4e19-4c73-9a55-caf66b1751e5) |
| HubSpot | Right panel | Name, Pipeline, Stage, Amount, Close date, Owner, Type, Priority | Pre-filled name | [capture](https://mobbin.com/screens/995022b8-2018-41ba-8d21-52a91c5f706f) |
| Zoho CRM | Right drawer | Owner, Name, Account, Type, Next step, Source, Contact, Amount, Close date, Pipeline, Stage and others | First field, pre-filled | [capture](https://mobbin.com/screens/efaeb4e1-4c47-4167-acba-81642b2da9ea) |
| Apollo | Right panel | Name, Company, Pipeline, Stage, Close date, Owner, Amount, "Show custom fields" | Pre-filled, shows "(You)" and a clear "x" | [capture](https://mobbin.com/screens/c0181b7a-c4e6-4572-97ca-105acee05087) |
| Outseta | Dialog | Name, Stage, Account, Contacts, Amount, Owner, Due date | Pre-filled name | [capture](https://mobbin.com/screens/f096463a-fc33-4a78-a463-0e38a7fb5f0a) |
| Rox | Right panel | Name (placeholder "Required"), Owner, Stage, Company, Close date, Created by, Last edited by, Amount, People, Tags, Next step, Tasks | Pre-filled; a separate "Created by" row is locked | [capture](https://mobbin.com/screens/615ec2ea-512f-4f0a-9b2e-788211d40606) |
| Lightfield | Small dialog | Account, Opportunity name, Stage, Contacts (optional), a checkbox to pull in the account's unassigned activity | Not asked | [capture](https://mobbin.com/screens/7cd895ed-9fcf-48c1-b7cc-587f2f17ede8) |

- Five of seven show an owner already filled in when the form opens. Only Apollo's label ("You") says outright that it is the signed-in person. For the others I infer the same from the name matching the account's own user; the captures do not say.
- Rox adds "Created by" and "Last edited by" as locked rows, so owner and creator are kept apart.
- Lightfield's dialog is the smallest and is the only one whose parent is a required first field. In the same capture, typing into the Account field shows "No results for [typed text]" and nothing else offered, so a mistyped parent leaves no visible next step such as "create it".

---

## 2. The name: filled in by default, and renamed afterwards

I found no example that fills a deal's name from a date and a place. What I opened shows three things.

### 2.1 Pipedrive: names that look like "organisation + deal", a "(copy)" suffix on duplicates
- Product: Pipedrive. Looked 2026-11-27, Mobbin flow and screens.
- Links: [Flow, Duplicating a deal](https://mobbin.com/flows/f0bcc6fd-fa4b-4b5b-9c3d-1072cff68e2c), [Organisation page with "[Sample] Leon Digital Systems deal"](https://mobbin.com/screens/d7c51694-e293-445d-9829-557a50744b38), [Deals board](https://mobbin.com/flows/caa092c5-6c9a-4be2-9ddc-5fdc97f5aa07)
- What it does:
  - The duplicate flow shows a dialog "Are you sure you want to duplicate this deal?" with Cancel and Duplicate. The new deal opens with the same title plus "(copy)", and its history reads "Deal created".
  - On the organisation page and board, deal names read "[Sample] Leon Digital Systems deal" and "ASMobbin deal" next to the organisation of the same name. That pattern looks like an automatic name, but the Pipedrive help page I opened on adding deals does not say a name is filled, so I report only that the pattern is in the captures.
  - The deal's page shows the name as the page heading. I saw no rename control in the captures.
- Why it bears on this project: "(copy)" is the one visible default-name rule I could confirm. Copy to Builder and Duplicate land in the same opportunity (fact #19), so a name rule for a duplicated itinerary may be needed too, though that is not this report's scope.

### 2.2 Where renaming happens in the captures
- **Zendesk Sell:** an "Edit" button beside the deal's title ([capture](https://mobbin.com/screens/deb8f825-5548-41dd-8071-a70a78a7cc68)). I did not see what it opens.
- **Salesforce:** each field of a record has its own pencil icon, including Name, which edits it in place ([lead page](https://mobbin.com/screens/9c2a6ef6-f02b-4a72-a152-38b97272ad43)). This is a lead, not an opportunity.
- **folk:** the name is a large title line in the create dialog itself ([capture](https://mobbin.com/screens/7eab948d-a21d-4ab5-860d-1e838eaa7894)), so the user sees and can change it before saving.
- **Basecamp and Obvious (not CRMs):** a "Rename" item in a "..." menu on the project or document ([Basecamp](https://mobbin.com/screens/3b2a5bb5-682c-4b05-8419-2b38db63d82a), [Obvious](https://mobbin.com/screens/0d39dc2a-ddda-44e4-a55f-90181e37b6bb)). Basecamp's is "Rename & settings", which opens more than a name.
- Not found: a capture of a rename in progress, or a message saying a name was changed. Pipedrive's history log lists stage, status and value changes ([capture](https://mobbin.com/screens/79bfc260-531b-4cd9-bc7e-7764d1fc5b30)); I did not see a name change in it.

---

## 3. How the owner is shown, and changed

### 3.1 Showing it
- **Pipedrive, in the deal page header:** a small avatar, the owner's name and the word "Owner" under it, with a caret, at the right of the title and next to a follower count and the Won and Lost buttons ([capture](https://mobbin.com/screens/79bfc260-531b-4cd9-bc7e-7764d1fc5b30)). The caret implies a menu. I could not see it open.
- **Zendesk Sell:** an avatar chip with the name, first item of the deal's left column ([capture](https://mobbin.com/screens/deb8f825-5548-41dd-8071-a70a78a7cc68)).
- **Outseta:** "Owner" with a name in an Information panel at the right of the deal page, next to "Delete deal" in red ([capture](https://mobbin.com/screens/4e466d74-cc1d-42e1-9f7f-51f19e679f40)).
- **Zoho and HubSpot, in the list:** "Deal Owner" as a column (Zoho, [capture from report 01](https://mobbin.com/screens/7cbc3db6-fbaa-479f-bf30-7518fb2a9fb0); HubSpot, [Deals list](https://mobbin.com/screens/6739614d-ffc5-4073-87bd-21de2cbeb640), which also offers a "Deal owner" filter and a "My deals" tab).
- **Attio:** a deal inside a list shows "Owner" with an avatar and name among its fields ([capture](https://mobbin.com/screens/8415dcfb-b1f0-46b2-adf3-278d1aa56b3f)).
- **folk, on a board card:** after creating, the card shows several small avatars and names under the deal's title (seen in the [flow](https://mobbin.com/flows/8a3ad7d4-f56b-4475-9fac-ed8c85dd764b) preview; I cannot tell from it which avatar is the owner).
- Pattern: a name with a small avatar, labelled "Owner", at the top of the deal page or its first panel. Zendesk shows who owns it before any other fact.

### 3.2 Changing it
- **Salesforce:** a button "Change Owner" in the record's header, beside Convert and Edit ([lead capture](https://mobbin.com/screens/9c2a6ef6-f02b-4a72-a152-38b97272ad43)). It is a lead page, not a contact or opportunity. I did not see what the button opens.
- **Close:** the opportunity has a "User" field, and its docs say it is changed by editing the opportunity (pencil icon, change, save). The page gives no separate reassign step ([Close help](https://help.close.com/docs/opportunities)).
- **Pipedrive:** the header owner control (above). Its help page, which I opened, describes reassigning only in bulk: filter by the current owner, select all, edit the Owner field, confirm. It does not say whether the previous owner is recorded ([Pipedrive help](https://support.pipedrive.com/en/article/how-can-i-reassign-items-owned-by-one-user-to-another-user)).
- **Apollo and Zoho, in the create form:** a dropdown, with a clear "x" in Apollo ([capture](https://mobbin.com/screens/c0181b7a-c4e6-4572-97ca-105acee05087)). Clearing it leaves the field blank, so a deal with no owner is possible there.
- **Picker styles for choosing a person (not CRM, shown for how a person list looks):** a search box over a list of people with an "Invite" row ([Coda](https://mobbin.com/screens/86c1609a-d899-449c-b941-1dc1cea10ffe)), a search box over "Me" and others ([ClickUp](https://mobbin.com/screens/1e5b6f93-1dae-491d-ad87-b8f53b4a117e)), a multi-select that shows chosen people as chips ([Height](https://mobbin.com/screens/ea6a97f7-cde3-45d0-8f91-65889a6dad7b), [Wrike](https://mobbin.com/screens/62d1ad89-33f1-4b10-b564-674ff2d51187)), and a single-owner field next to a separate multi-person field ([Productboard](https://mobbin.com/screens/e9250086-6a75-407b-b6f0-4386579fb594), whose "Owner" and "Designer" are two rows).
- Not found: any confirmation on an owner change, a note telling the new owner, or a log line for it. Pipedrive's history log shows stage, value and status changes; none of the captures shows an owner change in it.

---

## 4. Closing, archiving, deleting, and reopening

### 4.1 Pipedrive: Won and Lost buttons, a reason, a reversible archive, a delete with 30-day restore
- Links: [Deal page with Won and Lost](https://mobbin.com/screens/79bfc260-531b-4cd9-bc7e-7764d1fc5b30), [Archive dialog](https://mobbin.com/screens/0be04495-008e-4fa4-bbad-6ed49b9f470e), [Lost reasons help](https://support.pipedrive.com/en/article/lost-reasons), [Delete a deal help](https://support.pipedrive.com/en/article/how-can-i-delete-a-deal-in-the-pipeline-view)
- What it does:
  - **Close:** green "Won" and red "Lost" buttons sit in the header. The help page says Lost opens a prompt asking for a reason, with an extra comment saved as a note. It does not say whether the reason is required.
  - **Reopen:** the history log in the captures has lines "Status: Open to Won" and "Status: Won to Open", so a closed deal can be put back and the log keeps both. This repeats a finding in report 01 (section 2.1) with a different capture.
  - **Archive:** a dialog titled "Are you sure you want to archive this deal" lists the effects: an archived deal can't be changed, including by automation or API, doesn't appear in pipelines, can be found in an archive view or by filter, is still counted in reports unless excluded, and can be unarchived at any time. Buttons are Cancel and a red Archive.
  - **Delete:** the help page says only deal admins, or users with the right permission, can delete, by dragging the card to a Delete target on the board. Deleted deals can be recovered for 30 days from a Restore page, then are removed.
- Why it bears on this project: this is the fullest set. Closed, archived and deleted are three different states with three different weights. The archive dialog says in plain words what stops working, and that it can be undone.

### 4.2 Salesforce: close through a path bar, "Change Closed State" to reopen
- Links: [Trailhead, close more deals](https://trailhead.salesforce.com/content/learn/modules/deal-tracking-with-salesforce-opportunities-quick-look/close-more-sales-deals-with-opportunities), [Lead page with a status path and "Mark Status as Complete"](https://mobbin.com/screens/9c2a6ef6-f02b-4a72-a152-38b97272ad43)
- What it does: closing an opportunity as won or lost is done by choosing "Closed" on the stage path, marking it complete, and picking Closed Won or Closed Lost. For an opportunity that is already closed, the same button reads "Change Closed State". The page does not describe reopening in steps, and it says moving back to an earlier stage is done by clicking that stage and "Mark as Current Stage".
- Why it bears on this project: the same button changes meaning once the item is closed, so reopening is the same control as closing, not a new one.

### 4.3 Close: change status, or delete with a trash icon, and reopening is not covered
- Link: [Close help, Opportunities](https://help.close.com/docs/opportunities)
- What it does: status is an editable field with defaults ending in Won and Lost. Marking Won sets the estimated close date to that day. Close may suggest moving a clearly lost deal to Lost in one click. A trash icon on the opportunity's card, or in the pipeline view, deletes only the opportunity, not the lead or the contact. The page does not cover reopening.

### 4.4 folk and Lightfield: closed is one of the statuses in a list
- Links: [folk, status list with Closed-won and Closed-lost](https://mobbin.com/screens/1b563400-e209-4f22-b0c8-ac06ede8618e), [Lightfield, stage list with Won and Lost](https://mobbin.com/screens/aae069c1-92bb-453c-a480-d5af6436b435)
- What it does: closing is picking a status, with Won and Lost at the end of the same dropdown as the working stages. There is no dialog and no reason in either capture. Reopening is picking an earlier status.

### 4.5 Archive and status changes outside CRMs, with a reason or an explanation of the effect
- [PandaDoc, "Change status manually"](https://mobbin.com/screens/bc60d701-cede-4f4c-ae81-8477267c18eb): a dialog with a "From" status and a "To" status in words (Completed to Declined), a private note for the reason (0 of 500), an optional attachment, a switch for sending a notification, and a warning that the manual change overrides the document's real status. A reason is asked for and the effect is named, but the note field is not marked required.
- [Luma, "Change Status"](https://mobbin.com/screens/e712a555-832d-4d76-9bed-2531e4674f93): three choices with a line under each saying what it does (Active, Coming Soon, Archived). The archive choice says it stops people subscribing or submitting. A separate red "Permanently Delete Calendar" link sits apart on the page.
- [Jira, archive toast](https://mobbin.com/screens/ab69fd03-2df3-445e-a9f9-60267e5f129c): after archiving a space, a toast reads "Project successfully archived" with "Go to archive" and "Restore" links. The menu above it keeps "Archive space" and a red "Delete space" apart.
- [OpenAI Platform, archive confirm](https://mobbin.com/screens/81e558c1-3f2b-4a95-959a-3ebd79b7618b): the user must type the project's name to confirm, and the text says archived projects can't be restored. It is the strongest guard I saw, and the opposite of reversible.
- Why it matters: none of the CRM captures shows a toast with an undo after closing. Jira's does for archiving.

---

## What the examples have in common (findings only)

- **A create form is short, and lets the person reveal more.** Zendesk's required-only switch and Lightfield's four fields are the short end. HubSpot's and Zoho's are long. An admin can edit HubSpot's form.
- **The owner is already filled in when the form opens.** In five of seven, and it can be changed in the same form. Apollo lets it be cleared.
- **The parent is carried in.** Zoho locks the record the user came from into a read-only "Connected To" row. Zendesk and Outseta ask for the contact or account as a field.
- **The new deal is reached in one of three ways after saving:** a "view deal" button next to Save (Zendesk), a toast with "Open" (folk), or a "Create and add another" button (HubSpot, Apollo).
- **No example fills a name from a month and a place.** The only visible rules are a "(copy)" suffix and a name that looks like "organisation + deal".
- **Renaming is an Edit button, an inline pencil or a "..." menu item.** None showed a rename in progress, and none logged a rename.
- **The owner sits at the top of the page, labelled.** It is changed through a control I could not see open, a header button, or an edit form. No example showed a note, a confirmation or a log line.
- **Closed, archived and deleted are separate things in the fullest example (Pipedrive).** Archive says what stops working and can be undone, delete has a time limit on recovery, and closing is a button.
- **Reopening is a known thing.** Pipedrive logs it, Salesforce reuses the close button for it, and the others are silent.

---

## Suggestions (what this project might take; not findings)

1. **Keep the create form to a name and an owner.** The parent client is already known from the page, so it can be a read-only row, as in Zoho's "Connected To". Everything else (dates, countries) could wait until the first itinerary exists. This follows Zendesk's required-only form and Lightfield's four fields. It also bears on the open question below.
2. **Show the default name as the large editable line in the dialog,** as folk does, so the designer sees and changes it before saving. The rule "month and countries" needs an itinerary that does not exist yet at creation (fact #140: building the first itinerary creates the first opportunity), so the form may need a fallback name. Ask the owner.
3. **Fill the owner with the person creating it, and show a label that says so,** as Apollo does ("You"). Keep "created by" apart from "assigned agent", as Rox does, since the assigned agent can change and the creator cannot.
4. **Show the owner as an avatar and name at the top of the opportunity,** with the word "Owner" or "Assigned agent" beside it. Fact #125 moves the assigned-agent control from the client to the opportunity, and Zendesk and Pipedrive both put it in that place.
5. **Make the owner change one control with a visible result.** None of the examples confirms or logs it. Because different agents handle different trips (fact #9), the new owner would need to know they were given it. This is a gap in what I found, not a pattern.
6. **Think of "close" as three things, not one.** Fact #24 makes "active" a date rule, so a person may not need a Won and Lost button. What the designer needs may be "set aside by hand" and "past". Pipedrive's archive wording (what stops working, can be undone) is the model for the hand-set case. Whether a manual close is needed at all is for the owner.
7. **Keep delete separate from close, and gate it by role,** as Pipedrive and Salesforce do. The brief's open question is "create, edit and delete" (fact #131), and who is responsible for them.
8. **Say what a reopened opportunity does.** With fact #24, an opportunity with a future itinerary is active, so a hand-closed one with a new future itinerary has to be reopened or stay closed. No example shows this rule.

## Options, with trade-offs

**Option A. A side panel from a header button and the section's "+", with name and owner pre-filled, and "Open" in a toast (HubSpot, Zoho and folk style).**
- For: keeps the client page visible. Owner already set. One short form. The toast offers the new opportunity without forcing a jump.
- Against: a side panel is another layer on a page that already has sections and tabs. The default name needs a rule, since the first itinerary does not exist yet.

**Option B. A small dialog with the name as the big editable line, and "Create and add another" (folk and HubSpot style).**
- For: smallest form, and fits a client who plans two trips at once. The name is the most prominent element, which supports renaming at the moment of creating.
- Against: a modal blocks the page. Anything beyond name and owner has to be edited later on the opportunity itself.

**Option C. Create with no form: one click makes "[Client name] [date]" and puts the name in edit mode on the new row.**
- For: fastest. The default name is visible and editable in place, with no dialog.
- Against: no example I opened works this way, so nothing is there to copy. Owner has to be set by default and changed afterwards. A mis-click makes an empty opportunity, and there is no example of how that is undone.

**Option D. Close as a three-way choice (set aside, archive, delete) with a dialog that names the effects, and an undo link after archiving (Pipedrive and Jira style).**
- For: matches the brief's three states (set aside by hand, cancelled, past). Each has its own weight. Archive is reversible.
- Against: more states to design and test. Fact #24 already closes an opportunity by date, so the manual close may only be needed for a trip that is dropped early.

**No pick is made here.** The owner chooses. One constraint any option has to meet: the default name needs a value when the opportunity is created, and the brief says it comes from the first itinerary (facts #17, #140).

---

## Links opened

Mobbin screens (all viewed as images):
- https://mobbin.com/screens/7816168f-9047-4c4b-a1bf-9a05cff7f94c (Salesforce contact, New Opportunity)
- https://mobbin.com/screens/9c2a6ef6-f02b-4a72-a152-38b97272ad43 (Salesforce lead, Change Owner and status path)
- https://mobbin.com/screens/a644ba8a-b7a4-45fd-a851-175d5fc6ecf1 (Zendesk Sell, Add menu)
- https://mobbin.com/screens/53fc762d-4e19-4c73-9a55-caf66b1751e5 (Zendesk Sell, required fields only)
- https://mobbin.com/screens/ce0353fc-246b-4af6-8a57-41b3d210914e (Zendesk Sell, all fields)
- https://mobbin.com/screens/deb8f825-5548-41dd-8071-a70a78a7cc68 (Zendesk Sell, deal page)
- https://mobbin.com/screens/995022b8-2018-41ba-8d21-52a91c5f706f (HubSpot, Create Deal panel)
- https://mobbin.com/screens/16a4c1d3-33e4-4f0b-9e93-aa2c470abf22 (HubSpot, contact record)
- https://mobbin.com/screens/6739614d-ffc5-4073-87bd-21de2cbeb640 (HubSpot, Deals list and preview)
- https://mobbin.com/screens/efaeb4e1-4c47-4167-acba-81642b2da9ea (Zoho CRM, Create Deal drawer)
- https://mobbin.com/screens/7cbc3db6-fbaa-479f-bf30-7518fb2a9fb0 (Zoho CRM, contact; also in report 01)
- https://mobbin.com/screens/c31c766e-54f2-4873-b1c6-204458c9051c, https://mobbin.com/screens/7eab948d-a21d-4ab5-860d-1e838eaa7894, https://mobbin.com/screens/f1d46287-e168-416e-acdb-be3311f8eb5f (folk, create flow)
- https://mobbin.com/screens/1b563400-e209-4f22-b0c8-ac06ede8618e (folk, status list)
- https://mobbin.com/screens/c0181b7a-c4e6-4572-97ca-105acee05087 (Apollo, Create deal)
- https://mobbin.com/screens/f096463a-fc33-4a78-a463-0e38a7fb5f0a (Outseta, Add Deal)
- https://mobbin.com/screens/4e466d74-cc1d-42e1-9f7f-51f19e679f40 (Outseta, deal page)
- https://mobbin.com/screens/615ec2ea-512f-4f0a-9b2e-788211d40606 (Rox, New Opportunity)
- https://mobbin.com/screens/7cd895ed-9fcf-48c1-b7cc-587f2f17ede8, https://mobbin.com/screens/aae069c1-92bb-453c-a480-d5af6436b435 (Lightfield, create and stage list)
- https://mobbin.com/screens/8415dcfb-b1f0-46b2-adf3-278d1aa56b3f (Attio, list entry with Owner)
- https://mobbin.com/screens/79bfc260-531b-4cd9-bc7e-7764d1fc5b30 (Pipedrive, deal page)
- https://mobbin.com/screens/d7c51694-e293-445d-9829-557a50744b38 (Pipedrive, organisation page; also in report 01)
- https://mobbin.com/screens/0be04495-008e-4fa4-bbad-6ed49b9f470e (Pipedrive, archive dialog)
- https://mobbin.com/screens/bc60d701-cede-4f4c-ae81-8477267c18eb (PandaDoc)
- https://mobbin.com/screens/e712a555-832d-4d76-9bed-2531e4674f93 (Luma)
- https://mobbin.com/screens/ab69fd03-2df3-445e-a9f9-60267e5f129c (Jira)
- https://mobbin.com/screens/81e558c1-3f2b-4a95-959a-3ebd79b7618b (OpenAI Platform)
- https://mobbin.com/screens/3b2a5bb5-682c-4b05-8419-2b38db63d82a (Basecamp), https://mobbin.com/screens/0d39dc2a-ddda-44e4-a55f-90181e37b6bb (Obvious)
- https://mobbin.com/screens/86c1609a-d899-449c-b941-1dc1cea10ffe (Coda), https://mobbin.com/screens/1e5b6f93-1dae-491d-ad87-b8f53b4a117e (ClickUp), https://mobbin.com/screens/ea6a97f7-cde3-45d0-8f91-65889a6dad7b (Height), https://mobbin.com/screens/62d1ad89-33f1-4b10-b564-674ff2d51187 (Wrike), https://mobbin.com/screens/e9250086-6a75-407b-b6f0-4386579fb594 (Productboard)

Mobbin flows (preview images viewed):
- https://mobbin.com/flows/d2b5720d-a1e4-44bd-ac5c-7cef4b3f930c (Zendesk, Adding a deal)
- https://mobbin.com/flows/8a3ad7d4-f56b-4475-9fac-ed8c85dd764b (folk, Creating a deal)
- https://mobbin.com/flows/f0bcc6fd-fa4b-4b5b-9c3d-1072cff68e2c (Pipedrive, Duplicating a deal)
- https://mobbin.com/flows/caa092c5-6c9a-4be2-9ddc-5fdc97f5aa07 (Pipedrive, Deals)

Pages read:
- https://support.pipedrive.com/en/article/deals-what-they-are-and-how-to-add-them (nothing on default names or owners)
- https://support.pipedrive.com/en/article/lost-reasons
- https://support.pipedrive.com/en/article/how-can-i-delete-a-deal-in-the-pipeline-view
- https://support.pipedrive.com/en/article/how-can-i-reassign-items-owned-by-one-user-to-another-user
- https://help.close.com/docs/opportunities
- https://trailhead.salesforce.com/content/learn/modules/deal-tracking-with-salesforce-opportunities-quick-look/close-more-sales-deals-with-opportunities

Opened but returned nothing usable, so nothing claimed: https://community.hubspot.com/t5/HubSpot-Ideas/Customize-default-deal-name/idi-p/252063 (403), https://knowledge.hubspot.com/object-settings/manage-deals (404), https://community.pipedrive.com/discussion/comment/15183 (redirect, not followed).

Also viewed, not used: Cofounder, Quo, 7shifts, Toggl Track, Notion, Trello, Asana, Square, Upwork, Attio create dialog, Employment Hero, Wrike workflow, Clerk, ClickUp statuses, Braintrust, Unity, Claude, Plane, Deel.
