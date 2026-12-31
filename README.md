# Ahamada Shamuran Mubiru: portfolio

A static Next.js site with light and dark mode. It needs no server.

## Run it

You need Node.js 22 or newer.

    npm install
    npm run dev

Open http://localhost:3000. While you run `npm run dev`, yellow dashed notes show where content is missing. They never appear on the published site.

## Change the content

| What | Where |
|---|---|
| Projects, statuses, skills | `src/content/projects.ts` |
| Degree, training, roles, awards, talks | `src/content/record.ts` |
| Email, links, intro line, menu | `src/lib/site.ts` |
| Colours for light and dark | top of `src/app/globals.css` |
| Photos | `src/images` |
| About, Thinking, Community, Beyond work text | the matching folder in `src/app` |

Change a status in one place and it updates everywhere.

## Publish on GitHub Pages (free)

1. Create a public repository named `Ahmad-nba.github.io` and push this folder to its `main` branch.
2. In the repository, open Settings, then Pages. Under Source, choose **GitHub Actions**.
3. Every push to `main` now builds and publishes the site at https://ahmad-nba.github.io.

Any other repository name also works. The site then lives at `https://ahmad-nba.github.io/<name>`.

## Publish on Cloudflare Pages instead

Build command `npm run build`, output folder `out`, and an environment variable `SITE_URL` set to your address.
