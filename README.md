# ellismay.com

The website for Ellis May Consulting. Built with [Astro](https://astro.build), hosted on Netlify.

Every change pushed to the `main` branch on GitHub goes live automatically in about a minute.

## The easiest way to update the site

Open this folder in Claude Code and ask in plain English, for example:

- "Add a testimonial from Jane Smith, Head of Ops at Acme: '…'"
- "Add this photo to the About page" (drop the photo in the folder first)
- "Write a new case study about … with a diagram showing …"
- "Change the tagline to …"

Claude reads `CLAUDE.md` for how the site is organised, makes the change, checks the build, and can commit and push it for you.

## Where things live

| To change… | Edit… |
| --- | --- |
| Name, email, LinkedIn, company number | `src/site.config.ts` |
| Services | `src/content/services/*.md` (one file each) |
| Case studies | `src/content/case-studies/<name>/index.md`, with that case study's photos in the same folder |
| Testimonials | `src/content/testimonials/*.md` (one file each) |
| About page text and photo | `src/content/pages/about.md` |
| Home page layout | `src/pages/index.astro` |
| Colours and fonts | `src/styles/global.css` |

### Add a testimonial

Create `src/content/testimonials/jane-smith.md`:

```md
---
name: Jane Smith
role: Head of Operations
organisation: Acme Ltd
featured: true   # show it on the home page
order: 1         # lower numbers show first
---

The quote goes here.
```

Add `photo: ./jane.jpg` and put `jane.jpg` in the same folder to show a small headshot.
Delete the two `placeholder-*.md` files once you have real testimonials.

### Add a case study

Create a folder in `src/content/case-studies/` (the folder name becomes the web address) with an `index.md` inside. The `README.md` in that folder has a template to copy.

This repository is public, so anything committed can be read on GitHub, even while it's a draft. Keep case studies on your computer until you're happy for them to be seen.

- **Photos:** put the image in the same folder and write `![What the photo shows](./photo.jpg)` in the text. Images are resized and compressed automatically.
- **Cover image:** add `cover: ./photo.jpg` and `coverAlt: What the photo shows` to the top section.
- **Diagrams:** write a Mermaid block and it's drawn automatically:

  ````md
  ```mermaid
  flowchart TD
    A[Step one] --> B[Step two]
  ```
  ````

- **Drafts:** `draft: true` shows the case study on previews but hides it on the live site.

### Add your photo to About

Put the photo in `src/content/pages/` and add these lines to the top section of `about.md`:

```md
photo: ./perry.jpg
photoAlt: Perry, smiling, in front of a whiteboard
```

## Contact form

The form on `/contact/` uses Netlify Forms. No code or API key is needed. To get messages by email:

1. In Netlify, open the site, then **Forms**, then **Form notifications**.
2. Add an **Email notification** for the `contact` form, sent to perry@ellismay.com.

Spam is filtered by a hidden honeypot field plus Netlify's own spam filter. The free plan includes 100 submissions a month.

## Running it on your computer

You need Node.js 22 or later.

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # check everything builds
```
