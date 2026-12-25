# Start here: honortourandtravels.com

This is a work brief for Claude Code, working on the website's code. It comes from an audit of the live site on 25 December 2026. The audit did not see the code, so look at how the site is built before you change anything.

The owner is not technical. **Talk to them in simple Roman Urdu, in short messages.**

## Goal

1. Remove the errors that damage trust.
2. Put about 70% of the SEO work into Kashmir travel searches (`KASHMIR-KEYWORD-PLAN.md`).

If the PDF or ACTION-PLAN.md disagrees with this file, follow this file.

## Confirmed by the owner

- Main phone number: **+91 96823 00904**

## Rules

- Work on a new branch. Run the build and look at the changed pages before you say something is done.
- Do not publish to the live site until the owner says yes.
- Back up the database before changing data in it, and show the owner what will change.
- Never invent prices, reviews, ratings, traveller numbers, registration numbers, hotels or team names. If a fact is missing, leave it out and ask.
- If an address changes, add a permanent redirect from the old one.

## Step 1: repair (can start now)

**1. Remove another company's slogan and text.** "Chalo Bag Bharo Nikal Pado" is the slogan of Veena World (veenaworld.com). It is on 40 pages of this site. "Travel World" is on 9 pages and looks like a leftover name from a template. Remove both, then look for other text, icons or pictures taken from another company's site and replace them with the owner's own.

**2. Find out where the ratings and reviews come from.** Check the code, seed files and database.
   - 32 listing pages show 5 stars with counts such as 9,240 and 11,004, together 59,812. The real Google profile has 798.
   - 51 package pages show ratings, six of them broken (`fixes/06-pages-to-fix.md`).
   - Hotel pages send ratings to Google as aggregateRating.
   - 36 pages repeat the same reviews by Anita, Rakesh, Sneha, Priya, Rohan and Anjali.
   - If they are sample data or have no real customer behind them, remove them. Show "4.8 on Google" with a link to the Google profile instead.
   - Also check "Trusted by 50,000+ Travelers" and the traveller numbers on tour cards.

**3. Make all package cards read from the package record.** Name, days, price and link must come from one place.
   - Homepage: 5 cards show a different price from the page they open (`fixes/05-copy-and-offsite.md`).
   - City pages: 27 of 35 cards are wrong. 14 show another price, for example Best of Kashmir at Rs 50,000 opens a page at Rs 9,862. 13 open a 404 page. List: `raw/city-card-mismatch.json`.

**4. Repair 10 dead package addresses** and redirect 9 old copies (`fixes/05-copy-and-offsite.md`, `raw/broken-links.json`).

**5. Add the missing share picture** at `/og-default.jpg`, 1200 x 630, using the owner's own photo and logo. 74 pages use it.

**6. Sitemap:** list live pages only, with real change dates. Add the season guide.

**7. Text errors:** Dehli, Rajastan and KashmIr on the homepage. Never change an address only to repair spelling without a redirect.

**8. Business data:** install `fixes/01-organization-schema.jsonld` after the owner confirms the address. Check that no second TravelAgency block remains.

**9. Contact:** use +91 96823 00904 everywhere. Add a WhatsApp button once the owner confirms that WhatsApp runs on this number.

## Step 2: Kashmir

Follow `KASHMIR-KEYWORD-PLAN.md` in its order. Do not merge packages without the owner's yes.

**Ready page texts are in `/pages/` of this package.** Each file starts with a notes block (address, title, description, searches, questions for the owner). Do not publish that block or the lines in *(brackets)*.
   - Use the text as it is. Correct a fact if the owner says so, but do not pad it with extra keywords.
   - Prices must come from the package records, not be typed into the page.
   - Add Article data to the guides, with a real person as author if the owner names one. Link the guides from the blog page and the footer or menu.
   - Publish the tulip and trip cost guides first, then gondola, best time, main Kashmir page and About.
   - If a page links to a guide that is not live yet, leave out that link until it is.
   - The live package pages say "Sample cancellation policy shown for illustration". Replace it with the owner's real policy.

## Ask the owner (in Roman Urdu, a few at a time)

1. Are the package prices on the package pages right? Is the family package 6 or 7 days? Is the honeymoon package 4 or 5 nights?
2. Are gondola tickets, lunch and dinner included or not?
3. Where did the reviews and ratings come from?
4. Do the hotels on the site really exist, and can you book them?
5. Is the address on Google right? What are the office hours?
6. What is the tourism registration number? Who are the owner and the team?
7. Does WhatsApp run on +91 96823 00904?

## Check before you report

- Search the built site for "Chalo Bag Bharo", "Travel World" and "was planned perfectly": no results
- Crawl all internal links: no 404
- Every card's price and days equal those on the page it opens
- `/og-default.jpg` opens, and every sitemap address answers 200
- No rating above 5, and no aggregateRating without a real source
- The structured data passes validator.schema.org

Then tell the owner in Roman Urdu what is done, what waits for their answer, and ask before publishing.
