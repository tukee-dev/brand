# Site signature

A small "Built by Tukee" link for the footer of a site we made. It is plain HTML and CSS: no script,
no tracking and no files loaded from our servers.

Open [`demo.html`](demo.html) locally to see it on different footers and to try the client's colours.

## Add it

1. Copy [`by-tukee.css`](by-tukee.css) into the site's styles.
2. Paste one form into the footer.

| Form | File | When |
| --- | --- | --- |
| Label and logo | [`by-tukee.html`](by-tukee.html) | Default |
| Logo only | [`by-tukee-logo.html`](by-tukee-logo.html) | Narrow footers |
| Text only | [`by-tukee-text.html`](by-tukee-text.html) | Text-only footers. Works without the CSS |

Keep the name `by-tukee` in the site's code, for example `by-tukee.blade.php` or `ByTukee.astro`. One
search then finds the markup, the styles and the CSS classes.

## Match the site

The text takes the colour and font of the footer, so it works on light and dark themes. Two variables
change the rest. Set them in the site's CSS, in the `.by-tukee` rule:

```css
.by-tukee {
  --by-tukee-text: #7a5a42;    /* default: the footer's text colour */
  --by-tukee-accent: #c4622d;  /* arrows, default: Tukee green */
}
```

If the site has a colour variable, use it for `--by-tukee-text` or `--by-tukee-accent`, so the colour follows the theme.
Use `--by-tukee-accent: currentColor` for one colour, for example on a bright background.

The tap area extends about 13 px above and below the text. When the signature wraps under the copyright, leave about
14 px between the lines and check that the tap area does not cover neighbouring links.

| Language | Label before the logo |
| --- | --- |
| English | Built by |
| Czech | Vytvořilo studio |
| Russian | Сделано в |
| German | Entwickelt von |
| Dutch | Gebouwd door |

In the logo-only and text-only forms, translate the whole phrase, including the hidden text.

## Rules

- Add it only with the client's consent, preferably as a line in the contract. Remove it on request.
- One signature per page, at the bottom. It is 14 px, and may be 1 px larger than the copyright text.
- Change the colours and the label language. Do not change the shape of the logo.
- Keep the text readable: at least 4.5:1 contrast with the background.
- Link to `https://tukee.dev/`, in the same tab: no `target`, no `nofollow`, no parameters. The link text is the label and the name, "Built by Tukee", without keywords such as "web development Prague".
- Only for sites Tukee built or takes care of.
