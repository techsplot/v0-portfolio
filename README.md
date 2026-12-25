# Ayomide Olofinsawe, portfolio

The portfolio site of a software engineer and technical writer. Built with Next.js, React and TypeScript.

## Run it

You need Node.js 20 or newer, and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Change the content

All the text that changes often is in the `data` folder.

| File | What it holds |
|---|---|
| `data/projects.ts` | All projects, and the 3 on the home page |
| `data/articles.ts` | All articles, and the 3 on the home page |
| `data/skills.ts` | Skills, and where each one was used |
| `data/site.ts` | Email, links and the site address |

The counts on the page update by themselves.

## Test it

```bash
npx playwright install chromium
pnpm build
pnpm test
```

The tests check 8 screen widths, accessibility, the menu, the search and the old page addresses.

## Where it is published

A push to `main` publishes the site in 2 places:

- Vercel: https://v0-ayomideolofinsawe.vercel.app
- GitHub Pages: https://techsplot.github.io/v0-portfolio/ (some networks cannot reach Vercel)

The GitHub Pages copy comes from `.github/workflows/pages.yml`. In the repository settings, the Pages source must be "GitHub Actions". The old addresses below only work on Vercel.

## Pages

- `/` is the home page.
- `/work` lists all projects.
- `/writing` lists all articles.
- `/about`, `/case-studies` and `/use-cases` from the old site go to the new pages.

The font is Onest. Its license is in `app/fonts/LICENSE.txt`.
