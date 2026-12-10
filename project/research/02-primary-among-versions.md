# 02. One primary item among several versions

**Question:** How do products mark one item as the primary one among several versions or alternatives in a group, and how does the user change which one it is?

**Date looked:** 2026-11-27. Platform: desktop web only. Scope: the client details page only, inside one opportunity (decision 2026-11-27: an itinerary can't move to another opportunity). Clients never see opportunities (fact #25), so every example is read as an internal-tool view. Earlier report: `01-deals-on-contact-page.md` (how deals are listed on a contact page). Nothing from it is repeated here.

**The project's side of the question** (facts #11, #12, #16, #136, #141, #148): each opportunity has one lead itinerary, "the version that counts". It replaces today's "featured" itinerary. The others are active or inactive (set aside by hand, or cancelled). "Change the lead" means the designer makes a different itinerary the lead. Later a paid change proposal becomes the lead "the same way", and the agent can also promote one by hand if the client has not paid. Fact #21 leaves open how the lead is shown and changed, and notes that dragging was mentioned as one idea.

## Tools reached

- **Mobbin `search_screens` (web):** reached. Every screen below was opened as an image. No usage notice came back with any result.
- **Web search and web page fetch:** reached. Pages named below were opened and read.

## Tools not reached, and gaps

- **Mobbin `search_flows`:** not called. The question is about one state and one action, not a flow. As a result I saw no click-by-click flow of a primary being changed.
- **Built-in browser:** not used. No live product account was opened, and I signed in nowhere.
- **Figma:** not used. The brief gave no link for this question.
- **Two pages would not open and are not described:** the Conga CPQ "marking quotes as primary" docs (both URLs returned only a browser-support notice) and an Item Manager help article on reordering images (it returned a sign-in page, which I did not use).
- **Every Mobbin item is a still capture.** I did not watch a drag happen. Where a capture says "Drag to reorder" I report that; what the drag looks like in motion, and whether an undo follows, is not visible in any capture. Captures can be months old and the products may have changed.
- **No example was found of drag-to-reorder used to set a primary among versions or deals.** The two I could open (section 4) are photo galleries. This is the main gap against the client's dragging idea.
- **Close's own "primary opportunity" behaviour** is not covered here (report 01 touched its ordering). I did not open anything new on it.
- Text on all pages was read as material only.

---

## Examples

### 1. Upwork: two labelled groups, "Primary" above "Additional", a text link moves an item up
- Product: Upwork, billing methods in account settings. Looked 2026-11-27, Mobbin capture (date not shown).
- Link: [Upwork, Manage billing methods](https://mobbin.com/screens/3659b705-072f-4d9e-b7e4-43839e218253)
- What it does:
  - **Marking:** the list is split into two groups with headings, "Primary" and "Additional". The primary group has a one-line explanation of what primary means ("used for all recurring payments", paraphrased). The primary row has Edit and Remove links. The additional row has "Set as primary" and Remove.
  - **Control to change:** a plain text link "Set as primary" on the row of the item that is not primary.
  - **Confirmation or undo:** not visible in the capture.
  - **What happens to the old primary:** not visible. The layout implies it drops into "Additional" and gets the "Set as primary" link, but I did not see that happen.
- Why it bears on this project: it is the clearest "position as meaning" layout, where the primary is in its own labelled slot and the rest sit in a second labelled group. The heading explains the rule, so the reader does not have to guess what primary does.

### 2. HubSpot: a "Primary" label in a list, "Set as primary" in a three-dot menu, a dialog when replacing
- Product: HubSpot, the company associations on a contact record. Looked 2026-11-27, help page only (no capture opened).
- Link: [HubSpot, associate records](https://knowledge.hubspot.com/records/associate-records)
- What it does (as the help page describes it):
  - **Marking:** the primary company shows a "Primary" label in the association list.
  - **Control to change:** hover over another company in the card, open its three-dot menu, choose "Set as primary". When it replaces an existing primary, a dialog asks for a box to be checked before "Update".
  - **Old primary:** it stays in the list, still associated, and loses the label.
  - **Rule worth noting:** a contact must always have a primary. With one company, that one stays primary and the label cannot be removed. You cannot end up with none.
- Why it bears on this project: the closest match to "a CRM list where one row is the one that counts". It shows the "one is always primary" rule that fits "each opportunity has one lead itinerary". The dialog makes replacing a deliberate step.

### 3. IBM docs on a quote system: one primary quote per opportunity, switching has side effects
- Product: a Salesforce-based quote-to-order setup, described in an IBM documentation page. The page is titled in its URL "marking a quote as the primary quote". Looked 2026-11-27. I read the page and one community thread. I saw no screen.
- Links: [IBM docs, marking a quote as the primary quote](https://www.ibm.com/docs/en/SSGTJF/developerconcepts/c_SFS_ImplementationOfMarkingAQuoteAsThePrimaryQuote.html), [Trailblazer community thread on switching the primary quote](https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000A8sYxSAJ)
- What it does:
  - **Marking:** on the opportunity, the new primary quote gets a check mark and descriptive text, and its products appear in the opportunity's product list. The first quote created is primary by default. The primary quote drives analysis and reporting.
  - **Control to change:** the page does not name the control.
  - **Old primary:** the page says that marking a different quote primary cancels the inventory reservations on the old one, so the user has to reserve again for the new one. It does not say outright that the old quote loses its flag. One quote primary at a time is implied by the design.
  - **Side effect, from the community thread (one user's report, not the vendor):** while the primary switches, the opportunity amount briefly showed both quotes added together before settling on the new quote's amount, which tripped a large-deal alert.
- Why it bears on this project: this is the closest in meaning, since the primary quote is "the one that counts" for the opportunity. It shows that changing the primary can change other things the page shows (amount, reservations). For itrvl, the lead's dates, cost and status feed the opportunity row, and anything derived from them moves when the lead changes.
- I could not open the Conga CPQ pages that describe a "Mark as Primary" action with a confirmation. A search summary mentioned it. I did not read it, so I claim nothing from it.

### 4. Airbnb and Turo: drag to reorder, the first photo is the cover, the cover is badged
- Products: Airbnb (listing set-up, photos) and Turo (vehicle listing, photos). Looked 2026-11-27, Mobbin captures.
- Links: [Airbnb, Choose at least 5 photos](https://mobbin.com/screens/2d831848-fabf-4e12-84ff-69fdd09117e4), [Turo, Upload Photos](https://mobbin.com/screens/fe3e6532-c123-4c04-b3f5-1a0c4d410fa5). Also seen: [Etsy listing photos, first tile badged "Primary"](https://mobbin.com/screens/5245cac4-0b30-461b-943c-70d6c2e3d422).
- What it does:
  - **Marking:** Airbnb's first photo is shown large, a full row wider than the rest, with a "Cover Photo" badge in the corner. Turo's first tile carries a dark caption bar reading "Guests see this photo first". Etsy's first tile has a small "Primary" badge. In all three, the badge sits on the item, and the item is first.
  - **Control to change:** Airbnb's heading says "Drag to reorder". Turo's text says "Drag to reorder". Airbnb also has a "..." menu on each photo; I could not see what is in it. Etsy's capture shows no drag instruction, so I claim none for Etsy.
  - **Confirmation or undo:** none visible in the captures. Airbnb's page has a Next button and "Save & exit". Turo's capture shows no save button.
  - **Old primary:** it goes back to being one of the rest. The captures show the first slot only, not the moment of change.
- Supporting source for the save step: a third-party Shopify guide says the first image is the featured one, you drag another into first position, and nothing changes until you click Save. It says nothing on a confirmation or an undo. Link: [fudge.ai, reorder product images in Shopify](https://www.fudge.ai/guides/how-to-reorder-product-images-in-shopify/). It is not Shopify's own page; Shopify's help page I opened did not cover it.
- Why it bears on this project: these are the drag examples I could open. They show the key trade of dragging: "primary" is a position, so changing it is the same gesture as ordering. That works when the group is a set of equals with one front item. They are photos, not versions that carry status and money. None of them shows a risky or paid change, and none shows a confirmation.

### 5. GitHub: a default branch among many, changed through settings, behind a warning
- Product: GitHub, default branch of a repository. Looked 2026-11-27, docs page only.
- Link: [GitHub Docs, changing the default branch](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/changing-the-default-branch)
- What it does (as the docs describe it):
  - **Control to change:** in repository Settings, under "Default branch", a switch icon next to the current branch name opens a branch list. You pick one and press Update.
  - **Confirmation:** a warning is shown, and the user must press "I understand, update the default branch".
  - **Permission:** only admins can do it. The setting is not available when there is only one branch.
  - **Old default:** the page does not say what happens to it or to open pull requests. It only says the default is the base for new pull requests and commits.
- Why it bears on this project: an example of a primary that affects things downstream, so the change is placed in settings, gated by role and by a warning. It sits at the heavy end. For itrvl, the equivalent heavy step would be the paid change proposal becoming the lead.

### 6. Link and User Interviews: "Default" badge, plus a switch or a button inside the item's own detail
- Products: Link (a wallet, with a card detail panel) and User Interviews (credit and debit cards). Looked 2026-11-27, Mobbin captures.
- Links: [Link, Wallet](https://mobbin.com/screens/57b6b4b1-f322-4b38-9ebb-44c17ca8a688), [User Interviews, Your credit and debit cards](https://mobbin.com/screens/91be1e58-b133-4d1a-8916-fe96da8e5ced)
- What it does:
  - **Marking:** Link shows a "Default" tag at the right end of the list row and again under the card name in the detail panel. 
  - **Control to change:** in Link's panel, a row "Set as default" with a toggle switch that is on for this card. In User Interviews, an expanded card row holds a button "Make default". The primary button is shown inside the item's own detail, not on the list.
  - **Confirmation or undo:** not shown for the change itself. Link's capture has a dark toast, "Card removed", which belongs to a removal, not a change of default.
  - **Old default:** not visible. One card only, in both captures.
- Why it bears on this project: shows that the action can live on the item's own detail instead of on the list. It also shows a toggle as a control. A toggle suggests on and off, which is risky for a rule where exactly one must be on, since switching the lead's toggle off leaves none.
- Other default badges seen in the same search, with no change control visible in the capture: [Faire, "Default" tag on a card](https://mobbin.com/screens/439c60aa-63a4-45da-8de8-d4a492d97c28), [Etsy, "Default" pill on an address](https://mobbin.com/screens/7df1570e-3155-400f-aac0-aa70434f7fc9), [adidas, "Default" in bold on an address card](https://mobbin.com/screens/521bfcfb-7951-4e29-aa87-ad6ac5907f6b), [Urban Outfitters, "Default Shipping Address" in green text](https://mobbin.com/screens/cb949c6a-566d-4917-9395-80464f9989f8). Only the marking is a finding for these. Of note, the mark is text in all of them, not colour alone, which matches the style sheets' rule (fact #57).

### 7. Version histories: the current version is tagged, and "Restore" is how another one takes over
- Products: Substack, Wix, Productboard, Gamma, Writer. Looked 2026-11-27, Mobbin captures.
- Links: [Substack](https://mobbin.com/screens/d1d0d099-5452-4842-bbb7-681486136291), [Wix](https://mobbin.com/screens/30c1385f-3728-4c4d-a282-0f113a506653), [Productboard](https://mobbin.com/screens/3ee3cebd-6fe9-4f61-a5ca-34ba40e62a5a), [Gamma](https://mobbin.com/screens/2f99dcb8-2617-468b-9fad-ab2834d5bddd), [Writer](https://mobbin.com/screens/d6e6654e-119a-456a-acef-fcb72d9ec330)
- What it does:
  - **Marking:** a "Current version" tag on one entry in a dated list. Substack shows it as an orange tag on the top row. Wix has "Current version" and "Saved" tags. Productboard puts a green-dot "Current version" heading above the list. Gamma tags the top entry "LATEST". Writer labels the top entry "Current version" in small text.
  - **Control to change:** select an entry in the list to preview it, then press a button: "Restore draft" (Substack, disabled until another entry is selected), "Restore" (Wix, on the selected row), "Restore this version" (Productboard, with a Cancel), "Restore" (Gamma, Writer). The user previews the full content before committing.
  - **Confirmation or undo:** Writer's capture shows a bar saying that restoring will overwrite the current doc. The others show none in the capture.
  - **Old current:** Writer's bar says it is overwritten. In the others, the capture does not show it.
- Why it bears on this project: this is the "promote a version to be the one that counts" model, with a preview step before committing. The main difference is that these are a time line, so the "current" one is always the newest. itrvl's versions are not in a single time order, and any of them could be the lead. The preview-then-commit step is the transferable part.

---

## What the examples have in common (findings only)

- **Marking is nearly always text.** In every example the primary carries a word: Primary, Default, Cover Photo, Current version. None relies on colour alone. In seven of the examples, the mark is a small tag or label on the item. In Upwork, it is a group heading as well.
- **Where the primary sits is one of two things.** In a split list (Upwork), the primary is in its own labelled group. In an ordered list (Airbnb, Turo, Etsy), it is the first item. Version histories (section 7) use neither: the tag marks one row inside a time order.
- **The control to change it is one of four.** A text link on the non-primary row (Upwork). A menu action (HubSpot). A button or toggle in the item's own detail (User Interviews, Link). Drag (Airbnb, Turo, Shopify). Version histories use select, then a Restore button.
- **Confirmation depends on what else the change moves.** The heavy ones (GitHub's warning, HubSpot's dialog when replacing, Writer's overwrite note) gate a change with downstream effects. The light ones (Upwork's link, User Interviews' button, a Shopify drag) show none in the captures or docs I opened. Where Shopify has a gate, it is a Save step.
- **No example I opened offers an undo for the change.** The only toast seen (Link) was for a removal. I cannot say none exists, only that none was visible.
- **The old primary stays in the group.** Where the source says so (HubSpot, Shopify's drag by implication), the old one stays and loses the mark. None of the sources I opened removes it.
- **Some products guarantee one primary always exists** (HubSpot's contact, IBM's first quote default), so the user never sees "no primary".
- **Changing the primary can change what else the page shows** (IBM quote reservations, the amount flicker in the Trailblazer thread).

---

## Suggestions (what this project might take; not findings)

1. **Mark the lead with a word, not only a position or a colour.** "Lead" as a tag on the itinerary, as every example does. This matches the style sheets' rule that status is never colour alone (fact #57). It also keeps the lead readable if the owner picks any of the layouts below.
2. **Keep exactly one lead at all times.** HubSpot's rule (cannot remove the last primary) and IBM's "first is primary by default" fit fact #11. If the lead is cancelled or deactivated, the page needs a defined next step. That is a question for the owner (see below).
3. **Give the change one named action with the item's name in it,** for example "Make this the lead", on the row's menu and on the itinerary's own page. HubSpot and Upwork use "Set as primary" in this role. It avoids a toggle, which can be switched off and leave no lead.
4. **Show what the old lead becomes.** None of the examples tells the user in the moment of change. A short line in the confirmation (for example, naming the old lead and that it becomes active) would remove the doubt. Whether it becomes active or inactive is a rule the brief does not state; ask the owner.
5. **Make the confirmation match the stakes.** Setting the lead by hand between two quotes is closer to Upwork. A paid change proposal becoming the lead (fact #141, #148) moves money and the client's portal view, so it is closer to GitHub's warning or HubSpot's dialog. The two could use different weights of the same flow.
6. **Preview before committing, if a preview is cheap.** The version-history examples let the user see the candidate first. On the client page this might be the other itinerary's summary line inside the confirmation.
7. **If dragging is kept, treat it as a second route, not the only one.** The drag examples are photo sets, not versions, and none shows an alternative for people who cannot drag. For a wireframe, a menu action is needed anyway for keyboard use and for the proposal case.
8. **Check what else moves when the lead changes.** The opportunity row (dates, status, cost, agent) would need to follow the new lead, and the IBM quote case shows that a switch can disturb derived figures.

---

## Options, with trade-offs

**Option A. Menu action on each itinerary row, "Make this the lead", with a short confirmation (HubSpot, Upwork style).**
- For: familiar, accessible, works for both the manual change and the "promote a proposal" case. The lead can stay a labelled slot above the others.
- Against: more clicks than dragging. The client's own idea is not used.

**Option B. Lead is the first row; drag any itinerary into the first slot to change it, with a Save step (Airbnb, Turo, Shopify style).**
- For: it is the gesture the client mentioned, and position tells you which is the lead without a tag.
- Against: no example I opened uses it for versions that carry status and money. Needs a menu route as well for keyboard users and for promotion of a paid proposal. A drag can be done by accident, and the examples show no undo. If the lead must also show inactive and active groups, then "first" has to mean first inside which group.

**Option C. Select, preview, then confirm (version-history style).**
- For: strongest guard against a wrong change, which suits a change that may carry payment (fact #141).
- Against: the heaviest. Overkill for a simple switch between two quotes. Needs a place to preview an itinerary.

**Option D. A menu action as the main route, plus drag as a shortcut that opens the same confirmation.**
- For: covers the client's idea without making it the only route. The confirmation guards against accidents, and it is one rule behind two gestures.
- Against: two ways to build and test. No example I opened combines the two, so nothing is there to copy directly.

**No pick is made here.** The owner chooses. One constraint any option has to meet: the change must also work for a paid proposal becoming the lead (facts #141, #148), which needs a named action and not only a gesture.

---

## Links opened

Mobbin captures (all viewed as images):
- https://mobbin.com/screens/3659b705-072f-4d9e-b7e4-43839e218253 (Upwork, billing methods)
- https://mobbin.com/screens/2d831848-fabf-4e12-84ff-69fdd09117e4 (Airbnb, photos)
- https://mobbin.com/screens/fe3e6532-c123-4c04-b3f5-1a0c4d410fa5 (Turo, photos)
- https://mobbin.com/screens/5245cac4-0b30-461b-943c-70d6c2e3d422 (Etsy, listing photos)
- https://mobbin.com/screens/7df1570e-3155-400f-aac0-aa70434f7fc9 (Etsy, addresses)
- https://mobbin.com/screens/57b6b4b1-f322-4b38-9ebb-44c17ca8a688 (Link, wallet)
- https://mobbin.com/screens/91be1e58-b133-4d1a-8916-fe96da8e5ced (User Interviews, cards)
- https://mobbin.com/screens/439c60aa-63a4-45da-8de8-d4a492d97c28 (Faire, payment methods)
- https://mobbin.com/screens/521bfcfb-7951-4e29-aa87-ad6ac5907f6b (adidas, address book)
- https://mobbin.com/screens/cb949c6a-566d-4917-9395-80464f9989f8 (Urban Outfitters, addresses)
- https://mobbin.com/screens/d1d0d099-5452-4842-bbb7-681486136291 (Substack, version history)
- https://mobbin.com/screens/30c1385f-3728-4c4d-a282-0f113a506653 (Wix, post history)
- https://mobbin.com/screens/3ee3cebd-6fe9-4f61-a5ca-34ba40e62a5a (Productboard, version history)
- https://mobbin.com/screens/2f99dcb8-2617-468b-9fad-ab2834d5bddd (Gamma, snapshots)
- https://mobbin.com/screens/d6e6654e-119a-456a-acef-fcb72d9ec330 (Writer, version history)
- Also viewed, not used: Stripe, Behance, Churnkey, Melio, Whop, Bonsai (payment settings, no primary control); Fiverr, Programa (no primary quote); Cosmos, Pinterest, Zillow, Mindtrip, WeTransfer (drag to reorder, no primary mark seen); Coda, Google Drive, Hashnode (version lists, no usable primary mark); Blue Apron (a radio-selected delivery address in a dialog with an Update button, with no label for the primary; not used).

Pages read:
- https://knowledge.hubspot.com/records/associate-records
- https://www.ibm.com/docs/en/SSGTJF/developerconcepts/c_SFS_ImplementationOfMarkingAQuoteAsThePrimaryQuote.html
- https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000A8sYxSAJ
- https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/changing-the-default-branch
- https://www.fudge.ai/guides/how-to-reorder-product-images-in-shopify/
- https://help.shopify.com/en/manual/products/product-media/add-images (opened; it did not cover the question, nothing used)

Opened but returned nothing usable, so nothing claimed: https://documentation.conga.com/cpq-for-salesforce/current/cpq-for-users/finalizing-quotes/synchronize-quotes-with-opportunities/marking-quotes-as-primary and https://documentation.conga.com/cpq/latest/salesforce/marking-quotes-as-primary-158336220.html (browser-support notice only); https://itemmanager.helpdocs.io/article/lu2v97vg33-upload-images-reorder (sign-in page, not used).
