# Case studies

Each case study is a folder here containing an `index.md` file, plus any photos for it.
The folder name becomes the web address, for example `my-project/` becomes `/case-studies/my-project/`.

Start `index.md` like this:

```md
---
title: What you did, in a sentence
client: Who it was for
summary: One or two sentences shown in the list of case studies.
year: '2026'
services: [Service design, User research]
featured: true   # show on the home page
order: 1         # lower numbers show first
draft: true      # hidden on the live site until you change this to false
---

## The challenge

## What I did

## What changed
```

Remember this repository is public: anything committed here can be read on GitHub, even while `draft: true`.
