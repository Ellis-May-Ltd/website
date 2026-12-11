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
- The design follows the Ellis May brand guide. Colour tokens are in `src/styles/global.css`: navy `--navy` (headings, buttons, footer), blue `--blue` (small accents only: underlines, focus, lines animation), `--blue-light` (accent on navy only), `--ink` (body text), `--grey` (secondary text), `--stone` (dividers) and `--paper` (background). Blue text fails contrast on paper, so link text stays navy with a blue underline. Everything uses Inter (self-hosted via `@fontsource-variable/inter`).
- Logo files are in `public/brand/` (lockup light for the header, dark for the footer). Favicons are in `public/`. `public/brand/ellismay-email-mark.png` is used by the Outlook email signature, so don't move it.
- The site is one scrolling page (`src/pages/index.astro`). Its sections, in order, are a hero, About me (`#about`), Services (`#services`), Case studies (`#case-studies`), Testimonials (`#testimonials`) and Contact (`#contact`). The nav in `src/site.config.ts` links to these with `/#id`. The old separate pages were removed. They are in git history (commit 84a5297, and the Testimonials page before this change).
- Sections have no visible headings: the nav is the heading. As a section reaches a reading line just under the header, its nav word grows to twice its normal size (font size follows the scroll, script in `src/layouts/Base.astro`), and eases the other words aside, with no underline. Nav words are lowercase in Ellis May Display (it has only a few capitals) and sit on the bottom line of the logo. The nav row has a fixed height so the header never changes size. Nav clicks scroll smoothly so the same happens. Each section keeps a visually hidden `h2` for screen readers, except Contact, which shows "Get in touch". The hero has no button. On phones (under 48rem) the nav shows one word at a time, and the next section's word pushes the current one up (or down when scrolling back). Pages inside a section (any address starting `/services/`, `/case-studies/` and so on, matched against the nav) show that section's word already grown, worked out from the address in `src/layouts/Base.astro`. Pages outside the sections (privacy, thanks, 404) show the nav at normal size.
- The hero headline is `src/components/ClarityHeadline.astro`. The c of "clarity." is sized and positioned to match the header logo exactly, so as the page scrolls it travels straight up, docks, and hands over to the real logo file. See the comments in that file before changing it, and never make the moving mark `position: fixed`.
- Each of the four principles in About me has a wordless diagram on its right (underneath on phones) with a slider below it that moves the diagram from before to after. The slider is also the divider under each principle, and its dot pulses once when it first comes into view. `src/lib/principles.ts` finds the principles by their heading text and adds the markup, so if a heading in `about.md` is reworded, update it there too. The diagrams are drawn by `src/scripts/principle-diagrams.js` and styled in `src/styles/global.css`, using the brand colour tokens.
- Services tiles come from `src/content/services/*.md`, ordered by `order`, two across. A service with text below its front matter also gets its own page at `/services/<file name>/` (`src/pages/services/[slug].astro`), and its tile becomes a link with "Read more". Each write-up follows the same shape: What it is, Why it matters, What good looks like, What you come away with. It describes good practice in general, not Perry's own method, and reflects the About me principles without naming them. About me shows `src/content/pages/about.md` (the `intro` as a large opening paragraph, then the body). Case studies and Testimonials are placeholders reading "{Section} coming soon", each a fixed 60rem tall (about the height of Services) so scrolling feels even.
- The contact form is a Netlify Form named `contact` in the Contact section of `src/pages/index.astro`. Keep `data-netlify`, the hidden `form-name` input and the honeypot when editing it.

## Rules

- This repository is public. Don't commit case studies, client names or anything else Perry hasn't approved for publication, even as drafts.
- Never invent testimonials, quotes, client names, metrics or outcomes. Use Perry's words, or leave a clear placeholder and ask.
- Every image needs meaningful alt text. Ask Perry what the photo shows if it isn't obvious.
- Write in UK English, plain language and sentence case. Don't put arrows in link text.
- Run `npm run build` after every change and fix any errors before committing.
- Commit with a short, plain description. Push only when Perry asks or confirms.
