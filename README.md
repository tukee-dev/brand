# Tukee brand

The logo, colours and fonts of [Tukee](https://tukee.dev), and the signature for sites we build.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo/tukee-logo-light.svg">
  <img src="logo/tukee-logo.svg" alt="Tukee" width="260">
</picture>

## Logo

| File in `logo/` | Use it for |
| --- | --- |
| `tukee-avatar.png`, `.svg` | Profile pictures: GitHub, LinkedIn, Upwork, Telegram |
| `tukee-logo.svg`, `.png` | Logo with the name on a light background |
| `tukee-logo-light.svg`, `.png` | Logo with the name on a dark background |
| `tukee-mark.svg` | The sign alone on a light background |
| `tukee-mark-light.svg` | The sign alone on a dark background |

Prefer SVG. Use PNG where SVG is not accepted, such as email signatures and profile forms.

- Leave free space around the logo, at least as wide as one arrow.
- Do not recolour, stretch, rotate or redraw the logo. The [signature](signature/) has its own colour rules.
- Below 24 px use the sign without the name.

Website icons are in `icons/`.

## Colours

| Name | Value | Use |
| --- | --- | --- |
| Ink | `#14131a` | Text, dark backgrounds |
| Green | `#13b184` | Arrows, accents |
| Green 600 | `#0a8462` | Links and buttons on light backgrounds |
| Paper | `#fbfbfa` | Page background |

## Fonts

[Sora](https://fonts.google.com/specimen/Sora) 600 for the name and headings,
[Inter](https://fonts.google.com/specimen/Inter) for text. Both are free under the SIL Open Font License.

## Site signature

"Built by Tukee" for the footer of a client site. See [signature/](signature/).

## Changing the logo

Edit `src/brand.mjs`, then:

```sh
npm install
npm run build
npm run sync -- ../agency-site
```

The last command copies the logo into a local checkout of tukee.dev. Release Diff keeps its own copy
in `web/release-diff.astro` in [its repository](https://github.com/tukee-dev/release-diff).

## License

The code is under MIT. The Tukee name and logo are not. See [LICENSE.md](LICENSE.md).
