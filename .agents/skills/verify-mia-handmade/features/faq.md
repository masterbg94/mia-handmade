# FAQ search

The FAQ page lets a visitor filter the ten questions by typing, opens every matching answer while a query is active, offers a direct WhatsApp message when nothing matches, and toggles individual answers.

## Sub-features

- `faq-open-first` with an empty query the first question is open and the rest are closed.
- `faq-filter` typing filters questions and answers, ignoring case and Serbian diacritics.
- `faq-open-all` every match is open while a query is active.
- `faq-empty` a query with no match shows the nothing-found message and a prefilled WhatsApp button.
- `faq-empty-whatsapp` the empty-state button carries the typed query into the WhatsApp text.
- `faq-toggle` clicking a summary opens or closes that answer.
- `faq-clear` clearing the query restores the full list.

## How to get to it (user POV)

- Open `/faq` from the header/footer `FAQ` link or the home page `Sva pitanja`.
- Type in `Pretraži pitanja`.
- Click a question to open or close its answer.
- From the empty state, choose `Piši na WhatsApp`.

## Driving it with control-mia

Preconditions:

- `doctor` reports `✓ instance healthy`.

- **Default state.** Open the FAQ. Run `browser goto --path /faq`, then `browser eval --js "({details: document.querySelectorAll('details').length, open: document.querySelectorAll('details[open]').length})"`. Result: `details` 10, `open` 1.
- **Filter matches.** Type `tkanin`. Run `browser fill --selector '#faq-search' --value 'tkanin'`. The visible list has 5 `details`, all 5 open, and the first question mentions `tkaninu`.
- **Diacritic-insensitive match.** Clear to `uzivo`. Run `browser fill --selector '#faq-search' --value 'uzivo'`. The result is 1 open `details` whose question is `Da li se mere uzimaju uživo?` — the query has no `ž`.
- **No match.** Type `zzz`. Run `browser fill --selector '#faq-search' --value 'zzz'`. There are 0 `details`; the page text contains `To pitanje nije na listi` and a link labelled `Piši na WhatsApp` whose `href` starts with `https://wa.me/381641220286?text=`.
- **Query in WhatsApp text.** Read the empty-state link. Run `browser eval --js "decodeURIComponent(document.querySelector('a[href^=\"https://wa.me\"]').getAttribute('href'))"`. The decoded text contains the typed query `zzz`.
- **Toggle one answer.** Reload `/faq` and close the open first question. Run `browser goto --path /faq`, `browser click --selector 'details:first-of-type summary'`, then `browser eval --js "document.querySelectorAll('details[open]').length"`. Result: `0`.
- **Clear query.** Type then clear. Run `browser fill --selector '#faq-search' --value 'prepravk'` (3 matches, all open) then `browser fill --selector '#faq-search' --value ''`. The list returns to 10 `details` with 1 open.
- **Proof.** Capture the filtered state with answers visible. Run `browser goto --path /faq`, `browser fill --selector '#faq-search' --value 'tkanin'`, `browser screenshot --path .verify/evidence/faq/search.png --full-page`, `browser snapshot --path .verify/evidence/faq/search.aria.txt`. Both show the typed query and five answers.

## Gotchas

- Counts here are seeded from `faqs` in `lib/site.ts`. If the FAQ content changes, recount before asserting: the pass condition is "same count as open, list non-empty", not the literal 5.
- The "open all" behaviour comes from remounting the accordion on query change; there is no "expand all" button.
- A query of only spaces is treated as an empty query.
- The empty-state WhatsApp link is only present when nothing matches.
- `fill` fires `input`/`change` on the React-controlled search box; calling `eval` to set `.value` directly would not update the results.
