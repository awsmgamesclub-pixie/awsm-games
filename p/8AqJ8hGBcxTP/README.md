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
- Counts: each double-tap posts `{"h": photo id}` to the ntfy.sh topic `robrob-h-7NOh2I-LcyV1` (free, no account, works from phones, keeps messages ~12 hours). Rob's phone, when it has the GitHub key and opens the page with hearts showing, folds them into `hearts.json` here (`{"counts": {id: n}, "t": last ntfy time, "ids": [ids at that second]}`), so totals stay for good. Abacus was used before but phones couldn't reach it ("Failed to fetch"); its old counts are gone. On a `?hearts` device a line under the header says whether hearts work and shows the error if not. If ntfy is down, hearts just don't count; nothing else breaks.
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
Every photo has a 💬 button under it (and in the full-screen view) that opens that photo's comments, and there's a general 💬 Comments section at the bottom of the page (the 💬 button in the sticky bar jumps there and shows the public count; photo comments also show there with a little thumbnail). Visitors write a name (optional; empty shows as "Anonymous") and a comment. One tickbox, **🔒 Only Rob will see this**, makes it private (never shown on the page); unticked it is public.
- **Storage:** new comments are posted to the ntfy.sh topic in `D.comments.topic` (free, no account, works from any browser, but it only keeps messages ~12 hours). Rob's `?edit` phone copies them into `comments.json` in this folder whenever it opens, so they stay for good. The page shows `comments.json` (read from raw.githubusercontent.com) plus whatever is still on ntfy.
- `comments.json` = `{"c": [ {id, t, p?, pub: true, name, text} | {id, t, p?, enc: {x, y, iv, ct}} ], "del": [deleted ids]}`. `p` is the photo id (missing = a general comment). `del` stops deleted comments coming back from ntfy.
- **Only Rob** comments are encrypted in the visitor's browser with Rob's public key (`D.comments.key`, ECDH P-256 + AES-GCM). The private key lives only on Rob's phone (`localStorage` `rr-ckey`), made the first time `?edit` opens with the GitHub key connected (it writes the public half into the page). If that phone's site data is cleared, old hidden comments can't be read any more. Until the key exists, the Only Rob button is hidden.
- **Moderating:** on `?edit` a 🔒 "Only you can see these" list appears, and every comment gets **Hide** (takes a public one off the page and locks it so only Rob can read it) and **Delete** (tap twice). Both edit `comments.json` through the GitHub key. A status line under the header says whether comments work and shows any error.
- Limits: there's no account, so it isn't spam-proof; delete anything unwanted. jsonblob.com was tried first but browsers can't reach it ("Failed to fetch").

## Videos autoplay
In the feed, each video plays by itself, muted and on loop, while at least half of it is on screen, and pauses when you scroll away. The 🔇 button on it turns its sound on (only one video has sound at a time). Tapping the video opens it full screen, where it plays with sound and also loops.

## Loading ahead
Photos start loading about 2,500px (a few screens) before they scroll into view, more cards are added about 3,500px ahead, videos start downloading about 2,000px ahead, and the full-screen view preloads the next two and the previous photo.

## Pixel Rob
`img/rob-dance.gif` sits next to the title: a 24×30 pixel Rob (curly hair, shades, olive overshirt, white tee, navy shorts, cream sandals) shown at 2×. It loops through dance, chill (one sip of a cocktail), wildlife (binoculars, a bird flies past), relax (swaying in a hammock between two palms, Zzz) and work (laptop), about 13 seconds in all. It's drawn by a script kept in the project files (`rob-sprite/make2.py`). It sits in the header, so it scrolls away with the page (it is not sticky).
Pixel Rob is also the favicon (`img/favicon-32.png`, `img/favicon-64.png`), the home-screen icon (`img/apple-touch-icon.png`, `img/icon-512.png`) and the link-share picture (`img/og.png`, 1200×630, set with the og:/twitter: tags in the head). These are still frames from the dance; previews in chat apps can take a while to refresh because they cache old link previews.

## Background route map (WIP)
`map.js` draws a very faint pixel-style map behind the photos (a fixed canvas, `#rmap`). As you scroll, it pans and zooms gently to where that day's photos were taken and draws the route in the accent colour; the rest of the trip shows as a faint dashed line. Scrolling down goes back in time (the feed is newest first), and over the last screen it flies back to Dubai and Amsterdam.
- **Places are approximate:** the photos carry no GPS, so `STOPS` at the top of `map.js` maps each day `key` to `[lat, lon, label]` stops (oldest first), guessed from captions and the photos. Edit them there. A new day with no entry stays at the last known place.
- Land outlines are baked into `map.js` from Natural Earth (public domain; 10m detail around Thailand/Vietnam/Cambodia, 110m elsewhere), so nothing is fetched from other sites.
- The small "🗺️ WIP" pill bottom left switches the map off or on for that browser (`localStorage` `rr-map`). It's hidden on the edit link.

## Draft page: `draft.html` (oldest first)
A separate copy of the page for the next big update; the live `index.html` is untouched until Rob says go live.
- Open it at `.../p/8AqJ8hGBcxTP/draft.html` (edit link: `draft.html?edit`). Its Publish/autosave write to `draft.html` (GH_FILE follows the page's file name), and its phone-side edits are kept separately from the live page's.
- Days run oldest first (`"order": "oldest"` in the data), starting from Amsterdam, and it has a red DRAFT badge.
- New: 278 picks from 28 Nov to 14 Dec (camera set 5 as `d5-*`, phone as `q-*`, friend shots and tiny planets as `f-*`), one day each, in time order. Categories were guessed from the shortlist descriptions; captions are empty for Rob to write.
- Items can carry `"ll": [lat, lon]` (from the phones' GPS; camera and friend shots take the nearest phone shot in time). The draft's map (`map-draft.js`) follows those photo by photo, zooming in around Angkor; older days still use `STOPS`.
- Going live: copy `draft.html` to `index.html` and `map-draft.js` to `map.js` (fix the script tag), take out the DRAFT badge and the `<title>` prefix.
