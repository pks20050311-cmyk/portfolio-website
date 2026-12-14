# Pua Khe Siang · Digital Portfolio

My personal portfolio website, built from scratch for BITM 2313 Human Computer Interaction at UTeM.

**Live site:** https://puakhesiang.netlify.app

![Home page](img/portfolio-home.jpg)

## Features
- Home, About, Education, Projects, Skills and Contact pages with a sticky menu and breadcrumbs
- A detail page for each of my 9 projects, with a picture gallery and lightbox
- Live, in-browser AI posture detection demo (`demo/posture/`)
- Contact form handled by Netlify Forms
- A hidden terminal: press `/` and type `help`
- Responsive layout, keyboard support and reduced-motion support

## HCI principles applied
Consistency (same menu and colours on every page), visibility (active page highlighted, clear buttons),
feedback (hover states, form validation messages), affordance (cards and buttons look clickable)
and constraints (form checks before sending).

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```
