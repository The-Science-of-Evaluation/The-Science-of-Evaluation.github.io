# The Science of Evaluation

This repository hosts the website for The Science of Evaluation, served with GitHub Pages at:

https://the-science-of-evaluation.github.io

Changes pushed to the `main` branch are published to the site automatically.

A second version of the page, with its own speakers, organizers, dates, and schedule, lives at:

https://the-science-of-evaluation.github.io/cvpr2027/

## Editing the site

- `index.html`: main page content (overview, call for papers, dates, schedule, sponsor, contact).
- `cvpr2027/index.html`: the second version; it loads the shared CSS, JS, data, and photos from the site root.
- `data.js`: everyone's name, affiliation, role, photo, and website in one list (`SOE_PEOPLE`), plus which speakers and organizers each page shows, in order (`SOE_EDITIONS`). A page picks its lineup with `<body data-edition="...">`.
- `styles.css` / `script.js`: styling, people cards, and the animated hero background.
- `assets/`: photos (`speakers/`, `organizers/`), the overview figure (`img/teaser.jpg`), and sponsor logos.
