# Current Affairs — UPSC Compilations

Monthly current-affairs compilations for UPSC Civil Services preparation, published as a static site on GitHub Pages.

**Live site:** <https://chinmayapatro456.github.io/current-affairs/>

This is the current-affairs companion to my main study desk at <https://chinmayapatro456.github.io/ias/>. The desk covers the exam itself — syllabus, Mains and Optional PYQs, Prelims and CSAT practice, the atlas and the policy blog. This repository holds the daily reading: nine pages, one per source I actually read.

## What is live

**6,864 entries**, January–December 2026, across nine pages.

| Page | Entries | Period | Source |
| --- | --- | --- | --- |
| **TH Science** | 112 | Jan–Dec 2026, 57 undated | The Hindu |
| **TH Explained** | 89 | May–November 2026 | The Hindu |
| **IE Explained** | 102 | May–November 2026 | The Indian Express |
| **IE Essentials** | 92 | May–November 2026, 53 month-only | The Indian Express |
| **PIB Backgrounders** | 336 | June–December 2026 | Press Information Bureau |
| **Vajiram CA** | 712 | June–November 2026 | Vajiram & Ravi |
| **Insights CA** | 443 | June–November 2026 | INSIGHTS IAS |
| **Drishti CA** | 341 | June–December 2026 | Drishti IAS |
| **Key Words List** | 4,637 | May–October 2026 | Consolidated topic index |

All nine pages carry material. Drishti CA carries two Drishti feeds in one list: the daily news analysis, a row per day, and the day’s editorials, a row per headline, June–December 2026.

## What each page holds

- **TH Science** — The Hindu's science pages — Science Features, Snapshots, the Science Quiz, Science Policy and Speaking of Science — across nine themes from astronomy and particle physics to medicine and science ethics, with each piece's core kept.
- **TH Explained** — The Hindu's explainers and context pieces: the event, the background, the debate and the way it can be asked. This page also carries a **Recurring themes** block — the seven threads that surface across the months (AI disruption, Census 2027, West Asia, China, exam reforms, climate and energy, judicial propriety) with the articles that carried them.
- **IE Explained** — The Indian Express Explained section, date-wise, with each piece's core takeaways kept and approximate dates marked.
- **IE Essentials** — The Indian Express UPSC Essentials issue, May–November 2026: 92 pieces across Cover Stories, Express Edge columns, UPSC Focus sections (Ethics Simplified case studies, Prelims tidbits, Practice Quizzes, Expert Talks) and the third-anniversary specials, filterable by month and subject.
- **PIB Backgrounders** — Press Information Bureau Backgrounders, one row each, filterable by content type (backgrounder note, factsheet, feature, FAQ).
- **Vajiram CA** — Three Vajiram & Ravi feeds in one list, June–November 2026: the daily Mains page (one row per day), the Prelims Pointers with that day's topic headings in the summary, and the day's editorial analysis, one row per headline. A **Mains / Prelims / Editorials** filter separates the three.
- **Insights CA** — Both INSIGHTS IAS feeds in one list: the daily current-affairs page and the day's editorials. The two arrived as separate workbooks and are merged here, de-duplicated by URL, with a filter to read one kind or the other.
- **Drishti CA** — Two Drishti feeds in one list, 1 June to 18 December 2026: the daily news analysis, one row per day with that day's topics in the summary, and the day's editorials, one row per headline. A **News analysis / Editorials** filter separates the two, and every row opens Drishti's own page for its date.
- **Key Words List** — Every current-affairs topic of May–October 2026 as one A–Z index: 4,637 topics across eleven subjects, each opening a Google search for the term. **Species** is one of those subjects — 239 plants and animals lifted out of Environment & Ecology into a subject of their own, so the flora and fauna can be filtered in one move. Grouped by subject, searchable, and dense enough to scan a hundred at a time.

Every entry names its source and links to it. Nothing here replaces the original.

### A note on the Key Words page

The index arrived twice — as a consolidated document and as its PDF rendering — with identical per-subject counts, so merging them gave the same 5,281 topics. A deduplicated pass then removed 582 near-duplicates and logged each removal: "Padma Awards" and "Padma Awards 2026" collapsing into one entry, "Ayurveda Day" into "11th Ayurveda Day", "UNESCO Memory of the World Register" into the entry about the three Indian manuscripts added to it. That left **4,699**.

That left 4,699, and a containment pass removed **65 more**: any entry whose words sit wholly inside another entry's words is the generic half of the same subject, so it goes — "11th Ayurveda Day" into "11th Ayurveda Day 2026 (Fixed Annual Date)", "Ahilyabai Holkar" into "Birth Anniversary of Lokmata Ahilyabai Holkar", "US Open 2026" into "Alexander Zverev Wins US Open 2026 Title". The pass repeats until nothing is contained in anything else.

Three things were deliberately held back:

- **Single-word entries** — "Maharashtra", "Cambodia", "Hampi" — are keywords in their own right and are never treated as a duplicate of a title that happens to contain them.
- **Entries where the longer title changes the subject.** "Booker Prize 2026" is not "International Booker Prize 2026"; "India's Energy Sector" is not "India's Nuclear Energy Sector". A list of such words guards the merge.
- **Twelve broad syllabus keywords** an article merely mentions — "Quantum Computing", "Snow Leopard", "Alzheimer's Disease", "Human-Wildlife Conflict" — which would otherwise survive only as one narrow story's title.

**Species** was then cut out of Environment & Ecology as a subject of its own. The 244 species entries in the Environment section were lifted into it, so no name sits in both places — Environment & Ecology holds 515 entries and Species 239, and the subject filter offers the pair separately. Five merged on the way in: "Musk Deer" into "Alpine Musk Deer", "Golden Langur" into "Gee's Golden Langur", "Himalayan Pangolin" into "Himalayan Pangolin Recognised as Distinct Species", "Asiatic Wild Buffalo" into "Asiatic Wild Water Buffalo", and three separate entries for the Bolivian cat into one.

The list is now **4,637 entries across eleven subjects, each listed once**, sorted A–Z inside its subject. Exact duplicates: zero.

Every entry is a link to `https://www.google.com/search?q=<topic>`. The page carries `data-link="google"` on its `<body>`, and the renderer builds the search URL from the title, so the data file stores only the topic and its subject. Because 4,696 rows is far too many to paint at once, the renderer draws 120 at a time behind a **Show more** button, in a dense one-line layout.

### A note on the IE Essentials page

The page was the one blank in the set, and the material for it arrived as a single workbook: the UPSC Essentials master index for the May–November 2026 issues, 92 rows, one per piece. Each row carried the issue month, the section (Cover Story, Express Edge, UPSC Focus, third-anniversary special), a subject, the headline, the byline, the page number, the web publication date and a verified Indian Express link.

Three decisions shaped the page:

- **The 30 raw subject labels were folded into nine** — Polity & Governance, Economy, History & Culture, Society, International Relations, Environment & Geography, Science & Technology, Ethics Simplified, Exam Prep — because a filter offering "Economy & IR", "Economy & Energy" and "Geography & Economy" as three separate choices is not a filter. The section the piece ran in is kept as its own tag, so nothing about where it appeared is lost.
- **Entries are grouped by publication month, not issue month.** In this index a piece almost always runs the month *before* the issue it is filed under — 34 of the 39 dated rows, and three more the month before that — so grouping by issue month would have shown October pieces under a November heading. Undated rows fall back to their issue month and carry an **approx. date** tag.
- **Every entry opens a Google search** that pairs the headline with The Indian Express, as the other publisher pages do. The workbook's verified links are section hubs, author profiles, topic pages and archive pages — not the article itself — so they would have sent the reader to a listing rather than the piece.

Where the source index itself was unclear, the page says so: three headlines arrived partially garbled in the extract, and those rows carry a line naming that rather than a repaired guess at the headline.

### A note on the article links

The three publisher pages — TH Science, TH Explained and IE Explained — do not hold article URLs of their own. Every entry opens a **Google search that pairs the headline with the publication**:

```
https://www.google.com/search?q=Sardar Patel and the many facets The Hindu
https://www.google.com/search?q=US Tariffs on Russian Oil Purchases The Indian Express
```

The publication name is part of the query, so the search box shows it and the article surfaces on thehindu.com or indianexpress.com at the top of the results. The publisher keeps the piece; this site only points at it, which also means paywalled articles are reachable without the site pretending to host them.

Each entry carries its own `q` field, and `ca.js` builds the URL from it. The link reads **Google ↗** rather than Source, so there is no mistaking where it goes.

### A note on the Key Words page

The index arrived twice — as a consolidated document and as its PDF rendering — with identical per-subject counts, so merging them gave the same 5,281 topics. A deduplicated pass then removed 582 near-duplicates and logged each removal: "Padma Awards" and "Padma Awards 2026" collapsing into one entry, "Ayurveda Day" into "11th Ayurveda Day", "UNESCO Memory of the World Register" into the entry about the three Indian manuscripts added to it. That left **4,699**.

That left 4,699, and a containment pass removed **65 more**: any entry whose words sit wholly inside another entry's words is the generic half of the same subject, so it goes — "11th Ayurveda Day" into "11th Ayurveda Day 2026 (Fixed Annual Date)", "Ahilyabai Holkar" into "Birth Anniversary of Lokmata Ahilyabai Holkar", "US Open 2026" into "Alexander Zverev Wins US Open 2026 Title". The pass repeats until nothing is contained in anything else.

Three things were deliberately held back:

- **Single-word entries** — "Maharashtra", "Cambodia", "Hampi" — are keywords in their own right and are never treated as a duplicate of a title that happens to contain them.
- **Entries where the longer title changes the subject.** "Booker Prize 2026" is not "International Booker Prize 2026"; "India's Energy Sector" is not "India's Nuclear Energy Sector". A list of such words guards the merge.
- **Twelve broad syllabus keywords** an article merely mentions — "Quantum Computing", "Snow Leopard", "Alzheimer's Disease", "Human-Wildlife Conflict" — which would otherwise survive only as one narrow story's title.

**Species** was then cut out of Environment & Ecology as a subject of its own. The 244 species entries in the Environment section were lifted into it, so no name sits in both places — Environment & Ecology holds 515 entries and Species 239, and the subject filter offers the pair separately. Five merged on the way in: "Musk Deer" into "Alpine Musk Deer", "Golden Langur" into "Gee's Golden Langur", "Himalayan Pangolin" into "Himalayan Pangolin Recognised as Distinct Species", "Asiatic Wild Buffalo" into "Asiatic Wild Water Buffalo", and three separate entries for the Bolivian cat into one.

The list is now **4,637 entries across eleven subjects, each listed once**, sorted A–Z inside its subject. Exact duplicates: zero.

Every entry is a link to `https://www.google.com/search?q=<topic>`. The page carries `data-link="google"` on its `<body>`, and the renderer builds the search URL from the title, so the data file stores only the topic and its subject. Because 4,696 rows is far too many to paint at once, the renderer draws 120 at a time behind a **Show more** button, in a dense one-line layout.

### A note on the article links

The three publisher pages — TH Science, TH Explained and IE Explained — originally pointed at the wrong place: The Hindu's site search, The Hindu's front page, and The Indian Express's Explained section page. Every one of the 303 articles was then looked up against its publisher, and the links that could be confirmed were replaced with the article itself. The rest now open a Google search for the headline, which is the closest thing to the article that could be confirmed for them.

| Page | Entries | Open the article | Open a Google search |
| --- | --- | --- | --- |
| TH Science | 112 | 68 | 44 |
| TH Explained | 89 | 72 | 17 |
| IE Explained | 102 | 88 | 14 |

A replacement link is only accepted when three things hold: the host is the publisher's own, the path is an article page rather than a search or section page, and the headline's own words appear in the URL — or, failing that, the publication date shown in the search result agrees with the month already recorded. Nothing was constructed by guessing a URL pattern.

Each entry carries its own label, so a row that opens the publisher's article reads **Source ↗** and a row that falls back to a search reads **Google ↗**. The page note repeats the count, so the difference is never hidden.

Dates came from the same search results: 26 of TH Science's 57 undated rows now carry the real publication day, and 95 month-only labels across TH Explained and IE Explained were replaced with the exact day found. No date that was already exact was moved.

### A note on the Species page

The Environment & Ecology subject carried 749 entries, a large share of them one-line mentions of a plant, animal or fungus. Those 244 species entries were lifted out into their own page and removed from the glossary, so no name appears in both — the Environment subject is down to 515 entries and Species holds 239.

Five went on the way in: "Musk Deer" folded into "Alpine Musk Deer", "Golden Langur" into "Gee's Golden Langur", "Himalayan Pangolin" into "Himalayan Pangolin Recognised as Distinct Species", "Asiatic Wild Buffalo" into "Asiatic Wild Water Buffalo", and the three separate entries for the Bolivian cat became one.

### A note on the Key Words page

Two attachments held the same index — the consolidated subject-wise document and its PDF rendering — with identical per-subject counts (383, 820, 846, 9, 403, 350, 626, 800, 713, 331). Merging them therefore gave the same 5,281 topics, and **30 duplicates were then removed**: two exact repeats after normalising punctuation, and twenty-eight pairs that were the same topic written twice — "1st" against "First", a stray year suffix, a bracketed subtitle. What is left is 5,251 entries, each listed once, sorted A–Z inside its subject.

Every entry is a link to `https://www.google.com/search?q=<topic>`. The page carries `data-link="google"` on its `<body>`, and the renderer builds the search URL from the title, so the data file stores only the topic and its subject.

Because 5,251 rows is far too many to paint at once, the renderer draws 120 at a time behind a **Show more** button, and the list switches to a dense one-line layout. Both behaviours come from `ca.js` and apply to any page whose list is long.

### A note on the article links

The three publisher pages — TH Science, TH Explained and IE Explained — originally pointed at the wrong place: The Hindu's site search, The Hindu's front page, and The Indian Express's Explained section page. Every one of the 303 articles was then looked up against its publisher, and the links that could be confirmed were replaced with the article itself:

| Page | Entries | Now open the article | Still a fallback |
| --- | --- | --- | --- |
| TH Science | 112 | 68 | 44 site search |
| TH Explained | 89 | 72 | 17 front page |
| IE Explained | 102 | 88 | 14 section page |

A replacement link is only accepted when three things hold: the host is the publisher's own, the path is an article page rather than a search or section page, and the headline's own words appear in the URL — or, failing that, the publication date shown in the search result agrees with the month already recorded. Nothing was constructed by guessing a URL pattern; a link that could not be confirmed keeps its old destination and says so on the page.

Dates came from the same search results, and were used only to fill rows that had no date at all — 26 of TH Science's 57 undated rows now carry the real publication date. Nothing that already had a date was overwritten.

### A note on the Insights page

The daily current-affairs page and the daily editorials came as two workbooks. Merging them gave 443 rows, and checking them found no repeated URL, no repeated article address and no day listed twice — so all 443 were kept. The only near-match pair in the whole set turned out to be two genuinely different pieces, on India–New Zealand and India–Switzerland relations.

INSIGHTS IAS lists carry no headline, only a link, so the titles on that page are built from the article address (`the-pm-svanidhi-completes-six-years` becomes "The PM Svanidhi Completes Six Years"). They are a reading aid, not the published headline; the link opens the original.

### A note on the Drishti page

Drishti IAS's daily news analysis arrived as a 183-day master workbook rather than as dated pages: 1,190 topics, each with a category, a GS paper and a prelims-and-mains focus, spread across 1 June–30 November 2026. The page keeps the workbook's grain of a day and folds the topics into it, so a row is one day's analysis with its topic list in the summary — **155 rows**, because 28 of the 183 days carried no topic in the workbook, 26 of them Sundays (Drishti publishes no analysis that day) plus one Saturday and one Friday. Each row's tag counts its topics.

On 19 December 2026 two things were added. The news-analysis list now runs to 18 December: 16 more day pages read off Drishti's own site, 115 topics, and only on the days Drishti actually published — 6 and 13 December are Sundays and carry nothing. And the day's editorials now sit in the same list, one row per headline: **170 editorial rows** across the same 1 June–18 December span. Thirty-one days in that span carry no editorial, so they carry no editorial row rather than an empty one — 28 Sundays plus Saturday 15 August, Friday 2 October and Wednesday 11 November. The **News analysis / Editorials** select switches between the two feeds, the month filter narrows either one, and the search box reads headlines as well as topic lists.

Every row links straight to Drishti's own page for its date — `https://www.drishtiias.com/current-affairs-news-analysis-editorials/news-analysis/<d>-<m>-<yyyy>` for the analysis, `.../news-editorials/<d>-<m>-<yyyy>` for the editorials. The day-month-year order is not cosmetic: the editorial link list this page was built from wrote the date the other way round (`.../news-editorials/2026-12-04`), and every one of those 201 addresses returns nothing, so all of them were converted to `04-12-2026` before they went in. Drishti files a day's articles under that one date page rather than giving each topic its own stable address, so a row's title opens the day the topic or editorial appeared on.

### A note on the Vajiram page

The page began as an index of one Vajiram feed — the daily Mains current-affairs page, 183 rows, one per day, June–November 2026. It now carries all three daily feeds in the same list: **183 Mains rows**, **179 Prelims rows** and **350 editorial rows**, 712 in all.

- **Prelims** — `.../current-affairs/upsc-prelims-current-affairs/<yyyy>/<mm>/<dd>/`. Vajiram calls these Prelims Pointers and lists several topics a day, so the row keeps the day and puts the topic headings in the summary, 1,720 of them across the six months.
- **Editorials** — `.../current-affairs/daily-editorial-analysis-<d>-<month>-<yyyy>/`, where the day carries no leading zero (`daily-editorial-analysis-7-june-2026`) and the month is spelled out. Vajiram runs two or three editorial analyses most days, so each headline is its own row rather than a crowded single row.

Neither feed publishes on every date, so the rows were verified day by day instead of assumed: the Prelims feed is missing on 4 days of the 183 (15 August, 2 October, 8 and 9 November) and the editorial feed on 29. Those days simply carry no row for the feed that skipped them — 15 August, for instance, carries only the Mains row.

The **Mains / Prelims / Editorials** select switches between the feeds, the month filter narrows any of them, and the search box reads topic lists and headlines as well as titles.

## Repository layout

```
current-affairs/
├── index.html                  landing — latest across sources, then the nine pages
├── th-science/index.html
├── th-explained/index.html
├── ie-explained/index.html
├── ie-essentials/index.html
├── pib-backgrounders/index.html
├── vajiram-ca/index.html
├── insights-ca/index.html
├── key-words/index.html
├── assets/
│   ├── css/
│   │   ├── tokens.css          the desk's design tokens — colours, type, spacing
│   │   ├── base.css            the desk's components — nav, cards, tags, buttons
│   │   ├── fonts.css           self-hosted Newsreader, Inter, JetBrains Mono
│   │   ├── ca.css              only what the desk does not have: the list
│   │   └── print.css
│   ├── js/
│   │   ├── theme.js            light/dark switch, remembered in localStorage
│   │   ├── nav.js              mobile drawer and shared UI helpers
│   │   ├── motion.js           the desk's motion layer
│   │   └── ca.js               the list renderer (search, month and subject filters)
│   ├── fonts/                  five woff2 files, self-hosted
│   └── img/favicon.svg
├── data/
│   ├── ca-index.js             window.CA_INDEX — counts, months, latest date per page
│   ├── th-science.js           window.CA_DATA['th-science']
│   ├── th-explained.js         window.CA_DATA['th-explained']
│   ├── ie-explained.js         window.CA_DATA['ie-explained']
│   ├── ie-essentials.js        window.CA_DATA['ie-essentials']
│   ├── pib-backgrounders.js    window.CA_DATA['pib-backgrounders']
│   ├── vajiram-ca.js           window.CA_DATA['vajiram-ca']
│   ├── insights-ca.js          window.CA_DATA['insights-ca']
│   └── key-words.js            window.CA_DATA['key-words']
├── 404.html
└── README.md
```

## Design

This site is not a separate look — it loads the **same design system as the main study desk**: `tokens.css` and `base.css` are copied verbatim from the `ias` repository, along with the same self-hosted Newsreader, Inter and JetBrains Mono, the same nav with the CP mark and the light/dark toggle, the same mobile drawer, the same band footer. A visitor moving between the two sites should not notice the join.

`ca.css` adds only what the desk does not already have: the compilation list, its sticky month headers, and the landing card grid. Everything else — buttons, tags, cards, the empty state, the page header — is the desk's own component.

## How the pages work

Every page is the same shell. `index.html` declares itself with `<body data-page="pib-backgrounders">`, loads that page's data file and `assets/js/ca.js`, and the renderer draws the list from `window.CA_DATA['pib-backgrounders']`.

Each entry is an object:

```js
{
  title:     'Adi Karmayogi Abhiyan',
  subject:   'Backgrounder note',      // drives the subject filter
  summary:   'What the piece says, in the source's own terms.',
  url:       'https://www.pib.gov.in/…',
  date:      '2026-11-30',             // ISO, used for sorting
  dateLabel: '30 November 2026',       // what the reader sees
  month:     '2026-11'                 // drives the month filter and the dividers
}
```

The renderer builds the month and subject menus from the data itself, so a filter never offers a choice that returns nothing — and a filter with only one option is hidden rather than shown useless. Entries are grouped under month headings, searchable across title, summary and tags, and `/` focuses the search box.

## Adding a month

1. Append the month's entries to `data/<page>.js` for each page that has new material.
2. Update `window.CA_INDEX` in `data/ca-index.js` — counts, months and the latest date per page — so the landing page and the page headers stay right.
3. If a page had no entries before, also delete its `.empty` block in `index.html` and restore the `.controls` + `#list` markup, then re-add the two `<script>` tags at the bottom. One page is waiting on this.
4. Bump the cache stamp on every page after changing data, CSS or JS:

   ```bash
   grep -rl 'v=20261215b' --include='*.html' . | xargs sed -i 's/v=20261215b/v=20270101a/g'
   ```

5. Commit and push to `main`. Pages redeploys in a minute or two.

## Local preview

Serve from the repository root so relative paths behave exactly as they do on Pages:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Deployment

- **GitHub Pages**, from the `main` branch, repository root, no build step, no backend. The data files are plain JavaScript, so nothing is compiled.
- Pushing to `main` redeploys within a minute or two.
- `404.html` is written and committed, but `custom_404` is still off for this Pages site — turn it on under Settings → Pages, or GitHub serves its own default page instead.
- Plain HTML, CSS and vanilla JavaScript. No frameworks, no bundler, no third-party requests — fonts are self-hosted, there is no analytics and no CDN.
- Light and dark follow `prefers-color-scheme`; the stylesheet also carries a print rule that drops the chrome and keeps the entries.

## Sources and fair use

- **The Hindu** — Science and Explained pieces; every entry links to the original.
- **The Indian Express** — Explained and the UPSC Essentials feed. Several of these sit behind the Express UPSC subscription, so the compilation links to them rather than reproducing them.
- **Press Information Bureau** — Backgrounders are government releases and are treated as the primary source on dates, outlays and ministry names.
- **Vajiram & Ravi** and **INSIGHTS IAS** — coaching material, credited and linked. The Vajiram page is an index of that day's source pages; the article titles live on Vajiram's site, not here.
- Figures, scheme names and article numbers get checked against the primary document — the PIB release, the bill, the judgment, the survey — before they go into an answer.
- I am not affiliated with UPSC, The Hindu, The Indian Express, PIB, Vajiram & Ravi or INSIGHTS IAS. This is a personal study record, published in case it saves someone else the compilation time.

## Related repositories

| Repository | Site |
| --- | --- |
| [`ias`](https://github.com/chinmayapatro456/ias) — the main study desk | <https://chinmayapatro456.github.io/ias/> |
| [`map`](https://github.com/chinmayapatro456/map) — interactive atlas of India | <https://chinmayapatro456.github.io/map/> |
| [`math`](https://github.com/chinmayapatro456/math) — CSAT and SSC/RRB maths practice | <https://chinmayapatro456.github.io/math/> |
| [`policy`](https://github.com/chinmayapatro456/policy) — policy writing | <https://chinmayapatro456.github.io/policy/> |

## Licence

Text and notes are mine, free to read and quote with a link back. Quoted passages, data and figures belong to their original publishers.
