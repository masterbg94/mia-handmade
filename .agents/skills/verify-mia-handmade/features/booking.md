# Booking form

The contact form collects the visitor's name, service, optional date and message, previews the exact WhatsApp message, blocks submission until required fields are filled, and hands off to WhatsApp with the composed text.

## Sub-features

- `booking-required` submitting without name and service shows an error summary and per-field errors.
- `booking-clear-error` typing in a field removes its error.
- `booking-preview` the preview updates live as fields change, including the selected service title.
- `booking-prefill` `?usluga=` and `?poruka=` prefill the service and message.
- `booking-copy` `Kopiraj poruku` copies the composed message and confirms with `Kopirano`.
- `booking-whatsapp` submitting with valid input attempts the WhatsApp handoff; when the popup is blocked it shows `Otvori WhatsApp poruku`.
- `booking-direct` phone and WhatsApp links on the page carry the real number.

## How to get to it (user POV)

- Open `/kontakt` from the header `Zakaži termin`, any `Zakažite...` button, or the footer.
- Choose `Pošalji na WhatsApp`.
- From `/usluge`, choose a service's contact button to arrive with `?usluga=<slug>`.

## Driving it with control-mia

Preconditions:

- `doctor` reports `✓ instance healthy`.

- **Blocked submit.** Open the contact page and submit empty. Run `browser goto --path /kontakt`, `browser click --role button --name "Pošalji na WhatsApp"`. A `role="alert"` summary contains `Proverite označena polja` and both `Upišite vaše ime.` and `Izaberite uslugu ili „nisam siguran”.`; `#booking-name` and `#booking-service` carry `aria-invalid="true"`.
- **Errors clear.** Type a name. Run `browser fill --selector '#booking-name' --value 'Ana Petrović'`. `#booking-name` has `aria-invalid="false"`; the name error text is gone while the service error remains.
- **Prefill via query.** Open with a service and message. Run `browser goto --path '/kontakt?usluga=prepravke-i-sirenje&poruka=Treba%20mi%20skraćivanje'`. `#booking-service` holds `prepravke-i-sirenje` and `#booking-message` holds `Treba mi skraćivanje`; the error summary is not shown.
- **Preview updates.** Fill name, date and message, then read the preview. Run `browser fill --selector '#booking-name' --value 'Ana Petrović'`, `browser fill --selector '#booking-date' --value '20. jun'`, `browser fill --selector '#booking-message' --value 'Skratiti pantalone'`, then `browser eval --js "document.querySelector('form').innerText.includes('Zdravo! Ja sam Ana Petrović.')\n"`. The preview block contains the name, `Prepravke i širenje`, `Datum događaja ili rok: 20. jun.` and `Poruka: Skratiti pantalone`.
- **Copy.** Copy the message. Run `browser click --role button --name "Kopiraj poruku"`. The button label becomes `Kopirano` (headless clipboard permission may vary — if it fails, the button stays `Kopiraj poruku`; record that instead of failing the run).
- **WhatsApp handoff.** Submit a valid form. Run `browser click --role button --name "Pošalji na WhatsApp"`. In headless Chrome the popup is blocked, so a link labelled `Otvori WhatsApp poruku` appears; read its href with `browser eval --js "decodeURIComponent(Array.from(document.querySelectorAll('a[href^=\"https://wa.me\"]')).find(a => a.textContent.includes('Otvori WhatsApp poruku'))?.getAttribute('href') ?? 'missing')"` and confirm it carries the name, service, date and message lines.
- **Direct links.** Read the page's direct contact links. Run `browser eval --js "Array.from(document.querySelectorAll('a[href^=\"tel:\"],a[href^=\"mailto:\"]')).map(a => a.getAttribute('href'))"`. Result includes `tel:+381641220286` and `mailto:dmilinkovic9@gmail.com`.
- **Proof.** Capture the filled form with the preview and the fallback link. Run `browser screenshot --path .verify/evidence/booking/filled.png --full-page`, `browser snapshot --path .verify/evidence/booking/filled.aria.txt`. The screenshot shows the filled fields, the composed preview, and the success state after submit.

## Gotchas

- A successful submit never navigates; the form stays on `/kontakt`. Proof is the preview text, the composed `wa.me` `text` parameter, and (when blocked) the fallback link.
- The WhatsApp `href` is URL-encoded; decode it before asserting on names with spaces or diacritics.
- `aria-invalid` is rendered as the string `"false"` when no error exists (React serializes the boolean), so assert on `getAttribute("aria-invalid") === "false"`, not on absence.
- The optional date field is plain text, not a date picker; type a human string.
- The service `<select>` values are service slugs (`prepravke-i-sirenje`, `vencanice-i-svecane-haljine`, `muska-odeca-po-meri`, `kostimi-i-uniforme`) plus `konsultacija`; `fill` accepts either value or visible label.
- Clipboard access in headless Chrome depends on permissions; treat a stuck `Kopiraj poruku` label as an environment limitation to report, not a product failure.
