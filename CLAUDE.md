# ellismay.com: notes for Claude

Perry's consulting website (Ellis May Consulting). Astro static site, deployed by Netlify from the `main` branch on GitHub. Perry isn't a developer: make the change he asks for, keep things simple, and explain what you did in plain English.

## Structure

- `src/site.config.ts` holds the name, tagline, email, LinkedIn, legal details and nav.
- Content collections are defined in `src/content.config.ts`:
  - `src/content/services/*.md` contains `title`, `summary` and `order`, with extra detail in the body.
  - `src/content/case-studies/<slug>/index.md` contains `title`, `client`, `summary`, `year?`, `services[]`, `cover?`, `coverAlt?`, `featured`, `order` and `draft`. Images sit in the same folder and are referenced as `./file.jpg`.
  - `src/content/testimonials/*.md` contains `name`, `role?`, `organisation?`, `photo?`, `featured`, `order` and `placeholder`. The quote is the body.
  - `src/content/pages/about.md` contains `title`, `intro` and `photo?`/`photoAlt?`.
- `draft: true` and `placeholder: true` items are hidden when `CONTEXT=production` (Netlify's live build) and shown everywhere else.
- Mermaid code blocks in Markdown are rendered client-side by the script in `src/layouts/Base.astro`. Prefer `flowchart TD` because left-to-right diagrams get too small in the text column.
- The design tokens are in `src/styles/global.css`: navy `--ink`, teal `--clarity`, grey-blue `--tangle` and yellow `--marker` (focus and labels only). Headings use Schibsted Grotesk and body text uses Source Serif 4, both self-hosted.
- The contact form is a Netlify Form named `contact` in `src/pages/contact.astro`. Keep `data-netlify`, the hidden `form-name` input and the honeypot when editing it.

## Rules

- This repository is public. Don't commit case studies, client names or anything else Perry hasn't approved for publication, even as drafts.
- Never invent testimonials, quotes, client names, metrics or outcomes. Use Perry's words, or leave a clear placeholder and ask.
- Every image needs meaningful alt text. Ask Perry what the photo shows if it isn't obvious.
- Write in UK English, plain language and sentence case. Don't put arrows in link text.
- Run `npm run build` after every change and fix any errors before committing.
- Commit with a short, plain description. Push only when Perry asks or confirms.
