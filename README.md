# Confessions of a Pure Heart — website

A single-page, dependency-free literary website for Jeffrey Aligula's book.
No build step, no framework: open `index.html` in a browser to preview.

## Structure

```
index.html                 Page markup, SEO and social metadata
assets/css/styles.css      Design tokens, layout, motion
assets/js/main.js          Renders content from the config, form logic, fade-ins
assets/img/                Put cover.jpg, author.jpg, share.jpg here
config/site.config.js      ALL editable content (the file the site reads)
config/site.config.json    Same content as pure JSON — the hand-off point for Project KALAMU
robots.txt, sitemap.xml    Update the URLs to your domain
```

## Everyday edits (config/site.config.js)

| To change…            | Edit…                                              |
|-----------------------|----------------------------------------------------|
| Launch state          | `"status": "pre-launch"` → `"post-launch"`         |
| Purchase links        | `purchase.links[].url` (blank links are hidden)    |
| Book cover            | `book.cover`, e.g. `"assets/img/cover.jpg"`        |
| Author portrait       | `authorPortrait`, e.g. `"assets/img/author.jpg"`   |
| Excerpts              | `excerpts[]` — add, remove or reorder freely       |
| Author biography      | `authorBio`                                        |
| Instagram / TikTok / email | `social.*`                                    |
| Privacy policy        | `privacyText`, or `privacyUrl` to link a full page |
| Mailing list          | `mailingList.endpoint` (see below)                 |

Keep `site.config.js` and `site.config.json` in sync, or let KALAMU write both.
The site itself only reads the `.js` file (so it works from disk without a server).

## Mailing list

The form posts natively to your provider. Set:

- `mailingList.endpoint` — the form action URL from Mailchimp, Buttondown, ConvertKit, MailerLite, etc.
- `mailingList.emailField` — that provider's email field name (e.g. `EMAIL` for Mailchimp, `email` for Buttondown, `email_address` for ConvertKit).
- `mailingList.extraFields` — any hidden fields the provider requires, e.g. `{ "u": "...", "id": "..." }`.

With no endpoint set, the form tells visitors nothing was saved — it never fakes a success.

## Before going live

1. Replace `https://example.com/` in `index.html` (canonical, og:url, og:image) and in `robots.txt` / `sitemap.xml`.
2. Add a 1200×630 `assets/img/share.jpg` for social previews, and point `og:image` at it.
3. Replace the placeholder excerpts, biography and privacy text with the author's own words.
4. Fill in `social.instagram`, `social.tiktok` and `social.email`.
5. Upload the folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, or ordinary web hosting).

## Project KALAMU

`config/site.config.json` is the single content contract: book, status, purchase links,
mailing list, excerpts, author, social and privacy. A publishing system can regenerate it
(and the matching `.js` wrapper) without touching markup or styles.
