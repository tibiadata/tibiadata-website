# TibiaData website

[![GitHub license](https://img.shields.io/github/license/TibiaData/tibiadata-website)](https://github.com/TibiaData/tibiadata-website/blob/main/LICENSE)

This is the Hugo source for the TibiaData website. It uses the
[TibiaData website theme](https://github.com/tibiadata/tibiadata-website-theme)
as a pinned Hugo Module.

## Local development

Install Hugo 0.171.0 or newer, Go 1.27 or newer, Git, and Node.js 20.19 or
newer with npm. From a fresh checkout, install the pinned dependencies and
build the site:

```sh
go mod download
npm ci --include=dev
chmod +x node_modules/sass-embedded/dist/bin/sass.js
ln -sf ../sass-embedded/dist/bin/sass.js node_modules/.bin/sass
export PATH="$PWD/node_modules/.bin:$PATH"
hugo
```

The Sass commands select the pinned embedded Dart Sass executable; repeat them
after each `npm ci`. With the same `PATH`, run `hugo server` to preview changes
locally. Hugo writes the build to `public/`.

Edit `content/_index.md` for the home page and its API categories, and add
Markdown pages under `content/`. Publish dated posts under `content/blog/`;
the home page displays the five most recent published posts at build time.
Existing WordPress posts have not yet been imported. Configure menus,
languages, and other site settings in `hugo.yaml`.
Run `node --test tests/recent-posts.test.cjs` with the same `PATH` to check
the home page's recent-post selection.
The theme provides English and German interface translations; see its README
for multilingual content and branding options.
The color mode follows the visitor's system preference.

The configured base URL is a placeholder, not a deployment target. Set the
correct base URL before publishing. There is no deployment workflow in this
repository.

To update the theme, choose a reviewed release or commit and run:

```sh
go get github.com/tibiadata/tibiadata-website-theme@RELEASE_OR_COMMIT
hugo mod npm pack
npm install --include=dev
```

Commit the resulting Go and npm lockfiles and the generated
`packages/hugoautogen` workspace together. Do not commit `node_modules`,
generated CSS, or Hugo's `resources/_gen` cache.

## General information

Tibia is a registered trademark of [CipSoft GmbH](https://www.cipsoft.com/en/). Tibia and all products related to Tibia are copyright by [CipSoft GmbH](https://www.cipsoft.com/en/).

## Credits

- Authors: [Tobias Lindberg](https://github.com/tobiasehlert) – [List of contributors](https://github.com/TibiaData/tibiadata-website/graphs/contributors)
- Distributed under [MIT License](LICENSE)
