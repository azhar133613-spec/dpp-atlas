# Maintaining DPP Atlas

Short notes for whoever looks after this site (today, one student). Plain steps, no surprises.

## Before you change anything

- Use Node 20.9 or newer (`node -v`). The site runs on Next.js 16.
- Work in the project folder: `cd dpp-atlas`, then `git pull`.
- Never run `npm audit fix --force` or `npx update-browserslist-db`. They change package files without testing.

## Safe way to ship a change

1. `git checkout -b my-change` (a branch keeps the live site untouched).
2. Make the change.
3. `npm run build`. If it fails, do not push.
4. `git add .`, `git commit -m "What changed"`, `git push -u origin my-change`.
5. Vercel builds a preview of the branch. Open it and click through the pages in both languages (English and Bangla) on a phone-sized screen.
6. If it looks right: `git checkout main`, `git pull`, `git merge my-change`, `git push`.
7. To undo a bad change: `git revert <commit id>`, then `git push`.

Small text edits can go straight to `main`, but still run `npm run build` first.

## Where things are

| What | Where |
|---|---|
| Pages | `app/[locale]/…` (`en` and `bn` share the same files) |
| Rules page rows | `app/[locale]/rules/page.tsx` |
| Rules page links | `app/[locale]/rules/links.ts` (only add links you have opened yourself) |
| Data Check questions | `app/[locale]/check/fields.ts` (never renumber or reuse a question number `n`) |
| Data journey stages | `app/[locale]/check/journey.ts` (which stage each data point comes from is an assumption; every number must exist in `fields.ts`) |
| Supplier request sheet | `app/[locale]/supplier/page.tsx` (read-only; groups saved answers by outside contact; list it in `sitemap.ts` and `sw.js`) |
| Items 56 to 59 | Added from a comparison with the JRC textile study (May 2026), summary only; check their wording against the PDF before relying on them |
| Glossary terms | `app/[locale]/glossary/page.tsx` |
| Updates feed | `app/[locale]/updates/` (reads the European Commission news source) |
| Source watcher | `.github/workflows/watch-sources.yml` and `watch/` |
| Offline cache | `public/sw.js` (change `VERSION` when you add pages) |

## Saved answers

Answers are stored in the visitor's own browser, not on a server. The storage keys are `dpp_check_v2` (current) and `dpp_check_v1` (older, never deleted). Do not change how these are read or written without testing the move from old data, and keep the "save a backup file" feature working.

Each answer holds a status, a name, a note and an optional "asked more than once" tick (`rep`). Optional fields must stay optional so old saved answers and old backup files keep opening.

## Content rules

- Do not add a source, date, number or claim you have not opened and checked.
- Say plainly when something could not be verified.
- The site is not a certificate, audit or legal advice, and is not an official EU, JRC or BGMEA tool.
- Have the Bangla text reviewed by a native Bangla reader before relying on it.

## Checking the live site

After every deploy, open `/en`, `/bn`, `/en/check`, `/en/rules`, `/bn/glossary` and `/en/reply`, and confirm saved Check answers still show.
