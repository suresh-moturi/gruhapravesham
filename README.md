# Gruhapravesam invitation site

An interactive housewarming invitation. Guests tap to light the lamps, the doors open, and they scroll through the countdown, ceremonies, venue map, photos and a WhatsApp RSVP.

## Files

- `config.js` : ALL the text (Telugu and English), dates, venue, map link, WhatsApp number, photos and music. Edit only this.
- `te/index.html` : Telugu invitation, opens at `.../te/`
- `en/index.html` : English invitation, opens at `.../en/`
- `index.html` : language chooser at the site root (also accepts `?lang=te` or `?lang=en`)
- `template.html` : the master copy of the page. Only needed if you change the design: after editing it, copy it to `te/index.html` and `en/index.html` and replace `__LANG__` with `te` or `en`.
- `photos/` (optional) : put pictures of the new home here and list them in `config.js`
- `ganesha.webp` : the Ganesha picture in the doorway and at the top. Replace the file to change it.
- `music.mp3` : background music, starts when the doors open. Replace the file to change the song, or set `music: ""` in `config.js` to turn it off.

## Put it on GitHub Pages

1. Create a new public repository on GitHub, for example `gruhapravesam`.
2. Click **Add file > Upload files**, drag in `index.html`, `config.js`, the `te` and `en` folders (and `photos/`, `music.mp3` if you use them), then **Commit changes**.
3. Go to **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute your invitation is live:
   - Telugu: `https://<your-username>.github.io/gruhapravesam/te/`
   - English: `https://<your-username>.github.io/gruhapravesam/en/`
   - Chooser: `https://<your-username>.github.io/gruhapravesam/`

To change any text later, open `config.js` on GitHub, click the pencil icon, edit, and commit. The site updates in about a minute.

## Things to fill in before sharing

- `rsvpWhatsApp`: your number with country code, digits only (e.g. `919876543210`).
- `flat`: tower and flat number, if guests need it.
