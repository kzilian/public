# PRD: kaspar zilian portfolio, rebuild

Status: live since 10 December 2026. The previous website is saved as the tag `v1`.

## 1. Summary

Rebuild the portfolio as one clean codebase that deploys to GitHub Pages from `kzilian/public`.

- The portfolio keeps its black, plain-Arial look and the globe of projects. The globe becomes the centrepiece: it turns by itself and works on phones.
- Elbturm, the diploma project, moves in as a subpage at `/elbturm`. It keeps its own typography, popups, news ticker and video title screen. Its background is now black instead of red.
- Both share one structure, modelled on the Elbturm code: content in data files, small components, separate styles.

## 2. Where things stand

### Portfolio (live at kzilian.github.io/public)

| Finding                                                                                                      | Effect                                   |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| Every page is a full copy of the same HTML, CSS and JS                                                       | One design change means editing 8 files  |
| 4 of 5 shelf photos, the Trans video and the Digital Mannerism PDF were never uploaded                       | Broken on the live site today            |
| The PDF is 303 MB; GitHub rejects files over 100 MB                                                          | It cannot be uploaded as it is           |
| The Trans video is a 49 MB GIF; the shelf photos are 9–14 MB each                                            | Very slow pages                          |
| "about" leads nowhere, and `about.html` is a copy of White Elephants                                         | No about page                            |
| White Elephants still says "Replace this text…"; subpages are titled "Subpage Title"                         | Looks unfinished, also in search results |
| 3 of the 9 coloured globe tiles link to pages that don't exist                                               | 404 errors                               |
| The globe only reacts to a mouse, doesn't turn by itself, and has lost the depth it had in `globe test.html` | Flat on desktop, unusable on phones      |

### Elbturm (Next.js, React, TypeScript)

Worth keeping: the split into `components`, `contexts`, `hooks`, `data` and `styles`; popup texts in one JSON file; draggable popup windows; the news ticker.

To fix while moving it:

- **It does not build.** The last commit ("instagram link update", 31 July 2025) left stray quotes in `Header.tsx`. With those removed, it builds and exports to static files, which is what GitHub Pages needs. This was tested on a copy.
- `npm ci` fails because `react-ticker` does not support React 19. The package is unused, as is `react-fast-marquee`; both go.
- The desktop popup exists twice, and the global styles would turn the whole portfolio red if merged directly.
- 15 of the images are never shown. They are not moved over.
- Highlighted words cannot be reached by keyboard, and zooming is disabled on phones.

## 3. Goals

1. Adding a project means adding one content entry and one image folder, with no layout code.
2. Every link, image and video works.
3. The site is fast on a phone.
4. Elbturm looks and behaves as it does now, minus the red background, without its styles affecting the portfolio or the reverse.
5. A push to `main` publishes the site.

**Not included:** a CMS, a contact form, analytics, a German version, a redesign of Elbturm, or a video title screen for the whole website (see 5.5).

## 4. Pages

| Address                  | Content                                |
| ------------------------ | -------------------------------------- |
| `/`                      | Globe and project list                 |
| `/about`                 | Short bio and contact                  |
| `/sloppy-studio`         | Sloppy Studio, added after the rebuild |
| `/white-elephants-trans` | White Elephants                        |
| `/flower-shelf`          | Shelf for a Tall Flower                |
| `/digital-mannerism`     | Digital Mannerism                      |
| `/trans-video`           | Trans Projections                      |
| `/bench-aalto`           | Bench for Aalto                        |
| `/gordian-tale`          | Gordian Tale                           |
| `/elbturm`               | Elbturm, in its own design             |
| 404                      | Simple page linking home               |

Project addresses keep their current names, so existing links such as `/bench-aalto.html` continue to work as long as the repo keeps its name.

## 5. Requirements

### 5.1 Globe

- Project images sit on a sphere, with real perspective: near tiles larger, far tiles smaller.
- It rotates slowly by itself, pauses while held, and glides to a stop after a drag before resuming.
- It can be turned by mouse and by touch. A drag never opens a project; a click or tap does.
- Hovering a tile shows the project name and highlights it in the list. Hovering a list entry brings its tile to the front.
- The plain coloured tiles stay as the "stars" between projects. They are decoration, not links.
- Elbturm gets a tile like every other project.
- Tiles are generated from the project list, so a new project appears automatically.
- Built with CSS 3D, as now, so no 3D library is needed.
- For visitors who have "reduce motion" switched on, the globe stands still until dragged.

### 5.2 Portfolio design

- Black background, white Arial (a colour per subpage is still open, see question 1), italic `> Project` links, small descriptions.
- Fixed bar with home, live date and time, and about. Footer as now.
- On phones, the globe sits above the list instead of covering it.

### 5.3 Project pages

- Title, subtitle, text, then media in a single column. A project can instead show its images in a grid of three columns with captions and credits, followed by longer texts in two columns. On phones, everything is in one column. Trans Projections stays fullscreen, now with its navigation visible.
- All pages use one template. Each has its own page title, description and preview image for sharing.
- The browser's back button returns to the globe without the forced reload used today.

### 5.4 Elbturm

- Same layout, text, images, popups and ticker, but black with white text instead of red.
- It opens with the video title screen ("The tower is still not finished."). A click, a tap or any key fades it out.
- A small link leads back to the portfolio.
- Credits stay as they are: Lida Freudenreich and Kaspar Zilian, with the chairs and thanks.
- One popup component per device type. Highlighted words work by keyboard, and popups close with Escape.
- The ticker keeps its 10 saved articles; it does not fetch live news.

### 5.5 Later: video title screen for the whole website

Not part of this rebuild. A fullscreen video may later open the whole website, before the globe. It can then be added to the homepage as one component, without changes to the other pages. Elbturm already has one, in `components/elbturm/VideoIntro.tsx`, which can serve as the basis.

### 5.6 Media

Originals stay outside the repo. A script creates the web versions.

| Media                 | Now                           | Target                          |
| --------------------- | ----------------------------- | ------------------------------- |
| Photos                | up to 14 MB                   | under 500 KB each, in two sizes |
| Globe tiles           | full-size images, up to 11 MB | under 30 KB each                |
| Trans video           | 49 MB GIF                     | MP4, under 5 MB                 |
| Elbturm title video   | 15 MB                         | MP4, under 4 MB                 |
| Digital Mannerism PDF | 303 MB                        | web version, under 30 MB        |

If the PDF cannot reach 30 MB at readable quality, I will show you the trade-off before choosing.

### 5.7 Quality

- The homepage loads under 1 MB.
- Lighthouse scores of at least 90 for performance and accessibility on the homepage and project pages.
- Works in current Chrome, Safari and Firefox, on desktop and phone.

## 6. Technical approach

**Next.js with TypeScript, exported as static files.** This continues the Elbturm structure, lets its components move over largely unchanged, and runs on GitHub Pages without a server. Next.js is updated from 15.2.4 to a current, supported version.

The two designs get separate root layouts. Moving between them is a full page load, which keeps their styles completely apart.

```
website/
├── .github/workflows/deploy.yml    build on every push, publish from main
├── docs/PRD.md
├── originals/                      full-size images, not in git
├── public/
│   ├── icon.svg
│   └── media/<project>/            web-ready images, video and PDF
├── scripts/optimize-media.mjs      originals → web versions
├── src/
│   ├── app/
│   │   ├── (portfolio)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx            globe and list
│   │   │   ├── about/page.tsx
│   │   │   └── [slug]/page.tsx     template for all projects
│   │   ├── (elbturm)/
│   │   │   ├── layout.tsx
│   │   │   └── elbturm/page.tsx
│   │   └── global-not-found.tsx
│   ├── components/
│   │   ├── portfolio/              Globe, ProjectList, TopBar…
│   │   └── elbturm/                Header, NewsTicker, Highlight, popups…
│   ├── content/
│   │   ├── site.ts                 name, bio, footer
│   │   ├── projects.ts             all projects
│   │   ├── media.json              image sizes, generated
│   │   └── elbturm/                popups.json, news.json, links.ts
│   ├── fonts/
│   ├── hooks/
│   ├── lib/
│   └── styles/                     portfolio/ and elbturm/
├── README.md                       run, add a project, deploy
└── package.json
```

A project entry looks like this:

```ts
{
  layout: "images",
  slug: "flower-shelf",
  name: "Shelf for a Tall Flower",
  summary: ["shelf in 3mm steel"],
  thumbnail: "shelf2",
  title: "shelf for a tall flower",
  subtitle: ["or; shelf for a french glass", "in 3mm steel, 28.26kg"],
  images: [{ name: "shelf2", alt: "Steel shelf on a white wall" }],
}
```

## 7. Moving to GitHub

1. Build in a new folder next to this one. `website old` stays untouched.
2. When you approve the result, push it to a `rebuild` branch of `kzilian/public`. The live site does not change.
3. Tag the current version `v1`, so it can always be restored.
4. Merge, and switch GitHub Pages to publish from the workflow.

The old commit history stays. The Elbturm history remains in the ETH GitLab; only its files move. The repo is public, so Lida should agree to the Elbturm source being published there.

## 8. Steps

| Step         | Result                                           |
| ------------ | ------------------------------------------------ |
| 1. Setup     | Project skeleton, content files, optimised media |
| 2. Portfolio | Globe, list, project pages, about                |
| 3. Elbturm   | Moved in, repaired, linked from the globe        |
| 4. Check     | Phones, browsers, links, speed                   |
| 5. Publish   | Branch, your review, go live                     |

**Done when** all pages in section 4 work without a broken link or missing file, the targets in 5.6 and 5.7 are met, Elbturm matches the current version side by side apart from the background colour, and a push to `main` publishes the site.

## 9. Open questions

1. **A colour for each subpage?** Open, to be decided later. For now all portfolio pages are black with white text.
2. **Show more of the books?** There are 31 further Gordian Tale scans and 73 Digital Mannerism page images that the site doesn't use. For now, today's selection stays.
3. **About:** whether to add a longer bio or contact details. For now, the page has one line and the Instagram link.
4. **White Elephants:** a text. The placeholder is removed.

Settled: the repo keeps the name `public`. White Elephants appeared in trans 46, the Spolia issue. The credit "wróbe" is corrected to "wróbel".
