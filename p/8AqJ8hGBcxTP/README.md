# Rob Rob trip page: how it's laid out

These published files are the only source of truth (there is no laptop rebuild any more), so edit them directly, e.g. in the GitHub app or the web editor on your phone.

## Files
- `index.html`: the whole page (CSS, the data and the script).
- `img/<id>.jpg`: thumbnail (~1000px) shown in the feed.
- `img/full/<id>.jpg`: full-size image for the lightbox.
- `img/<id>.mp4`: the video, for items that are videos (the `.jpg` is its poster).

## The data: one line in index.html
Search for `const D =`. It is a single line of JSON:

```
{ "title", "subtitle", "end", "switch": true,
  "days": [ { "key": "m20261128", "label": "UPLOAD_017", "sub": "3 photos",
              "date": "Sat 28 Nov", "place": "Vietnam",
              "items": [ {item}, ... ] }, ... ],
  "notes": [ { "id", "after": "<item id or day key>", "text" } ] }
```

Days are newest first. `label` is the heading and nav pill (UPLOAD_001 = the first day). `place` shows as "📍 place" before the `sub` count; leave it `""` to hide it. `date` is kept for reference and isn't shown. Places are by country (route: Thailand > Vietnam > Cambodia > Vietnam).

When the page opens, a pop-up asks "How would you like your Rob today?" with the leaf/disco-ball switch (Introverted = `nature`, Extroverted = `party`) and an "All of Rob, please" button (everything). Links with `?mode=nature|party|all` skip it.

Each item has:

| field | meaning |
|---|---|
| `id` | file name stem, e.g. `p-1346` (`p-` = phone, `dN-` = camera) |
| `thumb` / `full` | `img/<id>.jpg` / `img/full/<id>.jpg` |
| `video` | `img/<id>.mp4` (only on videos) |
| `w`, `h`, `tw`, `fw` | original size, thumb width, full width |
| `phone` | `true` for phone shots (lighter card style) |
| `cats` | categories, any of `"nature"` 🌿, `"disco"` 🪩, `"street"` 🌇. A photo shows when any of its categories is switched on |
| `group` | optional sub-heading within a day (`""` for none) |
| `note` / `details` | caption and small grey line. Leave them `""` to hide them |

## Reordering (edit link)
On `?edit` every card has a ↕ handle (top left). Drag it up or down; near the top or bottom of the screen the page scrolls by itself. Drop it on the top or bottom half of another photo to go before or after it (it can move into another day). The new order autosaves to the site like captions, as the order of that day's `items`. Pending orders are kept on the phone as `rr-order` until saved.

## Common edits
- **Remove a photo:** delete its `{...}` item from `items` (watch the commas). Delete its files in `img/`, `img/full/` and any `.mp4`. Then fix that day's `sub` count (e.g. `"3 photos · 1 video"`).
- **Caption a photo:** set its `note`.
- **Quote notes between photos:** open the page with `?notes`, write them, then copy the generated text. Or add them to `notes` by hand (`after` = an item id or a day key).

Keep the JSON valid (double quotes, no trailing commas) or the page goes blank.

## Hearts
Double-tap (or double-click) a photo to heart it: a heart pops and explodes into the photo's category emojis (🦋 for nature, 🪩 and/or 🌇). A single tap still opens or closes the photo. Each viewer counts once per photo; their browser remembers it.
- Counts are stored on Abacus (abacus.jasoncameron.dev, free, no account; `/hit/` and `/get/` + namespace `robrob-8AqJ8hGBcxTP` + photo `id`). counterapi.dev was used first but never worked. On a `?hearts` device a line under the header says whether the counter works and shows the error if not. If that service is down, hearts just don't count; nothing else on the page breaks.
- To see the counts, open the page once with `?hearts` on the end of the link. That device then always shows a ❤️ number on each photo and in the full-screen view. Nobody else sees the numbers.
- To stop seeing them on a device, clear the site data for the page.

## Editing from the phone: `?edit`
Open the page with `?edit` on the end of the link. Each photo gets a caption box, its 🌿 🪩 🌇 category buttons (tap to switch each on or off; a photo always keeps at least one) and a Remove button, and **+ Note** adds a quote between photos. Edits are kept in that browser until you publish.
- **Publish** shows a list of the changes to confirm, then writes them straight into `index.html` on `main` through the GitHub API, then moves `staging` to the same commit (or, if `staging` has drifted, writes it there too). The first time, it asks for a fine-grained GitHub token (awsm-games only, Contents: Read and write). The token is stored only in that phone's browser, never in the page.
- **Autosave:** captions, categories and quote notes save to the site by themselves about 3 seconds after you stop typing (commits named "notes autosaved from the edit link"). Until a GitHub key is connected, or if GitHub can't be reached, they're kept on the phone and retried. Removing photos is never automatic: it waits for Publish.
- Removing a photo takes it out of the data and fixes the day's count. The image files stay in `img/` (unused).
- **Copy for Claude** is the fallback: it copies the changes as text to paste into a chat.
- Because the phone can now commit, always `git pull` before editing these files anywhere else.

## Country titles
The UPLOAD_0nn headings are gone from the page. A day's `place` is shown as a big title only where the country changes, and the 📍 dropdown at the top lists one entry per country run: pick one to jump there, and it follows along as you scroll. `label`, `sub` and `date` are still in the data but aren't shown (the full-screen view shows the country).
On the edit link, **+ Title** (next to **+ Note**) adds your own heading anywhere. It's stored in `notes` with `"kind": "title"` and autosaves like a note.

## Emoji filters (replaced Introvert/Outrovert)
The sticky bar at the top has 🌿 Nature, 🪩 Disco and 🌇 Street, each switched on or off: with all on, the first tap shows only that one, then taps add or remove the others (switching the last one off turns all back on). The choice is remembered in that browser. The welcome pop-up is switched off; add `"popup": true` to the data to bring it back (it asks the same thing: "Show me", or "All of Rob, please"). `"switch": false` in the data hides the emojis and the pop-up and shows everything. The old `mode` field is gone; every item has `cats` instead.

## Comments
A 💬 Comments section sits at the bottom of the page (the 💬 button in the sticky bar jumps there and shows the public count). Visitors write a name (optional) and a comment, (or tick 🙈 Post anonymously, which shows them as "Anonymous"), then pick **🌍 Public** (shows on the page for everyone) or **🔒 Only Rob** (never shown on the page).
- Stored in one JSON Blob on jsonblob.com (free, no account). `D.comments` = `{"blob": "<blob id>", "key": {x, y}}`. Blob content: `{"c": [ {id, t, pub: true, name, text} | {id, t, enc: {x, y, iv, ct}} ]}`, capped at the newest 400.
- "Only Rob" comments are encrypted in the visitor's browser with Rob's public key (ECDH P-256 + AES-GCM), so the blob only holds scrambled text. The private key lives only on Rob's phone (`localStorage` `rr-ckey`). If that phone's site data is cleared, old hidden comments can't be read any more (public ones are fine).
- **Switching on:** the first time the `?edit` link opens with the GitHub key connected, it creates the blob and the key pair and writes `D.comments` into the page by itself. Until then the section is hidden from visitors.
- **Reading hidden ones / moderating:** on `?edit` (or any device opened once with `?comments`) a 🔒 "Only you can see these" list appears under the comments, and every comment gets **Hide** (takes a public one off the page and locks it so only Rob can read it) and **Delete** (tap twice). A status line under the header says whether comments work and shows any error.
- Limits: anyone who digs into the page could write to the blob directly (no account means no real lock), so it's fine for friends and family but not spam-proof. If jsonblob goes down, the section says it couldn't post and nothing else breaks.
