# Mohammad Almasri, portfolio

My portfolio: the Matterix rebuild, my own projects, and how I work.

Live at <https://portfolio-mhdmas.vercel.app>.

## Where things are

| Path | What it holds |
| --- | --- |
| `content/case-studies.ts` | The eight Matterix case studies, each a page under `/work/<slug>` |
| `content/features.ts` | The feature list, with what is on the web and what is on the phone |
| `content/profile.ts` | Navigation, projects, skills, timeline, principles and contact details |
| `docs/matterix-work.md` | The work written out in full, with dates and measurements |
| `app/globals.css` | Colours for both themes, and the shared elements |
| `components/` | The interface |

To add work, edit the files in `content/`. No component needs to change.

## Running it

```bash
npm install
npm run dev
```

Before pushing, run `npm run lint` and `npm run build`. A push to `main` deploys the site.

## Design

The colours, type, geometry and motion follow the Matterix visual identity (web app profile, Default and Dark).
The icons and the hero drawing are my own. No Matterix logo, icon or illustration is used here.

- Surfaces are flat: no gradients, glass or shadows.
- Buttons keep their fill on hover and show a short centred line.
- Cards that link somewhere grow an arc in their corner.
- Everything works from a 320 px phone to an ultrawide screen, and stands still under reduced motion.

The typeface is Tajawal, under the SIL Open Font License (`app/fonts/OFL.txt`).

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.
