# kaspar zilian

Portfolio website: a globe of projects, a page for each project, and [Elbturm](src/app/%28elbturm%29/elbturm/page.tsx), a diploma project with a design of its own.

Built with Next.js and TypeScript, exported as static files and hosted on GitHub Pages.

## Run it

Needs [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, updates while you edit
```

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm run build`     | Exports the finished website to `out/`           |
| `npm run preview`   | Shows the exported website                       |
| `npm run media`     | Makes web versions of the images in `originals/` |
| `npm run lint`      | Checks the code                                  |
| `npm run typecheck` | Checks the types                                 |
| `npm run format`    | Formats the code                                 |

## Add a project

1. Put the full-size images in `originals/<project>/`, for example `originals/new-chair/front.jpg`. This folder is not uploaded to GitHub, so keep a backup.
2. Run `npm run media`. The web versions appear in `public/media/<project>/`.
3. Add an entry to [src/content/projects.ts](src/content/projects.ts). Its `slug` is the folder name, and images are named without their file extension.

The globe, the list and the project page are generated from that entry.

Images can have a `caption` and `credits`. Add `columns: 3` to show them in a grid, `half: true` for an image that takes half a row, and `sections` for longer texts below them. See `sloppy-studio` for an example.

For a video, put an MP4 directly into `public/media/<project>/`, put a still image for `poster` in `originals/<project>/`, and use `layout: "video"`. This command turns a GIF into a small MP4:

```bash
ffmpeg -i input.gif -movflags +faststart -pix_fmt yuv420p -crf 24 -an output.mp4
```

GitHub rejects files over 100 MB.

## Change texts

| What                    | Where                                       |
| ----------------------- | ------------------------------------------- |
| Projects                | `src/content/projects.ts`                   |
| About page, footer      | `src/content/site.ts`                       |
| Elbturm: main text      | `src/app/(elbturm)/elbturm/page.tsx`        |
| Elbturm: popups         | `src/content/elbturm/popups.json`           |
| Elbturm: ticker, links  | `src/content/elbturm/news.json`, `links.ts` |
| Elbturm: about, contact | `src/components/elbturm/Header.tsx`         |

## Structure

```
src/
├── app/
│   ├── (portfolio)/    homepage, about and the template for project pages
│   └── (elbturm)/      Elbturm, with its own layout
├── components/         portfolio/ and elbturm/
├── content/            all texts and project data
├── fonts/
├── hooks/
├── lib/
└── styles/             portfolio/ and elbturm/
```

The two parts have separate root layouts, so their styles never mix.

## Publish

Every push is checked and built by [the workflow](.github/workflows/deploy.yml). A push to `main` also publishes the website. In the repo settings, Pages must be set to "GitHub Actions" as its source.

The background and plan of the rebuild are in [docs/PRD.md](docs/PRD.md).

## Credits

Elbturm is a diploma project by Lida Freudenreich and Kaspar Zilian at ETH Zurich.
