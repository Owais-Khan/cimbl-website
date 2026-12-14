# CIMBL website

A static site with no build step: open `index.html` in a browser to preview it.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: overview, research highlights, latest news, recent photos |
| `research.html` | Research themes |
| `people.html` | Prof. Khan, current members, alumni |
| `publications.html` | Searchable publication list |
| `lab-life.html` | Photo gallery |
| `join.html` | How to apply |
| `contact.html` | Addresses, email, phone |

Every page carries its own copy of the header menu and the footer. To change the menu, the addresses or the footer links, make the same edit in all seven files.

## Updating content

Most updates only touch `js/data.js`. Each list feeds every page that shows it:

- **people**: current members (People page). Add `photo: "img/people/name.jpg"` (a square JPEG about 560 px wide) or leave it out to show initials.
- **alumni**: past trainees, newest first (People page). The PhD, Master's and Bachelor's filters read the `deg` field, so write degrees as PhD, MASc, MEng, MSc, BASc, BEng or BSc.
- **pubs**: publications (Publications page). `k` is `"j"` (journal), `"r"` (under review), `"c"` (conference) or `"p"` (patent). Put `*` after a trainee's name to underline it.
- **news**: newest first. The home page shows the first five.
- **gallery**: lab photos in `img/gallery/`, newest first. Add `p: true` for portrait photos. The Lab life page groups them by year, taken from the start of the file name (`2024-...jpg`); add `y: 2024` if a file name doesn't start with the year. A link to `lab-life.html#2024` opens on that year; the home page shows the first four landscape ones.

The counts on the home page (papers, trainees, patents) update themselves from this file. The funding total is typed into `index.html`.

Other text is in the page it appears on: research text in `research.html`, the PI bio in `people.html`, application instructions in `join.html`. Colours and layout for every page are in `css/site.css`. The logo is `img/logo.png` (made from `Logos/CIMBL_Logo_White.png` with its background removed); `img/mark.png` is the browser-tab icon.

## Hosting

Upload the whole folder to any static host, for example GitHub Pages, Netlify or TMU web space, and point the domain at it. The home page must stay named `index.html`.
