# Pavitra G — Portfolio

Personal portfolio site for Pavitra G, landscape horticulturist in Coimbatore.

**Live site:** https://pavitravinoth.github.io

## What's here

```
index.html          the whole site — markup, styles and scripts in one file
cv.pdf              CV, linked from the "Download CV" button
images/             portrait, project covers, and project-N/ galleries
assets/linkedin/    LinkedIn banner artwork, 1584x396
projects/           one case study page per project card
  project-1/ … project-5/index.html   the pages — check the lines marked CONFIRM
  case.css, case.js                   shared styles and behaviour, no need to edit
```

### Case study pages

Each card in the Work section links to `projects/project-N/`. Every page has a
cover photo, project facts, a numbers strip, scope and plants, four work items,
a photo gallery with click-to-enlarge, and links to the previous/next project.
All five pages hold real projects. Lines marked `CONFIRM` were written from the
photos (her role, plant names) and should be checked.

Photos for project N:

| File | Used for |
| --- | --- |
| `images/project-N.jpg` | cover photo, and the card on the main page |
| `images/project-N/01.jpg`, `02.jpg`, … | gallery (01 is shown large); 3, 6 or 9 photos fill the grid evenly |

The plant, work-item and photo counts update themselves.

## Still to add

| File | Used for |
| --- | --- |
| `images/about.jpg` | About section — optional. A planting-plan drawing shows until one is added; a real on-site photo would be stronger. |

Until a photo is added, its slot shows a labelled placeholder — nothing breaks.


## Contact

No contact form. GitHub Pages serves static files only and answers a POST with
405, so a form here would silently lose messages. The section lists email,
phone and LinkedIn instead, with a mailto button.

If a form is ever wanted, formspree.io handles the backend on a free tier.

## Editing

No build step and no dependencies. Open `index.html` in a browser to preview,
commit, and GitHub Pages redeploys within a minute.
