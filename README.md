# Current Affairs — UPSC Compilations

Monthly current-affairs compilations for UPSC Civil Services preparation, published as a static site on GitHub Pages.

**Live site:** <https://chinmayapatro456.github.io/current-affairs/>

This is the current-affairs companion to my main study desk at <https://chinmayapatro456.github.io/ias/>. The desk covers the exam itself — syllabus, Mains and Optional PYQs, Prelims and CSAT practice, the atlas and the policy blog. This repository holds the daily reading: eight pages, one per source I actually read, compiled month by month.

## Pages

| Page | Folder | What it holds |
| --- | --- | --- |
| **TH Science** | `th-science/` | Science and technology stories from The Hindu, sorted by theme — space, health, energy, computing, defence research — with the concept behind the story written out |
| **TH Explained** | `th-explained/` | The Hindu's explainer pieces, condensed to what an answer needs: the event, the background, the debate, the way it can be asked |
| **IE Explained** | `ie-explained/` | The Indian Express Explained section, same treatment — the explainers that carry a static-syllabus hook are flagged as such |
| **IE Essentials** | `ie-essentials/` | The Indian Express UPSC Essentials feed — daily current-affairs notes, Knowledge Nuggets, weekly pointers and Mains answer practice, compiled weekly |
| **PIB Backgrounders** | `pib-backgrounders/` | Press Information Bureau Backgrounders, summarised one by one with the launch date, nodal ministry, outlay, targets and the GS paper each belongs to |
| **Vajiram CA** | `vajiram-ca/` | Vajiram & Ravi's current-affairs material, reorganised by GS paper rather than by date, so a month can be revised paper by paper |
| **Insights CA** | `insights-ca/` | INSIGHTS IAS current-affairs notes, kept close to the source order with the static link added under each item |
| **Key Words List** | `key-words/` | A running glossary — the terms, reports, indices, schemes and doctrines that keep reappearing across sources, each with a one-line definition, the month it surfaced and the paper it belongs to |

Every item names where it came from and links to it. The compilation is a map to the source, not a replacement for it.

## Repository layout

```
current-affairs/
├── index.html                  landing page — the eight pages, plus the latest items across all of them
├── th-science/index.html
├── th-explained/index.html
├── ie-explained/index.html
├── ie-essentials/index.html
├── pib-backgrounders/index.html
├── vajiram-ca/index.html
├── insights-ca/index.html
├── key-words/index.html
├── assets/
│   ├── css/site.css
│   ├── js/site.js
│   ├── fonts/
│   └── img/
├── data/
│   ├── ca-index.js             window.CA_INDEX — page list, counts, latest date
│   ├── th-science.js           window.CA_TH_SCIENCE
│   ├── th-explained.js         window.CA_TH_EXPLAINED
│   ├── ie-explained.js         window.CA_IE_EXPLAINED
│   ├── ie-essentials.js        window.CA_IE_ESSENTIALS
│   ├── pib-backgrounders.js    window.CA_PIB
│   ├── vajiram-ca.js           window.CA_VAJIRAM
│   ├── insights-ca.js          window.CA_INSIGHTS
│   └── key-words.js            window.KEY_WORDS
├── 404.html
└── README.md
```

Content lives in `/data/` as plain browser globals, the same pattern as the main desk, so adding a month means editing one data file per page and letting the page rebuild itself.

Each entry carries `date`, `title`, `subject`, `summary`, `angle` (the exam use) and `source` (outlet plus link). Key Words entries carry `term`, `definition`, `subject` and the `month` they first appeared in.

## Adding a month

1. Append the month's items to the data file for each page that has them — `data/th-science.js`, `data/pib-backgrounders.js` and so on. Nothing else on the page needs touching.
2. Add any new terms to `data/key-words.js`, alphabetically, with the month they surfaced.
3. Update `window.CA_INDEX` with the new counts and latest date so the landing page and the month filter stay right.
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

- **The Hindu** — Science and Explained articles; each item links to the original.
- **The Indian Express** — Explained and the UPSC Essentials feed. Several of these are behind the Express UPSC subscription; the compilation links to them rather than reproducing them.
- **Press Information Bureau** — Backgrounders are government releases, so they are quoted as the primary source and treated as the authority on dates, outlays and ministry names.
- **Vajiram & Ravi** and **INSIGHTS IAS** — coaching material, credited and linked; the compilation regroups it for revision and does not present it as mine.
- Figures, scheme names and article numbers are checked against the primary document — the PIB release, the bill, the judgment, the survey — before they go into an answer. Where a source and the primary document disagree, the primary document wins and the discrepancy is noted.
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
