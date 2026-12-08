# CID & Nze Wedding Invitation Website (#DE2027)

Plain HTML, CSS and JavaScript. No build step. Just upload the folder to any free host.

## 1. File map
- `index.html` the page. `styles.css` the look. `script.js` ALL the wording and settings (the CONFIG at the top) plus the code below it.
- `qr.js` makes each guest's QR code. Do not edit.
- `google-apps-script.gs` the RSVP + QR check-in backend that lives in your Google Sheet.
- `verify.html` the page ushers use on the day to scan/verify guests.
- `assets/` photos, music, icons. `og-image-2.jpg` is the picture shown when the link is shared.

## 2. Editing text
Open `script.js`. Everything is in `CONFIG` at the top: names, parents, date, venues, colours, story, toast, FAQ, vendors, phone numbers, bank details. Change the text between the quotes and save.

## 3. Things you still need to fill in (search `TODO` in script.js)
1. **Your real website address** (see section 6).
2. **Photos** are already in (the couple's real shoot, photographer logo removed). To swap one, overwrite the file keeping the same name: `hero-1/2/3.webp` (4:5 portrait, 960 x 1200), `envelope-card.webp` (900 x 1050), `story-1/2/3.webp` (640 x 800), gallery `g1.webp` to `g8.webp` (about 1000 px wide) plus a small copy `g1-sm.webp` to `g8-sm.webp` (about 520 px wide). To add or remove gallery photos, edit the `gallery` list in `script.js` (each needs a caption in `alt`).
3. The photographer's "PERFECT" logo was removed from the photos. If you want to credit the photographer, add their name in the `footer` text.
4. **Ceremony address** (the card spells the village *Ihitteaforukwu*; confirm the spelling Google Maps uses): paste the exact Google Maps address into `venues[0].mapQuery` (or a full Google Maps link into `mapsUrl`).
5. **Parking and Accommodation** answers in `faq`.
6. **Father of the Day** (`father`) and more **vendors** (`vendors`), or leave empty/as is.
7. **RSVP endpoint** (section 4).
Ask any designer or Claude to convert photos to WebP, or use squoosh.app (free).

## 4. RSVP + unique QR code setup (Google Sheet)
1. Create a new Google Sheet. Click **Extensions > Apps Script**.
2. Delete what is there and paste all of `google-apps-script.gs`.
3. Near the top change `ADMIN_KEY` to a private PIN only your ushers know.
4. Click **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy and allow permissions.
5. Copy the **Web App URL** and paste it into `script.js` at `rsvp.endpoint`.
6. Open your site, submit a test RSVP. A new row appears in the sheet tab **RSVPs** with a unique code (like `DE27-K7M2QX9P`). After any change to the script, use **Deploy > Manage deployments > Edit > New version**.

**How the QR works**
- A guest who selects "Joyfully accept" gets a personal QR pass on screen, with a **Download my pass** button. The pass is also remembered on their phone.
- The QR holds a link to `verify.html` plus their code. Codes are random and saved in the sheet (columns Code, Checked in, Checked in at).
- **On the day:** on the usher's phone open `https://YOUR-SITE/verify.html`, open **Setup**, paste the Web App URL and the PIN once. Then scan any guest's QR with the normal phone camera: the page opens, shows the guest name and number of guests, and the **Check in** button marks them in the sheet. A second scan shows **ALREADY CHECKED IN**. You can also type a code by hand.
- Keep `ADMIN_KEY` secret. Never put it in `script.js`.

## 5. Music
`assets/music.mp3` is the song you supplied (compressed, about 1.5 MB). Make sure you have the right to use it on a public website. To replace it: `ffmpeg -i song.mp3 -ac 1 -b:a 48k assets/music.mp3`. Music starts when a guest taps the seal; the speaker button (top right) mutes it and remembers the choice.

## 6. Link preview (WhatsApp, Facebook)
Once you know your real address, replace `https://YOUR-SITE-ADDRESS/` in these places:
1. `index.html`: `<link rel="canonical">`
2. `index.html`: `og:url`
3. `index.html`: `og:image` and `twitter:image` (end with `assets/og-image-2.jpg`)
4. `script.js`: `site.url` (this is also what the QR code and Share button use)
To refresh an old preview, rename the image (e.g. `og-image-3.jpg`, and update the two tags) or share the link with `?v=2`, then use the Facebook Sharing Debugger and press **Scrape Again**.

## 7. Free hosting
- **GitHub Pages**: new repository, upload all files, Settings > Pages > Branch main / root. Address: `https://USERNAME.github.io/REPO/`.
- **Netlify**: app.netlify.com/drop, drag the whole folder in.
- **Vercel**: import the folder or repository, no settings needed.
- **Custom domain**: buy a domain, then add the records your host shows (A records for the main domain, a CNAME for `www`). Afterwards update the 4 places in section 6.

## 8. Personal guest links
Add `?guest=Name` to the address: `https://YOUR-SITE/?guest=Mr%20and%20Mrs%20Obi` (spaces as `%20`, `&` as `%26`). The envelope and card greet "Dear Name" and the RSVP name is filled in. `?nointro` skips the envelope.

## 9. Before sending to guests
- [ ] Real photos in, placeholders gone
- [ ] Ceremony Google Maps address confirmed
- [ ] Real website address in the 4 places
- [ ] Test RSVP appears in the Sheet; QR scans on `verify.html`
- [ ] Opened on a real iPhone (Safari), an Android phone (Chrome) and a laptop
- [ ] Link tested in a fresh WhatsApp chat
