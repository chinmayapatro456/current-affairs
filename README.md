# Current Affairs — UPSC Compilations

Monthly current-affairs compilations for UPSC Civil Services preparation, published as a static site on GitHub Pages.

**Live site:** <https://chinmayapatro456.github.io/current-affairs/>

This is the current-affairs companion to my main study desk at <https://chinmayapatro456.github.io/ias/>. The desk covers the exam itself — syllabus, Mains and Optional PYQs, Prelims and CSAT practice, the atlas and the policy blog. This repository holds the day-to-day reading: what happened, when, and why it matters for the exam.

## What is in here

Each month gets one page: the month's news sorted into the subjects the papers are actually set from, with a short note on the angle an answer can take. Nothing is reproduced wholesale — every item names where it came from, and the source is the thing to read.

- **Polity & Governance** — bills, judgments, institutions, commissions, appointments.
- **Economy** — policy rates, budget and survey material, indices, trade, schemes.
- **Environment & Ecology** — notifications, species, conventions, climate negotiations.
- **Geography** — disasters, mapping-relevant events, monsoons, resource news.
- **Science & Technology** — space, health, defence, digital policy, awards.
- **International Relations** — summits, agreements, groupings, India's neighbourhood.
- **Society & Social Justice** — welfare, education, health schemes, reports.
- **History, Art & Culture** — heritage, excavations, festivals with a paper angle.
- **Prelims pointers** — one-line facts, places on a map, full forms, firsts.
- **Mains angles** — a question or two per theme with a short structure to write to.

## Repository layout

```
current-affairs/
├── index.html              landing page — latest month first, archive by year
├── 2026/
│   ├── november/
│   │   └── index.html
│   └── december/
│       └── index.html
├── assets/
│   ├── css/site.css
│   ├── js/site.js
│   ├── fonts/
│   └── img/
├── data/
│   ├── ca-index.js         window.CA_INDEX — month list, counts, subject tags
│   └── ca-2026-12.js       window.CA_DATA['2026-12'] — one month's items
├── 404.html
└── README.md
```

Content lives in `/data/` as plain browser globals, the same pattern as the main desk, so a new month means a new data file and a rebuilt index — no HTML surgery.

| File | Global | Purpose |
| --- | --- | --- |
| `data/ca-index.js` | `window.CA_INDEX` | Ordered month list with item counts and subject tags, read by the landing page and the archive |
| `data/ca-2026-12.js` | `window.CA_DATA['2026-12']` | One month: items grouped by subject, each with date, headline, summary, exam angle and source |

## Adding a month

1. Create `data/ca-YYYY-MM.js` exporting `window.CA_DATA['YYYY-MM']`.
2. Add the month to `window.CA_INDEX` in `data/ca-index.js` — newest first.
3. Create the page at `YYYY/monthname/index.html`, loading the shared CSS, `site.js`, the index and that month's data file.
4. Bump the `?v=<stamp>` query on the stylesheet and script tags so returning visitors do not get a cached copy.
5. Commit and push to `main`. Pages redeploys in a minute or two.

## Local preview

Serve from the repository root so relative paths behave exactly as they do on Pages:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Deployment

- **GitHub Pages**, from the `main` branch, repository root, no build step, no backend.
- Pushing to `main` redeploys within a minute or two.
- `404.html` is served for any missing path; its links are rewritten at runtime so they keep working from deep URLs.
- Plain HTML, CSS and vanilla JavaScript. No frameworks, no bundler, no third-party requests — fonts are self-hosted.

## Linking to the main desk

The main study desk treats its outbound sections as hand-off pages: `map/`, `math/`, `policy-blog/` and `notes/` each open a small page that redirects to the sibling site, with a manual button and a way back for the case where a browser blocks the redirect. Current affairs joins that set.

To wire it up, in the `ias` repository:

1. Add `current-affairs/index.html` as a hand-off page, following the existing four.
2. Add a **Current Affairs** entry to the nav, the mobile drawer and the footer.
3. Point it at <https://chinmayapatro456.github.io/current-affairs/>.

In this repository, every page links back to the desk at <https://chinmayapatro456.github.io/ias/> in the header and the footer, so the two sites stay one workspace.

## Sources and fair use

- Every item names the outlet or report it came from, and links to it. Read the original before quoting it in an answer.
- Government material — PIB releases, ministry notifications, bills, judgments, Economic Survey and Budget documents — is quoted as the primary source wherever it exists.
- Nothing here is a substitute for the official text. Scheme names, dates, figures and article numbers get checked against the primary document before they go into an answer.
- I am not affiliated with UPSC, Drishti IAS, NextIAS, INSIGHTS IAS or any coaching institution. This is a personal study record, published in case it saves someone else the compilation time.

## Related repositories

| Repository | Site |
| --- | --- |
| [`ias`](https://github.com/chinmayapatro456/ias) — the main study desk | <https://chinmayapatro456.github.io/ias/> |
| [`map`](https://github.com/chinmayapatro456/map) — interactive atlas of India | <https://chinmayapatro456.github.io/map/> |
| [`math`](https://github.com/chinmayapatro456/math) — CSAT and SSC/RRB maths practice | <https://chinmayapatro456.github.io/math/> |
| [`policy`](https://github.com/chinmayapatro456/policy) — policy writing | <https://chinmayapatro456.github.io/policy/> |

## Licence

Text and notes are mine, free to read and quote with a link back. Quoted passages, data and figures belong to their original publishers.
