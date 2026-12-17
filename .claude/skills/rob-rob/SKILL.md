---
name: rob-rob
description: Add photos, videos, captions, country titles or other changes to Rob's trip photo page "The Adventures of Rob Rob" (p/8AqJ8hGBcxTP in awsm-games) and push it live. Use whenever Rob says "send this to The Adventures of Rob Rob" (or post/add/put/pay, a voice-typing slip for send) (or "Rob Rob", "the trip page", "my photo page"), sends trip photos to add, or asks for a change to that page.
---

# The Adventures of Rob Rob

Rob's travel photo page, published with GitHub Pages:
- Live page: https://awsmgamesclub-pixie.github.io/awsm-games/p/8AqJ8hGBcxTP/
- Edit link (Rob's captions, quote notes, titles, removals): https://awsmgamesclub-pixie.github.io/awsm-games/p/8AqJ8hGBcxTP/?edit
- Hearts count link (only Rob's phone): add `?hearts` to the live link

"Send this to The Adventures of Rob Rob" is his main phrase; "pay this" is voice typing for "send this". Rob writes from a phone without a laptop, so keep replies short, plain and mobile-friendly. Push changes live without asking (his standing preference), then give the link.

## Before anything
1. `git pull origin main` first. Rob's phone commits straight to `main` (and moves `staging` along) from the edit link (captions autosave every few seconds), so the repo changes under you.
2. Read `p/8AqJ8hGBcxTP/README.md`: it explains the page data and is the source of truth for how the page works. Update it whenever you change how the page works.
3. Only touch `p/8AqJ8hGBcxTP/`. Never touch `p/qiEMDSfsdYUv/` (an older camera-only page).

## Adding photos Rob sends
Chat attachments come at most 20 per message, named after the phone file number (e.g. `75453.jpg`), with a local upload path for each. Rob often picks more than 20, so he sends several batches. Say how many came through and how many he still needs to send.

1. **Duplicates:** `python3 .claude/skills/rob-rob/robrob.py dupes <paths…>`. "SAME PHOTO" means skip it. "very similar" means look at both (make a side-by-side) and skip near-identical shots, saying so. Photos marked "file only" were removed by Rob, so don't re-add them unless he asks.
2. **Which section:** `robrob.py days` lists sections in page order (the page now runs oldest first, `"order": "oldest"`, so the newest section is last). Phone numbers rise with time, and these anchors are known:
   | phone no. | date | place |
   |---|---|---|
   | 74380–74585 | Tue 24 Nov | Thailand (Mu Ko Lanta national park) |
   | 74690 | Wed 25 Nov | Thailand |
   | 74857–74932 | Thu 26 Nov | Thailand (last morning, then flight) |
   | 75048–75453 | 27–28 Nov | Vietnam (Saigon), section `u018` |
   | 75533–75572 | 28 Nov evening | Cambodia (Phnom Penh), section `u019` |
   | (Pixel PXL_ files) | 29 Nov–14 Dec | one section per date, keys `m2026MMDD` |
   Anything newer goes in the newest (last) section if it's the same country. Phone photos with GPS can carry `"ll": [lat, lon]` so the background map follows them (see the page README). If the country changed, make a new section with `new:PLACE[:DATE]`. The route is Thailand > Vietnam > Cambodia > Vietnam. If the photos themselves don't show where they were taken, ask Rob for the country rather than guessing.
3. **Categories (`cats`):** each photo has one or more of these:
   - `nature`: animals, birds, insects, plants, flowers, trees, jungle, and natural scenery (sea, sunsets, lakes). Not selfies, people, drinks, food, temples or statues, crafts, signs, boats full of people. Rob checks the 🌿-only view (Dec 2026 audit).
   - `disco`: bars, cocktails, beer, parties, DJs, live music, fire shows, nights out, most selfies with drinks or friends.
   - `street`: city streets, alleys, shops, markets, street food, coffee spots, traffic, skylines, signs, architecture.

   Look at every photo and choose; several categories are fine. Rob can fix any of them himself with the emoji buttons under each photo on the edit link.
4. **Add:** `python3 .claude/skills/rob-rob/robrob.py add <DAYKEY> <path>=<number>:<cats> …` (for example `…/abc-image.jpg=75601:street,disco`). It makes the 1000px thumb and 2560px full image, inserts the photos in number order and fixes the counts.
5. **Captions:** leave them empty (`note: ""`). Rob writes his own on the edit link. Only fill one in if he gives you the words.
6. **Videos:** `robrob.py addvideo <DAYKEY> <file.mp4>=<number>:<cats>` (needs ffmpeg for the poster frame). Chat attachments arrive as still images, so if Rob says a photo "is a video", he has to get the actual video file to you some other way.

## Other changes
- **Remove photos:** `robrob.py remove <id>…`. The files stay in `img/`, which lets you restore a photo from git history later.
- **Captions, quote notes, country titles:** captions are each item's `note`. Quote notes and titles live in `D.notes`, which is `{id, after, text, kind?}`. `kind: "title"` makes a heading, and `after` is an item id or day key. Rob usually does these himself on the edit link.
- **Big changes to the page** (layout, filters, effects): the code is in `index.html` after the data line. Keep these working: drag-to-reorder (↕ handle) on the edit link, the sticky 🌿/🪩/🌇 filters (first tap solos, then taps add/remove) and the 📍 country dropdown that follows the scroll, country titles where the place changes, double-tap hearts bursting into the photo's emoji (🦋 for nature), Abacus hearts with `?hearts` (status line under the header on that device), the `?edit` link with autosave and Publish, the lightbox, and lazy loading.

## Check, then push
1. Test with Playwright at 390×844 using a `file://` URL, and route `https://abacus.jasoncameron.dev/**` to a stub. Check that there are no page errors, the new photos render in the right section, and the filters still work. Use deviceScaleFactor 1 for checks you only describe; send Rob a screenshot when it helps.
2. Commit with a short message, then `git push origin HEAD:main HEAD:staging`.
3. If `staging` is rejected (the edit link normally moves `staging` to `main`'s commit, but it falls back to writing `staging` separately if they ever drift): merge instead of forcing. Run `git checkout -B _stg origin/staging && git merge --no-edit <your commit>`, confirm `git diff --quiet HEAD <your commit>`, then `git push origin _stg:staging`. Never force-push.
4. If `main` is rejected, Rob's phone saved something: `git fetch` and rebase on `origin/main`, then push again.
5. This network can't open github.io, so say the live page updates within a minute or two instead of claiming you checked it.

## Report
Keep it short: what was added and where, what was skipped and why (duplicates), how many photos are still to come, and the link.
