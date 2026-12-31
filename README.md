# Zac & Casey

The portfolio site at [zacandcasey.com](https://zacandcasey.com). Plain HTML, CSS and JavaScript. No build step and nothing to install.

The home page is one long sentence of project names. Each project opens over it with a look built around its own idea.

## See it on your own computer

```sh
python3 -m http.server 8790
```

Run it from this folder, then open <http://localhost:8790>. Add `#wwf` (or any project id) to the address to go straight to a project.

This small server can't jump around inside a song, so test the Black Heart song bar on the live site.

## Putting changes live

GitHub Pages serves the `main` branch. Anything merged into `main` is live a minute or two later, so work on a branch and merge only when it is approved.

**When a `.js` or `.css` file changes, raise its number in `index.html`** (`script.js?v=360` becomes `script.js?v=361`). Without that, people who have been before keep the old copy.

New pictures get a new file name, never an old one, for the same reason.

## What each file does

| File | What it is |
| --- | --- |
| `index.html` | The page itself: the home page's fixed parts and the list of files to load |
| `script.js` | All the project words and media (`projects`, `awardsData`), colours (`tones`, `skins`), the home page, opening and closing a project, the loading pages, films, songs, and pictures that resolve from pixels |
| `pictures.js` | Swaps each picture for a lighter copy in the right size, and for a sharper one when someone pinches in |
| `styles.css` | The home page, the parts every project shares, and the awards page |
| `bars.css` | The top bar and footer in each project's own lettering |
| `loading.css` | The loading page between projects |
| `video-play.css` | The play button on films. It says "Play case study" when the film has `caseStudy: true` in `script.js`, and "Play video" when it doesn't |
| `favicon-2.svg`, `favicon.ico`, `favicon-96.png`, `apple-touch-icon.png` | The browser tab icon and the iPhone home screen icon. The & is drawn as a shape: Safari put the old one, which was live text, off centre |
| `CNAME` | The web address. Don't delete it |

The project pages:

| Project | Id | Idea | Files |
| --- | --- | --- | --- |
| ABC | `abc-know-your-local` | A radio dial of pub badges | `campaigns.js`, `campaigns.css` |
| X by Long White | `x-long-white` | A Windows 95 desktop | `win95.js`, `win95.css` |
| Hard Rated | `hard-rated` | The helicopter chase | `hardrated.js`, `hardrated.css` |
| WWF | `wwf` | The finger rises out of a torn paper sea | `campaigns.js`, `campaigns.css` |
| No Ugly Gut | `no-ugly` | The bacteria is the art | `campaigns.js`, `campaigns.css` |
| Post-it | `post-it` | A pad of full-screen notes | `postit.js`, `postit.css` |
| Realestate.co.nz | `realestate` | The sixth ad | `campaigns.js`, `campaigns.css` |
| Black Heart Rum | `black-heart` | Four inked song players | `campaigns.js`, `campaigns.css` |
| Bulla Family Dairy | `bulla` | Margaret's work profile | `campaigns.js`, `campaigns.css` |

Shiny&Nonsense (`#awards`) is made in `script.js`.

## Common changes

- **Order of the projects:** reorder the `projects` list in `script.js`.
- **Words, awards, results:** the project's entry in `projects`.
- **Colour of a name on the home page and its loading page:** `tones`.
- **Colours inside a project:** `skins` (Post-it keeps its own in `PAD`, in `postit.js`).
- **Loading marks:** `loadingArt`. Each has its own width, so they all look about the same size.
- **The ABC film, when it is ready:** add `film: { type: "embed", src: "https://player.vimeo.com/video/...", title: "..." }` to the ABC entry. It goes in under the first line.

## Pictures

`script.js` names the full-size picture. `pictures.js` then picks what is really sent:

- `assets/crisp/` holds AVIF copies, about half the weight and just as sharp. Only browsers from about 2024 on get them.
- `assets/lite/` holds WebP copies for everyone else.
- Safari and every iPhone browser also get the WebP of the moving pictures (`SLOW_AVIF`). They open each AVIF frame too slowly, so the glasses stuttered.
- `PICTURES` lists the sizes each picture comes in. The browser takes the one that suits the screen.
- `ZOOM` lists the sharper copies. They are fetched only when someone pinches in, one picture at a time, and go back when they zoom out.
- While someone is pinched in, the page carries the class `is-close`. It turns off the extra moving layers, because a phone redraws each one at the zoomed size and can run out of memory.

To change a picture, save it under a new name, make the same sizes in both folders, then update its name in `script.js` and `pictures.js`.

ABC's moving glasses are `assets/crisp/abc-flick-9-*.avif` and `assets/abc/flick-*-9.webp`. Each glass has its own real condensation, lying over the badge and the glass alike. Only the glass moves between photos, half a millimetre either way at most, with its reflection and shadow. The wood and the wall stay still.

## Good to know

- Phones and tablets scroll the page itself (`.flows`). Laptops scroll the project inside it (`.stage`). This is what stopped the bars jittering on phones, so keep both in mind when changing anything to do with scrolling.
- Behind an open project sits a plain colour sheet (`.stage-back`). Its end colours show only near the top and bottom. In between it is the page's own colour, so a fast scroll in Safari never flashes black.
- The home page rests while a project is open, and big moving parts rest when they are far off screen. That keeps scrolling smooth.
- Everything on the home page fades in together while `<html>` has the class `arriving`. It goes after about two seconds.
- Pictures resolve from pixels. The few that can't (small stickers and lettering) fade in softly: see `SOFT` in `script.js`.
- Very wide screens scale the whole page up together (`fitWide`, at the top of `script.js`).
- Films wait behind their stills, so they start as soon as someone presses play. Silent loops play only while they are on screen.
- People who ask their device for less motion get still pages without the loading screens.
- Avoid `(?<=...)` in JavaScript. iPhones before iOS 16.4 can't read it, and the whole site goes blank.
- Paid fonts are not in this folder. Their lettering is drawn as shapes, or uses a free match.
