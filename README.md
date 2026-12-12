# IISM website

## Put it online (once)
1. Make a free account on github.com, then New repository, name it `iism`, Public.
2. Unzip this download. In the repo choose Add file > Upload files, drag in everything INSIDE the iism folder (keep `data` and `assets` as folders; use a computer), then Commit changes.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a few minutes the site is at https://YOURNAME.github.io/iism/

## Every day (works from a phone browser)
Open the file on GitHub, tap the pencil, edit, then Commit changes.

| To change | Edit |
|---|---|
| Announcements, newsletter, lost and found | data/daily.js |
| Fixtures, live scores, medals | data/matches.js |
| Dates, teams, guide, rules, FAQ, contacts, chat | data/info.js |
| Colours | top line of style.css |
| Menu names and page layout | app.js |

To add an item, copy a whole `{ ... },` block, paste it and change the words.
Lines starting with // are ignored; remove the // to use an example.

Live score: set `status: "live", score: "1 - 0"`. At the end set `status: "done"` and, for finals, add a medals line.

## If a page goes blank or shows an error
Usually a missing quote, comma or bracket. Open the file's History on GitHub, view the last change and fix it.
Use “curly quotes” inside text, not straight " quotes.

## Chat
GitHub Pages cannot run a chat server. Create a room on an embeddable chat service and paste its embed link into `chatEmbed`.
Pick one with moderation and name a moderator.

## Before launch
Replace samples and drafts, check map pins, and confirm you may reuse the background image.

## Photos, PDFs, links and embeds
1. Upload: open the photos or files folder on GitHub > Add file > Upload files > Commit.
2. List it in data/media.js (the file will not show until you do).
A newsletter PDF can also go in daily.js as link: "files/day1.pdf".
A link inside any announcement: text: "Fill <a href='https://...'>this form</a>"
Shrink photos to about 500 KB first. Get permission before posting photos of people.
