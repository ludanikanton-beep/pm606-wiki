# PM 6:06 Wiki

An independent fan-maintained reference for the Roblox game PM 6:06. Built using Quartz 5, adapted from the MIT-licensed Gassandrid/crdg.xyz project.

## Edit the wiki

The articles are Markdown files in `content/`. Edit the relevant file and commit your changes to `main`.

## Build locally

Requires Node.js 22+ and Git.

```sh
npm ci
npm run build
```

The finished website is generated in `public/`. Run `npm run preview` to inspect it locally.

## Cloudflare Pages

Create a Git-integrated Pages project using this repository and these settings:

- Production branch: `main`
- Framework preset: None
- Build command: `npm run build`
- Build output directory: `public`
- Environment variable: `NODE_VERSION=22`

A Direct Upload project cannot be converted to a Git-integrated project; create a separate Git-connected project if necessary. Once configured, new commits will trigger a build.

The repo contains the current wiki's editable articles, build files, and catalogues. Upstream example documentation, its optional bulk emoji-art library, and unused GitHub Pages-specific workflows are not included; the full downloadable source archive remains available separately. The small emoji map retains the symbols used by this wiki.

## Credits

- [Original project](https://github.com/Gassandrid/crdg.xyz)
- [Quartz](https://quartz.jzhao.xyz)
- [PM 6:06 Wiki](https://remembertosmile.fandom.com/wiki/PM_6:06_Wiki)
- [PM 6:06 on Roblox](https://www.roblox.com/games/6033508889/PM-6-06)

See `LICENSE.txt` and the item/sublevel import notes for attribution and coverage.
