# The Science of Evaluation

This repository hosts the website for The Science of Evaluation, served with GitHub Pages at:

https://the-science-of-evaluation.github.io

Changes pushed to the `main` branch are published to the site automatically.

The site root opens the current edition, CVPR 2027:

https://the-science-of-evaluation.github.io/cvpr2027/

## Editing the site

- `cvpr2027/index.html`: the CVPR 2027 page (about, call for papers, dates and awards, schedule, contact), styled by `cvpr2027/style.css`; it loads the shared script, data, and photos from the site root.
- `index.html`: forwards the site root to the current edition.
- `data.js`: everyone's name, affiliation (shown on the page), role (not shown), photo, and website in one list (`SOE_PEOPLE`), plus which speakers and organizers each page shows, in order (`SOE_EDITIONS`). A page picks its lineup with `<body data-edition="...">`.
- `script.js`: fills the speaker and organizer photos from `data.js`.
- `assets/`: photos (`speakers/`, `organizers/`), the link preview image (`img/og-cvpr2027.jpg`), and sponsor logos.
